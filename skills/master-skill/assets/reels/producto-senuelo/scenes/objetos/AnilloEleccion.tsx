import { CE } from "../CeKit";
import { SCREEN } from "../direccion";

const CENTER_Y = 821;
const RADIUS = 134;
const TRACK = "#AA79554D";
const GLEAM = "#FFDAAC";
const DASH = 0.013;

export function AnilloEleccion({ progress, opacity }: { progress: number; opacity: number }) {
  if (opacity <= 0) return null;
  const x = SCREEN.width / 2;
  const angle = (progress - 0.25) * Math.PI * 2;
  return (
    <svg aria-hidden="true" width={SCREEN.width} height={SCREEN.height} style={{
      position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none", opacity,
    }}>
      <circle cx={x} cy={CENTER_Y} r={RADIUS} fill="#100B0766" stroke={TRACK} strokeWidth={2}
        strokeDasharray="2 11" />
      <circle cx={x} cy={CENTER_Y} r={RADIUS + 9} fill="none" stroke={CE.orange} strokeWidth={3}
        pathLength={1} strokeDasharray={`${Math.max(DASH, progress)} 1`}
        transform={`rotate(-90 ${x} ${CENTER_Y})`} strokeLinecap="round" />
      <circle cx={x + Math.cos(angle) * (RADIUS + 9)} cy={CENTER_Y + Math.sin(angle) * (RADIUS + 9)}
        r={5.3} fill={GLEAM} style={{ filter: "drop-shadow(0 0 11px #FF7A1A)" }} />
      <path d={`M${x - RADIUS - 10} ${CENTER_Y}h-29l-18 19m${2 * (RADIUS + 57)} 0l-18 -19h-29`}
        stroke={CE.orange} strokeOpacity={0.58} strokeWidth={2.5} fill="none" />
    </svg>
  );
}
