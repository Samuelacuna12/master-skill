import { CE } from "../CeKit";
import { SCREEN, type Camera, type CardPose, type Formation, type Pose } from "../direccion";

import { centroRecuento, PERSONAS, RECUENTO, RESULTADOS } from "../experimento";
import { clampUnit, lerp, projectWorld } from "../geometria";
const DOTS = Array.from({ length: PERSONAS }, (_, index) => index);
const TURN = Math.PI * 2;
const POINT_DEPTH = 55;
const PANEL_BACK = 62;
const BEFORE_CHEAP = RESULTADOS.before.digital;
const AFTER_CHEAP = RESULTADOS.after.digital;
const PEACH = "#FFB86B";
const HOT = "#FFE1A4";
const at = (index: number, divisor: number) => ((index * divisor) % PERSONAS) / PERSONAS;

type Point = { x: number; y: number; r: number; light: number };
type PointsPose = Pick<Pose, "cards" | "points">;

function stack(index: number, card: CardPose, light: number, after = false): Point {
  const { columns, step, baseline, radius } = RECUENTO[after ? "after" : "before"];
  const row = Math.floor(index / columns);
  const column = index % columns;
  return {
    x: centroRecuento(card.x) + (column - (columns - 1) / 2) * step,
    y: baseline - row * step,
    r: radius,
    light,
  };
}

function swirl(index: number, phase: number, formation: Formation, pose: PointsPose): Point {
  const { digital, decoy, bundle } = pose.cards;
  const angle = index / PERSONAS * TURN + Math.sin(phase * 13) * 0.28;
  const seed = at(index, 37);
  const depth = at(index, 61);
  const wave = Math.sin(angle * 3 + phase * 18);
  switch (formation) {
    case "before":
      return index < BEFORE_CHEAP
        ? stack(index, digital, 0.72)
        : stack(index - BEFORE_CHEAP, bundle, 0.89);
    case "crowd":
    case "gather": {
      const cheap = index < BEFORE_CHEAP;
      const target = stack(cheap ? index : index - BEFORE_CHEAP, cheap ? digital : bundle, 0.82);
      const compact = formation === "gather";
      return {
        x: target.x + wave * (compact ? 27 : 86),
        y: target.y - depth * (compact ? 29 : 172) + wave * 37,
        r: target.r,
        light: target.light,
      };
    }
    case "after":
      return index < AFTER_CHEAP
        ? stack(index, digital, 0.72, true)
        : stack(index - AFTER_CHEAP, bundle, 1, true);
    case "surge": {
      if (index < AFTER_CHEAP) return stack(index, digital, 0.72, true);
      const band = at(index, 29);
      return {
        x: lerp(201, Math.min(1030, bundle.x + 154), depth) + wave * 28,
        y: 1583 - Math.sin(depth * Math.PI * 0.79) * 429 + band * 142,
        r: 4.5 + seed * 6,
        light: 0.67 + seed * 0.33,
      };
    }
    case "ring":
      return { x: 540 + Math.cos(angle) * (240 + seed * 290), y: 1010 + Math.sin(angle) * (285 + seed * 440), r: 3 + depth * 7, light: 0.45 + depth * 0.52 };
    case "vacant": {
      const side = index < PERSONAS / 2 ? -1 : 1;
      return { x: 540 + side * (320 + seed * 270), y: 1195 + depth * 490 + wave * 36, r: 3.2 + depth * 5, light: 0.62 };
    }
    case "doubt":
      return {
        x: 98 + seed * 886 + 24 * wave,
        y: 1382 + Math.sin(seed * Math.PI * 2 + phase * 24) * 108 + depth * 295 + wave * 23,
        r: 4.3 + depth * 4.8,
        light: 0.49 + seed * 0.46,
      };
    case "two": {
      const destination = index < BEFORE_CHEAP ? digital : bundle;
      const lane = Math.sin(Math.PI * depth);
      return {
        x: lerp(535, destination.x, depth) + (seed - 0.5) * (81 + (1 - lane) * 92),
        y: lerp(1240, 1698, depth) + lane * (79 + seed * 87) + wave * 23,
        r: 4.3 + seed * 4.4,
        light: 0.70 + depth * 0.24,
      };
    }
    case "shop": {
      const group = index % 3;
      const x = group === 0 ? digital.x : group === 1 ? decoy.x : bundle.x;
      return { x: Math.max(104, Math.min(930, x)) + (seed - 0.5) * 170, y: 1480 + depth * 264 + wave * 21, r: 4.2 + seed * 2, light: 0.66 + depth * 0.22 };
    }
    case "focus":
      return { x: lerp(540, Math.min(880, bundle.x), seed) + Math.cos(angle) * (160 + depth * 300), y: 1241 + Math.sin(angle) * (158 + depth * 238) + depth * 89, r: 4 + depth * 6, light: 0.5 + seed * 0.48 };
    case "air":
      return { x: -45 + seed * 1170 + wave * 27, y: 776 + depth * 895 + wave * 34, r: 3.5 + depth * 5.5, light: 0.51 + depth * 0.47 };
    case "fan":
      return { x: at(index, 63) * 1152 - 36 + depth * wave * 57, y: 962 + depth * 878 + 72 * wave, r: 3.5 + seed * 6.5, light: 0.51 + depth * 0.48 };
  }
}

