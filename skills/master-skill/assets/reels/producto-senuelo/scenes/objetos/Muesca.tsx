import { CE } from "../CeKit";
import { SCREEN } from "../direccion";

const CHIPS = [
  { x: -433, y: 156, spin: -20, size: 0.84 },
  { x: -319, y: 245, spin: 67, size: 0.6 },
  { x: -233, y: 95, spin: -45, size: 1.08 },
  { x: -133, y: 221, spin: 103, size: 0.76 },
  { x: 117, y: 266, spin: -145, size: 0.57 },
  { x: 209, y: 104, spin: 84, size: 0.93 },
  { x: 308, y: 228, spin: -67, size: 0.68 },
  { x: 414, y: 143, spin: 135, size: 0.85 },
] as const;

type Props = { survey: number; collapse: number; burst: number; driving: number };

export function Muesca({ survey, collapse, burst, driving }: Props) {
  const aside = (1 - driving) * 35;
  return (
    <svg aria-hidden="true" width={SCREEN.width} height={SCREEN.height}
      style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none", overflow: "hidden" }}>
      <defs>
        <radialGradient id="muesca-luz">
          <stop stopColor="#FFDCAB" stopOpacity=".74" />
          <stop offset=".22" stopColor={CE.orange} stopOpacity=".49" />
          <stop offset=".64" stopColor={CE.orangeDeep} stopOpacity=".14" />
          <stop offset="1" stopColor={CE.orangeDeep} stopOpacity="0" />
        </radialGradient>
      </defs>
      <g opacity={survey} transform={`translate(535 ${1224 - driving * 80}) rotate(${-8 + driving * 13})`}>
        <path d="M-242 0 -174-184h347L244 0z" fill="#090603" fillOpacity=".44" stroke="#512215" strokeWidth={3} />
        <path d="M-241 0h486" fill="none" stroke="#FE9256" strokeWidth={2.4} opacity=".78" />
        <path d={`M${-242 - aside} 0l32-88M-174-184h112m234 0H62M${210 + aside} -88l34 88`}
          fill="none" stroke="#FFC189" strokeWidth={3.8} strokeLinecap="round" />
      </g>
      <g opacity={burst} transform="translate(524 1251)">
        <ellipse rx={390 + collapse * 158} ry={41 + collapse * 54} fill="url(#muesca-luz)" />
        <ellipse rx={97 + collapse * 477} ry={10 + collapse * 71} fill="none" stroke="#FFAA70" strokeWidth={5 - collapse * 3} />
        <path d="M-492 2h984" stroke="#FFD9A7" opacity={1 - collapse} strokeWidth={2} />
        {CHIPS.map(({x,y,spin,size}) => (
          <path key={x} d="m-12 1 16-4 14 6-12 2z" fill={CE.paper}
            transform={`translate(${x * collapse} ${43 + y * collapse - Math.sin(collapse * Math.PI) * 127}) rotate(${spin * collapse}) scale(${size})`} />
        ))}
      </g>
    </svg>
  );
}
