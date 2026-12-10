import type { CSSProperties } from "react";
import { CE } from "../CeKit";

export const CART_WIDTH = 640;
export const CART_HEIGHT = 510;
export const BOX_WIDTH = 262;
export const BOX_HEIGHT = 222;
const BOX_INK = "#281b11";

type BoxProps = {
  label?: boolean;
  style?: CSSProperties;
};

function ProductBoxArt({ label }: { label: boolean }) {
  return (
    <g>
      <path d="M2 79 89 28 260 61 176 111Z" fill="#fed59e" />
      <path d="M2 79 176 111v107L2 180Z" fill={CE.kraft} />
      <path d="M176 111 260 61v105l-84 52Z" fill="#9e633b" />
      <path d="M2 82 176 114l84-50M176 111v104M7 177l166 37" fill="none" stroke="#ffdead" strokeWidth="2.4" opacity=".8" />
      <path d="M75 40 240 73l-24 15L49 55Z" fill="#f5ebe0" opacity=".84" />
      <path d="M124 100 152 105v45l-17-11-11 4Z" fill="#f1d7b4" />
      <path d="M4 89 173 123m-169 0 169 35m-169 0 169 35m7 14 73-45" fill="none" stroke="#603a22" strokeWidth="1.3" opacity=".17" />
      <path d="m201 156 8-16m4 10 8-17m4 10 8-17m4 10 8-17m-46 44 47-30" fill="none" stroke="#41261a" strokeWidth="2.5" opacity=".65" />
      {label ? (
        <text x="16" y="151" transform="skewY(12)" fill={BOX_INK} fontSize={28} fontWeight={800}
          fontFamily="Inter, system-ui, sans-serif">Tu producto</text>
      ) : null}
    </g>
  );
}

export function ProductBox({ label = true, style }: BoxProps) {
  return (
    <svg aria-hidden viewBox={`0 0 ${BOX_WIDTH} ${BOX_HEIGHT}`}
      style={{ display: "block", width: BOX_WIDTH, height: BOX_HEIGHT, overflow: "visible", ...style }}>
      <ProductBoxArt label={label} />
    </svg>
  );
}

type CheckoutCartProps = {
  id: string;
  boxes?: readonly number[];
  travel: number;
  tilt?: number;
  lost?: number;
  labels?: boolean;
  style?: CSSProperties;
};

const BOX_SLOTS = [
  { x: 292, y: 125, scale: .83, angle: 5 },
  { x: 166, y: 137, scale: .96, angle: -5 },
] as const;

const WHEEL_POSITIONS = [
  { x: 136, y: 454, r: 36 },
  { x: 448, y: 463, r: 40 },
  { x: 511, y: 391, r: 27 },
] as const;

export function CheckoutCart({
  id, boxes = [1, 1], travel, tilt = 0, lost = 0, labels = false, style,
}: CheckoutCartProps) {
  const steel = `${id}-basket`;
  const shine = `${id}-shine`;
  const wheels = `${id}-wheels`;
  return (
    <svg aria-hidden viewBox={`0 0 ${CART_WIDTH} ${CART_HEIGHT}`}
      style={{ display: "block", width: CART_WIDTH, height: CART_HEIGHT, overflow: "visible", ...style }}>
      <defs>
        <linearGradient id={steel} x1="0" x2=".18" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#fff2df" />
          <stop offset=".32" stopColor="#b2967b" />
          <stop offset=".63" stopColor="#6e5146" />
          <stop offset=".77" stopColor="#e8c9af" />
          <stop offset="1" stopColor="#533d32" />
        </linearGradient>
        <linearGradient id={shine} x2=".84" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#fff2d8" />
          <stop offset=".56" stopColor="#f9b97b" />
          <stop offset="1" stopColor={CE.orange} />
        </linearGradient>
        <radialGradient id={wheels}>
          <stop stopColor="#bc987e" />
          <stop offset=".47" stopColor="#6c5345" />
          <stop offset=".54" stopColor="#2a1c17" />
          <stop offset=".85" stopColor="#130e0c" />
          <stop offset="1" stopColor="#70574a" />
        </radialGradient>
      </defs>
      <ellipse cx="340" cy="486" rx={221 + 30 * lost} ry="20" fill={CE.bg} opacity={.64 - .31 * lost} />
      <g transform={`rotate(${tilt} 321 419)`}>
        <path d="m162 238 46 125 272 31 36-47M171 126l390 19 37-48-394-21Z" fill="#201713"
          stroke={`url(#${steel})`} strokeWidth="8" strokeLinejoin="round" />
        <path d="m194 396 307 24 38-39M507 349l21 79m-368-60L127 451" fill="none"
          stroke="#5d483f" strokeWidth="13" strokeLinecap="round" />
        {WHEEL_POSITIONS.map(({ x, y, r }) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${travel * 1080})`}>
            <circle r={r} fill={`url(#${wheels})`} stroke="#b5947c" strokeWidth="2" />
            <path d={`M${-r * .69} 0h${r * 1.38}M0 ${-r * .69}v${r * 1.38}`}
              stroke="#a27f6b" strokeWidth="4" opacity=".66" />
            <circle r={r * .25} fill="#f3d4bb" stroke="#4b3429" strokeWidth="3" />
          </g>
        ))}
        {BOX_SLOTS.map(({ x, y, scale, angle }, i) => {
          const arrival = boxes[i] ?? 0;
          return (
            <g key={x} opacity={arrival} transform={`translate(${x + (1 - arrival) * 145} ${y - (1 - arrival) * 252}) rotate(${angle - (1 - arrival) * 19}) scale(${scale})`}>
              <ProductBoxArt label={labels && i === 1} />
            </g>
          );
        })}
        <path d="M31 59h82l18 13 69 306c4 18 11 23 30 24l247 16c15 0 24-4 29-15l31-66"
          fill="none" stroke={`url(#${steel})`} strokeWidth="15" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M30 58h76" stroke="#4a2520" strokeWidth="28" strokeLinecap="round" />
        <path d="M35 54h65" stroke={`url(#${shine})`} strokeWidth="16" strokeLinecap="round" />
        <path d="m143 133 417 28-48 176-329-20Z" fill="#f4d6c1" fillOpacity=".1"
          stroke={`url(#${steel})`} strokeWidth="15" strokeLinejoin="round" />
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M${155 + i * 36} ${137 + i * 2.2} ${191 + i * 28} ${313 + i * 1.9}`}
            fill="none" stroke={`url(#${steel})`} strokeWidth={i % 3 === 0 ? 6 : 4}
            opacity={labels && i > 1 && i < 7 ? .64 : .86} />
        ))}
        <path d="m156 188 386 26m-374 25 359 24m-349 20 336 22"
          fill="none" stroke={`url(#${steel})`} strokeWidth={labels ? 4 : 6} opacity={labels ? .76 : 1} />
        <path d="m147 127 414 30 31-56-394-24-52 50m41 187 327 18" fill="none"
          stroke={`url(#${shine})`} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        <path d="m143 133 417 28-48 176-329-20Z" fill={CE.loss} stroke={CE.loss} strokeWidth="8"
          opacity={lost * .78} />
        <path d="m300 193 54 75m1-71-56 66" fill="none" stroke="#ffb1a7" strokeWidth="8"
          opacity={lost} strokeLinecap="round" />
      </g>
    </svg>
  );
}
