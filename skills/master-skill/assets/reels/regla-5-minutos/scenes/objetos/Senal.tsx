import { CE } from "../CeKit";

export function Senal({ carga, calor = 1 }: { carga: number; calor?: number }) {
  return (
    <svg width="432" height="344" viewBox="0 0 432 344" style={{ display: "block", overflow: "visible" }} aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx="216" cy="172" rx={106 + i * 35 + 18 * carga} ry={79 + i * 20 + 15 * carga}
          fill="none" stroke={calor > .1 ? CE.orange : "#A39C96"} strokeWidth={3.2 - i * .74}
          strokeDasharray={i === 1 ? "3 7" : undefined}
          opacity={(1 - i * .24) * carga * .58}
          style={{ filter: `drop-shadow(0 0 7px ${CE.orangeSoft})` }} />
      ))}
    </svg>
  );
}

export function ReflejoCristal() {
  return (
    <div style={{
      width: 373, height: 2, background: `linear-gradient(90deg,transparent,${CE.orange},transparent)`,
      boxShadow: `0 0 19px ${CE.orange}`, transform: "rotate(-10deg)",
    }} />
  );
}

const ARCOS_TIMBRE = [
  "M48 21Q22 53 44 82M93 21Q117 53 95 82",
  "M33 8Q-4 53 29 95M107 8Q143 53 110 95",
] as const;

export function Timbre({ pulso }: { pulso: number }) {
  return (
    <svg width="154" height="108" viewBox="0 0 142 104" style={{ display: "block", overflow: "visible" }} aria-hidden="true">
      {ARCOS_TIMBRE.map((d, i) => <path key={d} d={d} fill="none" stroke={i === 0 ? "#FFE0C2" : CE.orange}
        strokeWidth={4 - i} strokeLinecap="round" opacity={pulso * (.94 - i * .45)}
        style={{ filter: `drop-shadow(0 0 12px ${CE.orange})` }} />)}
    </svg>
  );
}
