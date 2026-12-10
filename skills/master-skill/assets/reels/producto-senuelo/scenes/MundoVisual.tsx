import type { ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useReel } from "../../../src/engine/context";
import { ease, prog } from "../../../src/engine/moves";
import type { Timeline } from "../../../src/engine/timeline";
import { CeGlow, CE } from "./CeKit";
import { CARD_IDS, SCREEN, type Camera, type CardPose, type Pose } from "./direccion";
import { DIAL_ORIGIN_Y, PERSPECTIVE, captionClearance, clampUnit, labelSafety, lerp, projectWorld } from "./geometria";
import { buildWorld, sampleWorld } from "./mundo";
import { Canales } from "./objetos/Canales";
import { CajasExpulsadas } from "./objetos/CajasExpulsadas";
import { Cronometro } from "./objetos/Cronometro";
import { Guias } from "./objetos/Guias";
import { Igualador } from "./objetos/Igualador";
import { Mostrador } from "./objetos/Mostrador";
import { Puntos } from "./objetos/Puntos";
import { Sombras } from "./objetos/Sombras";
import { CARD_HEIGHT, CARD_WIDTH, FACE_LABELS, Tarjeta, type CardKind } from "./objetos/Tarjeta";

const EDGE_COLOR = "255,122,26";
const FILM_GATE = `50% ${SCREEN.focusY}px`;
const CARD_BOUNDS = { x: -CARD_WIDTH / 2, y: -CARD_HEIGHT / 2, width: CARD_WIDTH, height: CARD_HEIGHT };

