import type { FC } from "react";
import { bigNum, CE } from "../CeKit";

type Props = { form: number; advance: number; angle: number; light: number };
const NOTCHES = Array.from({ length: 60 }, (_, index) => index);
const CENTER = 400;

export const Cronometro: FC<Props> = ({ form, advance, angle, light }) => {
  const scale = 0.46 + form * 0.54 + advance * 5.6;
  const drop = Math.min(500, advance * 1030) + form * 38;
  return (
    <div style={{
      position: "absolute", width: 800, height: 800, left: "50%", top: "50%",
      transform: `translate(-50%,-50%) translateY(${drop}px) scale(${scale}) translateZ(60px)`,
      opacity: Math.min(1, form * 1.6), filter: `drop-shadow(0 0 ${32 + light * 30}px #ff7a1a66)`,
    }}>
      <svg viewBox="0 0 800 800" width="100%" height="100%" style={{ position: "absolute", overflow: "visible" }}>
        <defs>
          <radialGradient id="reloj-pintura">
            <stop offset=".47" stopColor="#20130ca6" />
            <stop offset=".73" stopColor="#412011" />
            <stop offset=".88" stopColor="#a64a1c" />
            <stop offset=".96" stopColor="#f68a2b" />
            <stop offset="1" stopColor="#3c1d10" />
          </radialGradient>
          <linearGradient id="reloj-escala" x1="0" x2="1" y1="0" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="#fff4ce" />
            <stop offset=".33" stopColor="#ffb85a" />
            <stop offset=".61" stopColor="#9b3710" />
            <stop offset="1" stopColor={CE.orange} />
          </linearGradient>
        </defs>
        <g opacity={1 - advance}>
          <rect x="356" y="-23" width="88" height="65" rx="14" fill="#4c2b19" />
          <rect x="342" y="-48" width="116" height="46" rx="12" fill="url(#reloj-escala)" />
          <path d="M358 -23H442 M358 -31H442 M358 -14H442" stroke="#63371d" strokeWidth={3} />
          <rect x="633" y="55" width="70" height="36" rx="8" fill="url(#reloj-escala)" transform="rotate(41 652 86)" />
          <circle cx={CENTER} cy={CENTER} r="355" fill="url(#reloj-pintura)" />
          <path d="M400 400V189" stroke="#ffbc77" strokeWidth="6" strokeLinecap="round"
            transform={`rotate(${angle} ${CENTER} ${CENTER})`} />
          <circle cx={CENTER} cy={CENTER} r="15" fill="#ffb568" stroke="#7f3b1c" strokeWidth="7" />
        </g>
        <circle cx={CENTER} cy={CENTER} r="382" fill="none" stroke="#401d0c" strokeWidth="39" />
        <circle cx={CENTER} cy={CENTER} r="369" fill="none" stroke="url(#reloj-escala)" strokeWidth="28" />
        <circle cx={CENTER} cy={CENTER} r="347" fill="none" stroke="#fcc178" strokeOpacity=".7" strokeWidth="4" />
        {NOTCHES.map((index) => (
          <line key={index} x1={CENTER} x2={CENTER} y1="67" y2={index % 5 === 0 ? 112 : 85}
            transform={`rotate(${index * 6} ${CENTER} ${CENTER})`} stroke={index % 5 === 0 ? "#fff0cd" : "#ffa65b"}
            strokeWidth={index % 5 === 0 ? 6 : 2} />
        ))}
        <circle cx={CENTER} cy={CENTER} r="315" fill="none" stroke="#f57d39" strokeWidth="7"
          strokeDasharray="44 1935" transform={`rotate(${angle - 90} ${CENTER} ${CENTER})`} />
      </svg>
      <div style={{
        ...bigNum(146), position: "absolute", top: "36%", left: "22%", width: "56%", textAlign: "center",
        opacity: Math.max(0, form - advance * 2.1),
      }}>60 s</div>
    </div>
  );
};
