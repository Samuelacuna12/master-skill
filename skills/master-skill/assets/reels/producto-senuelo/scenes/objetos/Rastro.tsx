import { CE } from "../CeKit";
import { SCREEN } from "../direccion";
import { lerp } from "../geometria";

const FOCUS = { x: SCREEN.width / 2, y: 1296 };
const TURN = 2 * Math.PI;
const ARC_STEPS = 20;
const AMBER = "#FFC077";
const EDGE = "#FFF1DA";
const ARCS = [
  { angle: -2.43, span: 1.1, radius: 466, width: 2.8 },
  { angle: -0.79, span: 1.27, radius: 412, width: 4.6 },
  { angle: 1.01, span: 0.99, radius: 496, width: 2.2 },
];
const RAYS = [
  { angle: -2.7, length: 355, weight: 5.4 },
  { angle: -2.12, length: 330, weight: 3.2 },
  { angle: -1.45, length: 222, weight: 3 },
  { angle: -0.51, length: 365, weight: 4.5 },
  { angle: 0.21, length: 353, weight: 2.3 },
  { angle: 0.92, length: 332, weight: 4.2 },
  { angle: 1.89, length: 377, weight: 4.9 },
  { angle: 2.59, length: 374, weight: 2.9 },
];

function point(angle: number, radius: number, smoothness = 0.81) {
  return {
    x: FOCUS.x + Math.cos(angle) * radius,
    y: FOCUS.y + Math.sin(angle) * radius * smoothness,
  };
}

function edgeTrace(angle: number, span: number, radius: number, turn: number) {
  return Array.from({ length: ARC_STEPS + 1 }, (_, i) => {
    const p = i / ARC_STEPS;
    const at = angle + turn * TURN * 0.57 - span * (1 - p);
    const shrinking = lerp(radius, radius * 0.55, turn) + (1 - p) * 51;
    const { x, y } = point(at, shrinking);
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
}

export function Rastro({ turn, gather, burst, spill }: {
  turn: number;
  gather: number;
  burst: number;
  spill: number;
}) {
  if (gather <= 0 && burst <= 0) return null;
  return (
    <svg aria-hidden="true" width={SCREEN.width} height={SCREEN.height}
      style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
      <defs>
        <radialGradient id="rastro-cobre">
          <stop offset="0.29" stopColor={CE.orange} stopOpacity="0" />
          <stop offset="0.62" stopColor={CE.orange} stopOpacity="0.22" />
          <stop offset="0.81" stopColor={AMBER} stopOpacity="0.14" />
          <stop offset="1" stopColor={CE.orange} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rastro-destello">
          <stop stopColor={CE.orange} stopOpacity="0" />
          <stop offset="0.52" stopColor={CE.orange} />
          <stop offset="1" stopColor={EDGE} />
        </linearGradient>
      </defs>
      <g opacity={gather}>
        <ellipse cx={FOCUS.x} cy={FOCUS.y} rx={534 - turn * 125} ry={423 - turn * 82}
          fill="url(#rastro-cobre)" opacity=".82" />
        {ARCS.map(({ angle, span, radius, width }) => {
          const d = edgeTrace(angle, span, radius, turn);
          return <g key={angle}>
            <path d={d} fill="none" stroke={CE.orange} strokeWidth={width * 3.7} opacity=".3" style={{ filter: "blur(7px)" }} />
            <path d={d} fill="none" stroke="url(#rastro-destello)" strokeWidth={width} strokeLinecap="round"
              pathLength={1} strokeDasharray=".55 1" strokeDashoffset={1 - turn * 1.05} />
            <path d={d} fill="none" stroke={EDGE} strokeWidth={width * 0.43} strokeLinecap="round"
              pathLength={1} strokeDasharray=".23 1" strokeDashoffset={1 - turn * 1.05} opacity=".8" />
          </g>;
        })}
      </g>
      <g opacity={burst}>
        <ellipse cx={FOCUS.x} cy={FOCUS.y} rx={347 + spill * 312} ry={254 + spill * 204}
          fill="url(#rastro-cobre)" />
        {RAYS.map(({ angle, length, weight }) => {
          const drift = spill * lerp(156, 341, Math.abs(Math.cos(angle)));
          const a = point(angle, 140 + drift);
          const b = point(angle, 140 + drift + length * lerp(0.78, 1.2, spill));
          return <g key={angle}>
            <path d={`M${a.x} ${a.y}L${b.x} ${b.y}`} fill="none" stroke={CE.orange} strokeWidth={weight * 5}
              opacity=".3" style={{ filter: "blur(9px)" }} />
            <path d={`M${a.x} ${a.y}L${b.x} ${b.y}`} fill="none" stroke={AMBER} strokeWidth={weight}
              strokeLinecap="round" pathLength={1} strokeDasharray=".72 1" strokeDashoffset={spill - 0.19} />
          </g>;
        })}
      </g>
    </svg>
  );
}
