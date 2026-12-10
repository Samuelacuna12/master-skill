import { CE } from "../CeKit";
import { SCREEN } from "../direccion";

const EXTERNAL = [
  "M540 1609C445 1609 338 1572 271 1470",
  "M540 1609C635 1609 727 1572 800 1470",
] as const;
const INTERNAL = [
  "M166 1423C223 1509 349 1529 544 1487",
  "M484 1369C481 1422 512 1466 544 1487",
  "M544 1487C653 1460 735 1418 827 1343",
] as const;
const CONTACTS = [[166, 1423], [484, 1369], [827, 1343]] as const;
const IMPACT = { x: 902, y: 1198 } as const;
const SPARKS = [[86, -66], [128, -41], [176, -17], [151, 26], [102, 71], [53, 83]] as const;

function Trazo({ d, progress, tint }: { d: string; progress: number; tint: string }) {
  return (
    <>
      <path d={d} pathLength={1} stroke={tint} strokeWidth={11} opacity=".13"
        fill="none" strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - progress} />
      <path d={d} pathLength={1} stroke={tint} strokeWidth={3.2} fill="none" strokeLinecap="round"
        strokeDasharray="1 1" strokeDashoffset={1 - progress} />
    </>
  );
}

export function Comparacion({ external, internal, externalOpacity, internalOpacity }: {
  external: number;
  internal: number;
  externalOpacity: number;
  internalOpacity: number;
}) {
  if (Math.max(externalOpacity, internalOpacity) <= 0) return null;
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${SCREEN.width} ${SCREEN.height}`}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 1 }}>
      <g opacity={externalOpacity}>
        {EXTERNAL.map((d, i) => <Trazo key={d} d={d} progress={external} tint={i === 0 ? CE.orange : "#E0C5A9"} />)}
        <path d="M519 1609h42m-21-15v30" fill="none" stroke={CE.orange} strokeWidth={2} opacity={external} />
      </g>
      <g opacity={internalOpacity}>
        {INTERNAL.map((d) => <Trazo key={d} d={d} progress={internal} tint={CE.orange} />)}
        {CONTACTS.map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`} opacity={internal}>
            <circle r={10} stroke={CE.orange} strokeWidth={2} fill="#372015" />
            <circle r={3.5} fill="#FFECD0" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function Contacto({ amount, opacity }: { amount: number; opacity: number }) {
  if (opacity <= 0) return null;
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${SCREEN.width} ${SCREEN.height}`}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 1, opacity }}>
      <defs>
        <radialGradient id="expulsion-luz">
          <stop stopColor={CE.paper} stopOpacity=".81" />
          <stop offset=".28" stopColor={CE.orange} stopOpacity=".63" />
          <stop offset="1" stopColor={CE.orange} stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={`translate(${IMPACT.x + amount * 86} ${IMPACT.y + amount * 24})`}>
        <ellipse rx={42 + amount * 62} ry={25 + amount * 70} fill="url(#expulsion-luz)" />
        <path d="M-27 16Q-3 8 19-13" stroke={CE.paper} strokeWidth={3.5}
          fill="none" strokeLinecap="round" opacity={1 - amount} />
        {SPARKS.map(([x, y]) => (
          <path key={x} d={`M${x * amount * .61} ${y * amount * .62}L${x * amount + 13} ${y * amount}`}
            stroke={CE.orange} strokeWidth={3.4 - amount * 1.5} fill="none" strokeLinecap="round" />
        ))}
      </g>
    </svg>
  );
}
