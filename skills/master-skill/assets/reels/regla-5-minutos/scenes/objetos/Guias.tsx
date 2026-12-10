import { useId } from "react";
import { CE } from "../CeKit";

type Punto = readonly [number, number];

interface RielProps {
  ancho: number;
  alto: number;
  ruta: string;
  inicio: Punto;
  fin: Punto;
  avance: number;
  punto: Punto;
}

export function Riel({ ancho, alto, ruta, inicio, fin, avance, punto }: RielProps) {
  const id = useId();
  const trazo = `${id}-trazo`;
  return (
    <svg aria-hidden="true" width={ancho} height={alto} viewBox={`0 0 ${ancho} ${alto}`}
      style={{ display: "block", overflow: "visible" }}>
      <defs>
        <linearGradient id={trazo} gradientUnits="userSpaceOnUse" x1={inicio[0]} y1={inicio[1]} x2={punto[0]} y2={punto[1]}>
          <stop stopColor={CE.orange} stopOpacity="0" />
          <stop offset=".69" stopColor={CE.orange} stopOpacity=".65" />
          <stop offset="1" stopColor="#FFE2B6" />
        </linearGradient>
      </defs>
      <path d={ruta} fill="none" stroke="#D78D55" strokeOpacity=".37" strokeWidth="1.5" />
      <path d={ruta} fill="none" stroke={CE.orange} strokeOpacity=".47" strokeWidth="15" pathLength={1}
        strokeDasharray={1} strokeDashoffset={1 - avance} style={{ filter: "blur(8px)" }} />
      <path d={ruta} fill="none" stroke={`url(#${trazo})`} strokeWidth="3.5" strokeLinecap="round" pathLength={1}
        strokeDasharray={1} strokeDashoffset={1 - avance} />
      <circle cx={inicio[0]} cy={inicio[1]} r="12" fill="none" stroke="#FFCD98" strokeOpacity=".65" />
      <circle cx={fin[0]} cy={fin[1]} r="12" fill="none" stroke="#FFCD98" opacity={avance} />
    </svg>
  );
}

export function Huella({ fuga }: { fuga: number }) {
  return (
    <svg aria-hidden="true" width="312" height="148" viewBox="0 0 312 148" style={{ display: "block", overflow: "visible" }}>
      <path d="M52 16h212q23 0 23 24v59q0 24-23 24H95l-37 19v-19h-6q-23 0-23-24V40q0-24 23-24Z"
        fill="#2D221C" fillOpacity=".78" stroke="#B79074" strokeWidth="1.6" />
      <path d="M56 25h209q12 0 13 13m-5 71a19 19 0 0 1-13 5H116" fill="none" stroke="#F0D5C0"
        opacity={.18 + .55 * fuga} pathLength={1} strokeDasharray={1} strokeDashoffset={fuga * .37} />
      <path d="M38 46h1m241-1h1m-242 57h1m241 0h1" stroke="#FFE5D3" strokeWidth="3" strokeLinecap="round" />
      <circle cx="72" cy="69" r="19" fill="#191411" stroke="#675143" strokeWidth="1.5" />
      <path d="M106 70h144" stroke="#93745D" strokeOpacity=".24" strokeWidth="2" strokeDasharray="9 5" />
    </svg>
  );
}

export function Divisor() {
  return (
    <svg aria-hidden="true" width="1092" height="860" viewBox="0 0 1092 860" style={{ display: "block", overflow: "visible" }}>
      <path d="M0 0h710L408 860H0Z" fill="#C26C33" fillOpacity=".15" />
      <path d="M710 0 408 860h684V0Z" fill="#C6B4A8" fillOpacity=".053" />
      <path d="M710 0 408 860" stroke="#ECBA93" strokeWidth="2" strokeOpacity=".46" />
      <path d="M710 0 408 860" stroke="#FF944B" strokeWidth="8" strokeOpacity=".21" style={{ filter: "blur(12px)" }} />
    </svg>
  );
}

export function Destello({ fuerza }: { fuerza: number }) {
  return (
    <svg aria-hidden="true" width="378" height="274" viewBox="0 0 378 274" style={{ display: "block", overflow: "visible" }}>
      {[1, 2, 3].map((i) => (
        <ellipse key={i} cx="189" cy="137" rx={61 + i * 26 * fuerza} ry={44 + i * 18 * fuerza}
          fill="none" stroke={i === 1 ? "#FFCC97" : CE.orange} strokeWidth={4 - i}
          opacity={(1 - fuerza * .85) * (1.2 - i * .26)} transform="rotate(-23 189 137)" />
      ))}
      <path d="M88 170 65 187m242-98 24-18m-79 118 14 24m-124-141-19-25"
        fill="none" stroke="#F7B983" strokeWidth="3" strokeLinecap="round" opacity={1 - fuerza} />
    </svg>
  );
}