function trajectory(index: number, from: PointsPose, to: PointsPose, p: number, phase: number, hit: number) {
  const a = swirl(index, phase, from.points, from);
  const b = swirl(index, phase, to.points, to);
  const flying = Math.sin(p * Math.PI);
  const leap = from.points === to.points ? 0 : flying * (47 + at(index, 23) * 182);
  const drift = Math.sin(phase * 44 + index * 0.213);
  const settled = from.points === to.points && (to.points === "after" || to.points === "before");
  return {
    x: lerp(a.x, b.x, p) + leap * Math.sin(index * 0.8) * 0.23 + drift * (settled ? 1.2 : 5),
    y: lerp(a.y, b.y, p) - leap + (drift + hit) * (settled ? 1.3 : 12),
    r: lerp(a.r, b.r, p) + hit * 1.2,
    light: lerp(a.light, b.light, p),
    direction: Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI - 90,
    distance: Math.hypot(b.x - a.x, b.y - a.y),
  };
}

export function Puntos({ from, to, amount, phase, hit, blur, camera, layer }: {
  from: PointsPose;
  to: PointsPose;
  amount: number;
  phase: number;
  hit: number;
  blur: number;
  camera: Camera;
  layer: "back" | "front";
}) {
  return (
    <svg aria-hidden="true" width={SCREEN.width} height={SCREEN.height} style={{
      position: "absolute", inset: 0, overflow: "visible", transform: `translateZ(${POINT_DEPTH}px)`,
    }}>
      {DOTS.map((index) => {
        if ((at(index, 17) * PERSONAS < PANEL_BACK) !== (layer === "back")) return null;
        const { x, y, r, light, direction, distance } = trajectory(index, from, to, amount, phase, hit);
        const glint = index % 4 === 0;
        const tail = blur * (0.7 + at(index, 41) * 1.7 + Math.min(6, distance * 0.009));
        const screen = projectWorld(camera, x, y, POINT_DEPTH);
        const visibility = clampUnit((screen.y - 503 - r) / 93);
        const onPaper = layer === "front" ? 0.86 : 1;
        return (
          <g key={index} transform={`translate(${x} ${y})`} opacity={visibility * onPaper}>
            <ellipse cx={0} cy={-tail * 0.58} rx={r * 1.34} ry={r * 1.46 + tail}
              transform={`rotate(${direction})`} fill={CE.orange} opacity={light * 0.27} />
            <circle r={r} fill={glint ? PEACH : CE.orange} stroke="#653016" strokeWidth={0.9} opacity={light} />
            {glint && <circle cx={-r * 0.26} cy={-r * 0.27} r={r * 0.34} fill={HOT} opacity={light * 0.85} />}
          </g>
        );
      })}
    </svg>
  );
}
