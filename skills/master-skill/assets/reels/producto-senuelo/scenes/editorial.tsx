import type { ReactNode } from "react";
import { useScene, ease, prog } from "../../../src/engine";
import { beats, type Beat, type BeatId, type SceneId } from "./beats";
import { bigNum, CE } from "./CeKit";
import { SCREEN } from "./direccion";

export type EditorialMoment<S extends SceneId = SceneId> = {
  beat: BeatId<S>;
  until?: BeatId<S>;
  text: string;
  y?: number;
  size?: number;
  tone?: "paper" | "orange" | "dark";
  style?: "label" | "number" | "headline";
};

const SAFE_EDGE = 82;
const BUTTONS_EDGE = 148;
const LABEL_FONT = "Inter, sans-serif";
const HOT_METAL = "linear-gradient(180deg,#FFE0A6 0%,#FFAA55 27%,#FF7A1A 64%,#D35712 100%)";
const COLORS = { paper: "#FFF5E7", orange: CE.orange, dark: CE.bg };

export function EditorialText({
  children, y, size, tone = "paper", variant = "headline", opacity = 1, x = 0, dy = 0,
  scale = 1, angle = 0,
}: {
  children: ReactNode;
  y: number;
  size: number;
  tone?: EditorialMoment["tone"];
  variant?: EditorialMoment["style"];
  opacity?: number;
  x?: number;
  dy?: number;
  scale?: number;
  angle?: number;
}) {
  const numeral = variant === "number";
  const credit = variant === "label";
  const orange = numeral && tone === "orange";
  const bevel = numeral && (typeof children === "string" || typeof children === "number") && tone !== "dark";
  const relief = Math.min(16, Math.max(5, size * 0.023));
  const inkBleed = numeral ? size * 0.105 : 0;
  const color = tone === "paper" && numeral ? undefined : COLORS[tone];
  return (
    <div style={{
      position: "absolute", zIndex: 2, top: y, left: SAFE_EDGE,
      right: y >= 1100 ? BUTTONS_EDGE : SAFE_EDGE, textAlign: "center",
      pointerEvents: "none", whiteSpace: "nowrap", opacity,
      transform: `translate(${x}px,${dy}px) rotate(${angle}deg) scale(${scale})`,
    }}>
      <span style={{
        position: "relative", display: "inline-block", lineHeight: 1,
        padding: credit ? "13px 21px 14px" : "0 0.08em",
        background: credit ? "#14100DF0" : undefined,
        borderTop: credit ? `2px solid ${CE.orange}` : undefined,
        boxShadow: credit ? "0 10px 35px #0A070680" : undefined,
        filter: tone === "dark" ? undefined : "drop-shadow(0 5px 12px #0C0A09)",
      }}>
        {bevel && <span aria-hidden="true" style={{
          ...bigNum(size, orange ? "#8E340B" : "#78503E"), position: "absolute", inset: 0, paddingInline: inkBleed,
          transform: `translate(${relief * 0.28}px,${relief}px)`,
          textShadow: orange ? "0 4px 18px #FF6B174D" : "0 5px 12px #100906",
        }}>{children}</span>}
        <span style={{
          ...(numeral
            ? bigNum(size, orange ? undefined : color)
            : { fontFamily: LABEL_FONT, fontSize: size, fontWeight: 800, letterSpacing: credit ? "0.02em" : "-0.055em", color }),
          ...(orange ? { backgroundImage: HOT_METAL, WebkitTextStroke: "0.65px #FFBB7166" } : {}),
          position: "relative", display: "inline-block", paddingInline: inkBleed,
        }}>{children}</span>
      </span>
    </div>
  );
}

function findBeat(scene: SceneId, id: string): Beat {
  const beat = (beats[scene] as readonly Beat[]).find((item) => item.id === id);
  if (!beat) throw new Error(`Falta el plano ${scene}/${id}`);
  return beat;
}

export function Editorial<S extends SceneId>({
  scene, moments,
}: { scene: S; moments: readonly EditorialMoment<S>[] }) {
  const { f, fps, cue, theme, scene: bounds } = useScene();
  const arrive = Math.round(fps * 0.21);
  const release = Math.round(fps * 0.19);
  return moments.map((item) => {
    const beat = findBeat(scene, item.beat);
    const next = item.until ? findBeat(scene, item.until) : undefined;
    const at = cue(beat.cue, beat.nth);
    const until = next ? cue(next.cue, next.nth) : bounds.to;
    const inAmount = prog(f, at - arrive, arrive, ease.out);
    const outAmount = prog(f, until - release, release, ease.in);
    const opacity = inAmount * (1 - outAmount);
    if (opacity <= 0) return null;
    const y = item.y ?? SCREEN.focusY - 365;
    const size = item.size ?? 76;
    const scale = 0.96 + inAmount * 0.04 + outAmount * 0.04;
    const naturalLift = (1 - inAmount) * 26 - outAmount * 42;
    const bottomOfCaption = theme.stage.top + Math.max(0, scale - 1) * size * 0.5;
    return <EditorialText key={item.beat} y={y} size={size}
      opacity={opacity} dy={Math.max(naturalLift, bottomOfCaption - y)}
      scale={scale}
      tone={item.tone} variant={item.style}>{item.text}</EditorialText>;
  });
}