function CameraRig({ camera, children, blur = 0 }: { camera: Camera; children: ReactNode; blur?: number }) {
  return (
    <AbsoluteFill style={{
      perspective: PERSPECTIVE, perspectiveOrigin: FILM_GATE,
      filter: blur > 0 ? `blur(${blur}px)` : undefined,
    }}>
      <AbsoluteFill style={{
        transformStyle: "preserve-3d", transformOrigin: FILM_GATE,
        transform: `translate(${camera.x}px,${camera.y}px) rotateZ(${camera.roll}deg) rotateX(${camera.tilt}deg) scale(${camera.zoom})`,
      }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
}

function PositionedCard({ id, skin, pose, camera, storeMix }: {
  id: CardKind;
  skin: Pose["skin"];
  pose: CardPose;
  camera: Camera;
  storeMix: number;
}) {
  const { x, y, z, scale, rx, ry, rz, opacity } = pose;
  return (
    <div style={{
      position: "absolute", left: x - CARD_WIDTH / 2, top: y - CARD_HEIGHT / 2,
      width: CARD_WIDTH, height: CARD_HEIGHT, transformStyle: "preserve-3d",
      opacity: opacity < 1 ? opacity : undefined,
      transform: `translateZ(${z}px) rotateZ(${rz}deg) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`,
    }}>
      <Tarjeta kind={id} skin={skin} storeMix={storeMix} light={pose.light} fold={pose.fold} back={pose.back}
        gift={pose.gift} web={pose.web} peel={pose.peel}
        labelOpacity={pose.labelOpacity * labelSafety(camera, pose, FACE_LABELS.title)}
        priceOpacity={pose.labelOpacity * labelSafety(camera, pose, FACE_LABELS.price)} />
    </div>
  );
}

function StudioLight({ phase, strength, hit, reveal }: {
  phase: number;
  strength: number;
  hit: number;
  reveal: { amount: number; x: number; y: number };
}) {
  const pan = Math.sin(phase * 13) * 180;
  return <>
    <CeGlow k={1.35 + strength * 0.42} y={SCREEN.focusY + Math.cos(phase * 9) * 91} />
    <AbsoluteFill style={{
      background: `radial-gradient(ellipse 610px 760px at ${SCREEN.width / 2 + pan}px 1170px, rgba(${EDGE_COLOR},${0.16 + 0.12 * strength + 0.14 * hit}), transparent 74%)`,
    }} />
    {reveal.amount > 0 && <AbsoluteFill style={{
      opacity: reveal.amount,
      background: `radial-gradient(ellipse 570px 745px at ${reveal.x}px ${reveal.y}px, #F8975161 0%, #A6431940 36%, transparent 78%)`,
    }} />}
    <AbsoluteFill style={{
      background: "linear-gradient(180deg, #0C0A09 0%, transparent 25%, transparent 90%, #0C0A0926 100%)",
    }} />
  </>;
}

export function boxFlight(f: number, tl: Timeline) {
  const store = tl.scenes.find((scene) => scene.id === "tienda");
  if (!store || f < store.from || f >= store.to) return { flight: 0, opacity: 0 };
  const impact = tl.cue("menos", 1, store.index) + 1;
  const launch = Math.round(tl.fps * 0.12);
  const exit = Math.round(tl.fps * 0.10);
  const lift = prog(f, impact, launch, ease.out);
  const release = prog(f, impact + launch, store.to - impact - launch, ease.inOut);
  const show = prog(f, impact, Math.round(tl.fps * 0.045), ease.out);
  const clear = prog(f, store.to - exit, exit, ease.in);
  return { flight: 0.31 * lift + 0.69 * release, opacity: show * (1 - clear) };
}

export function MundoVisual() {
  const { tl } = useReel();
  const f = useCurrentFrame();
  const world = sampleWorld(f, tl, buildWorld(tl));
  const { cards, skin, clock, counter, fixture } = world.pose;
  const visible = CARD_IDS.filter((id) => cards[id].opacity > 0)
    .sort((a, b) => cards[a].z - cards[b].z);
  const camera = captionClearance(world.pose.camera, visible.map((id) => cards[id]), CARD_BOUNDS, counter.shop);
  const storeMix = lerp(Number(world.from.skin === "store"), Number(world.to.skin === "store"), world.amount);
  const travel = clampUnit((clock.scale - 1.06) / 1.05);
  const clockOpacity = clock.opacity * clampUnit((3.85 - clock.scale) / 1.2);
  const blur = Math.min(3.3, Math.max(0, world.blur - 1.1) * 0.65);
  const ejected = boxFlight(f, tl);
  const wood = cards.decoy;
  const shed = projectWorld(camera, wood.x - 170, wood.y + 102, wood.z);
  const reveal = {
    amount: wood.back * clampUnit((wood.ry - 94) / 52) * (0.74 + world.hit * 0.25),
    x: shed.x, y: shed.y,
  };
  return (
    <AbsoluteFill style={{ zIndex: 0, backgroundColor: CE.bg, overflow: "hidden", isolation: "isolate", pointerEvents: "none" }}>
      <StudioLight phase={world.phase} strength={counter.light} hit={world.hit} reveal={reveal} />
      <CameraRig camera={camera}>
        <Mostrador {...counter} shift={world.phase * 11} />
        <Sombras cards={cards} counter={counter} phase={world.phase} />
        <Canales from={world.from.points} to={world.to.points} amount={world.amount}
          phase={world.phase} hit={world.hit} cards={cards} />
        <Puntos from={world.from} to={world.to} amount={world.amount} layer="back"
          phase={world.phase} hit={world.hit} blur={world.blur} camera={camera} />
      </CameraRig>
      {visible.map((id) => (
        <CameraRig key={id} camera={camera} blur={Math.abs(cards[id].ry) < 76 ? blur : 0}>
          <PositionedCard id={id} skin={skin} pose={cards[id]} camera={camera} storeMix={storeMix} />
        </CameraRig>
      ))}
      <CameraRig camera={camera}>
        <Puntos from={world.from} to={world.to} amount={world.amount} layer="front"
          phase={world.phase} hit={world.hit} blur={world.blur} camera={camera} />
        <Guias {...fixture} phase={world.phase} />
        <CajasExpulsadas card={cards.decoy} {...ejected} />
      </CameraRig>
      <Igualador camera={camera} cards={cards} amount={fixture.equalizer} />
      {clockOpacity > 0 && <AbsoluteFill style={{ maskImage: "linear-gradient(transparent 495px, black 555px)" }}>
        <AbsoluteFill style={{
          transformOrigin: `50% ${DIAL_ORIGIN_Y}px`, transform: `rotateZ(${clock.angle}deg) scale(${clock.scale})`,
        }}>
          <Cronometro aperture={clock.aperture} opacity={clockOpacity} phase={world.frame / tl.fps * 3.6} travel={travel} />
        </AbsoluteFill>
      </AbsoluteFill>}
    </AbsoluteFill>
  );
}
