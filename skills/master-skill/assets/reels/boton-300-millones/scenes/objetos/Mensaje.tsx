import React from "react";
import { CE, cardShadow } from "../CeKit";

const PAPER = "#F8EBD9";
const CREAM = "#FFE8CD";
const PAPER_EDGE = "#D7AA85";
const EARTH = "#634130";
const FRAME_WIDTH = 945;
const FRAME_HEIGHT = 880;

type MessageProps = {
  fold: number;
  tap: number;
  playhead: number;
  style?: React.CSSProperties;
};

export function Mensaje({ fold, tap, playhead, style }: MessageProps) {
  const depth = 26 + fold * 58;
  const bend = 18 + 84 * fold;
  const paperTilt = fold * 61;
  return (
    <div style={{ position: "absolute", left: 540 - FRAME_WIDTH / 2, width: FRAME_WIDTH,
      height: FRAME_HEIGHT, transformStyle: "preserve-3d", ...style }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 56, background: PAPER_EDGE,
        transform: `translateZ(${-depth}px) rotateX(${paperTilt * .6}deg)`, boxShadow: `0 20px 0 #654030, ${cardShadow}` }} />
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 56,
        transform: `rotateX(${paperTilt}deg) scaleY(${1 - fold * .27})`,
        background: `linear-gradient(148deg,#FFFCF6,${PAPER} 56%,#E4C0A3)`,
        border: `5px solid ${CREAM}`, boxShadow: "inset 0 0 0 7px #EFCDB197" }}>
        <div style={{ height: 82, margin: "29px 45px 27px", display: "flex", alignItems: "center", gap: 23 }}>
          <div style={{ width: 73, height: 73, borderRadius: 38, background: "linear-gradient(135deg,#EAA880,#966141)",
            border: "3px solid #FFFFFB", boxShadow: "0 4px 9px #85594166", display: "grid", placeItems: "center" }}>
            <svg viewBox="0 0 48 48" width="48" height="48">
              <path d="M 12 38 Q 13 27 24 27 Q 35 27 36 38" fill={PAPER} /><circle cx="24" cy="17" r="8" fill={PAPER} />
            </svg>
          </div>
          <div style={{ display: "grid", gap: 11, flex: 1 }}>
            <i style={{ width: 148, height: 13, borderRadius: 12, background: "#78523A9E" }} />
            <i style={{ width: 98, height: 10, borderRadius: 12, background: "#78523A45" }} />
          </div>
          <svg viewBox="0 0 112 58" width="112" height="58" stroke={EARTH} strokeWidth="3.5" fill="none">
            <path d="M 10 13 H 53 Q 60 13 60 20 V 37 Q 60 44 53 44 H 24 L 14 51 V 44 H 10 Q 3 44 3 37 V 20 Q 3 13 10 13 Z" />
            <path d="M 31 27 h 1 m 8 0 h 1 m -18 0 h 1" strokeLinecap="round" strokeWidth="6" />
            <path d="M 76 29 h 1 m 13 0 h 1 m 13 0 h 1" strokeLinecap="round" strokeWidth="6" />
          </svg>
        </div>
        <div style={{ position: "absolute", left: 40, right: 40, top: 141, height: 545, borderRadius: 30, overflow: "hidden",
          background: "radial-gradient(ellipse at 51% 57%,#743B21,#251611 67%,#0C0A09)",
          boxShadow: "inset 0 0 0 4px #3F2B21, 0 8px 0 #C29E83, 0 20px 45px #93664A72" }}>
          <Portada playhead={playhead} />
        </div>
        <div style={{ position: "absolute", display: "flex", alignItems: "center", justifyContent: "space-between",
          left: 56, right: 124, top: 710, height: 90, gap: 16, padding: "0 17px 0 24px", borderRadius: 26,
          background: "linear-gradient(160deg,#F0E0CE,#EACAB1)", border: "2px solid #D7AD8E" }}>
          <i style={{ display: "block", width: 255, height: 11, borderRadius: 8, background: "#936C54AA" }} />
          <div style={{ color: "#683516", fontFamily: "Inter, sans-serif", fontSize: 56, fontWeight: 790,
            letterSpacing: "-.045em", display: "flex", alignItems: "center", gap: 20, transform: `scale(${1 - tap * .12})` }}>
            Enviar <Flecha width={60} color={CE.orangeDeep} />
          </div>
        </div>
        <div style={{ position: "absolute", inset: 0, opacity: fold * .72,
          background: "linear-gradient(170deg,transparent 22%,#221309 48%,#FFE2B54A 49%,transparent 61%)" }} />
      </div>
      <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: "50%", borderRadius: "4px 4px 56px 56px",
        background: "linear-gradient(150deg,#FFFAEE,#F6D9B9 52%,#BB8663)", transformOrigin: "center top",
        boxShadow: "inset 0 0 0 3px #FFDFC5, 0 32px 46px #26130D56",
        transform: `translateZ(${fold * 110}px) rotateX(${bend}deg)`, clipPath: `inset(${(1 - fold) * 100}% 0 0)` }} />
    </div>
  );
}

function Portada({ playhead }: { playhead: number }) {
  return (
    <>
      <svg viewBox="0 0 870 545" width="870" height="545" style={{ transform: "scale(1.02)" }}>
        <defs>
          <linearGradient id="mensaje-estudio-cobre" x2=".68" y2="1">
            <stop stopColor="#FFC685" /><stop offset=".21" stopColor="#FF923E" />
            <stop offset=".62" stopColor="#E96013" /><stop offset="1" stopColor="#5C2512" />
          </linearGradient>
          <linearGradient id="mensaje-estudio-canto" x2=".5" y2="1">
            <stop stopColor="#F8AA62" /><stop offset=".48" stopColor="#813C1D" /><stop offset="1" stopColor="#1C1512" />
          </linearGradient>
        </defs>
        <g transform="rotate(-10 435 270)">
          <path d="M -22 293 H 908 V 437 H -22Z" fill="url(#mensaje-estudio-canto)" />
          <path d="M -22 208 H 908 V 376 H -22Z" fill="url(#mensaje-estudio-cobre)" stroke="#EF9B5B" strokeWidth="5" />
          <path d="M -22 226 H 908 M -22 355 H 908" fill="none" stroke="#422319" strokeWidth="7" strokeDasharray="18 10" />
          <text x="207" y="324" fill="#321911" fontFamily="Inter, sans-serif" fontSize={89}
            fontStyle="italic" fontWeight={900} letterSpacing="-5">¿CUÁL?</text>
        </g>
        <circle cx="703" cy="232" r="58" fill="#20130EC7" stroke="#FFF3DF" strokeWidth="4" />
        <path d="M 688 207 L 732 232 L 688 258 Z" fill="#FFF6E7" stroke="#FFF6E7" strokeWidth="5" strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", bottom: 23, left: 28, right: 28, height: 8, background: "#3A211AC2", borderRadius: 5 }}>
        <div style={{ height: "100%", width: `${(7 + playhead * 88).toFixed(1)}%`, background: "#FFB06A", borderRadius: 5 }} />
      </div>
    </>
  );
}

export function Flecha({ width, color = CREAM, style }: { width: number; color?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 100 90" width={width} height={width * .9} style={{ overflow: "visible", ...style }}>
      <path d="M 7 45 L 91 7 L 74 80 L 51 59 L 34 77 L 28 53 Z" fill={color} stroke="#BD6432" strokeWidth="3" strokeLinejoin="round" />
      <path d="M 28 53 L 91 7 L 51 59 L 35 75 Z" fill="#D89261" stroke="#AB6236" strokeWidth="2" strokeLinejoin="round" />
      <path d="M 12 45 L 87 11 L 54 44" fill="none" stroke="#FFF0CF" strokeWidth="2.2" strokeOpacity=".69" />
    </svg>
  );
}

export function AvionPlegado({ width, light, style }: { width: number; light: number; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 440 370" width={width} height={width * 370 / 440} style={{ overflow: "visible", ...style }}>
      <defs>
        <linearGradient id="envio-ala-superior" x1=".32" y1=".09" x2=".7" y2=".93">
          <stop stopColor="#FFFCF2" /><stop offset=".35" stopColor="#F7DFC4" />
          <stop offset=".75" stopColor="#E6B990" /><stop offset="1" stopColor="#A86B42" />
        </linearGradient>
        <linearGradient id="envio-ala-inferior" x1=".92" y1=".21" x2=".32" y2=".91">
          <stop stopColor="#FFE9C7" /><stop offset=".53" stopColor="#FFD29B" />
          <stop offset=".85" stopColor="#CE956C" /><stop offset="1" stopColor="#8C4F32" />
        </linearGradient>
        <linearGradient id="envio-pliegue" x1=".35" y1="0" x2=".8" y2="1">
          <stop stopColor="#6C402B" /><stop offset=".55" stopColor="#FFDBAB" /><stop offset="1" stopColor="#A45F38" />
        </linearGradient>
        <pattern id="envio-fibra" width="13" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
          <path d="M0 2h13m-10 4h4m1 3h3" stroke="#805032" strokeWidth=".6" opacity=".27" />
        </pattern>
      </defs>
      <path d="M 14 224 L 426 26 L 377 349 L 240 291 L 174 352 L 136 277 Z"
        fill="#8C5235" stroke="#76462D" strokeWidth="7" strokeLinejoin="round" />
      <path d="M 14 220 L 426 24 L 203 250 L 135 278 Z" fill="url(#envio-ala-superior)" stroke="#FFF0D7" strokeWidth="3" />
      <path d="M 135 278 L 426 24 L 239 286 L 173 352 Z" fill="url(#envio-pliegue)" stroke="#CC956D" strokeWidth="2" />
      <path d="M 174 352 L 426 24 L 374 346 L 235 287 Z" fill="url(#envio-ala-inferior)" stroke="#FACFA5" strokeWidth="3" />
      <path d="M 14 220 L 426 24 L 203 250 L 135 278 Z M 174 352 L 426 24 L 374 346 L 235 287 Z"
        fill="url(#envio-fibra)" />
      <path d="M 24 220 L 412 34 M 178 345 L 412 42 M 237 287 L 369 341" stroke="#FFF9ED"
        strokeWidth="2.2" fill="none" opacity={.65 + light * .35} />
      <path d="M 157 272 L 231 210 M 148 264 L 220 207 M 258 273 L 328 311 M 266 261 L 356 305"
        stroke="#71513B" strokeWidth="3" opacity=".58" strokeLinecap="round" />
    </svg>
  );
}

const FLAKES = [
  { dx: -480, dy: 411, angle: -93, width: 152, height: 87, z: 47 },
  { dx: 442, dy: 387, angle: 120, width: 189, height: 93, z: 97 },
  { dx: -401, dy: -269, angle: -112, width: 117, height: 158, z: 82 },
  { dx: 358, dy: -329, angle: 104, width: 169, height: 129, z: 144 },
  { dx: -427, dy: 137, angle: 149, width: 90, height: 67, z: 162 },
  { dx: 383, dy: 112, angle: -177, width: 128, height: 70, z: 223 },
] as const;

export function BordesDePapel({ x, y, spread, light, remaining }: {
  x: number; y: number; spread: number; light: number; remaining: number;
}) {
  return <>{FLAKES.map(({ dx, dy, angle, width, height, z }) => (
    <div key={dx} style={{ position: "absolute", width, height, left: x - width / 2, top: y - height / 2,
      background: `repeating-linear-gradient(0deg,#8C5D401F 0 1px,transparent 1px 4px),linear-gradient(144deg,${PAPER},#D2A783)`,
      border: `3px solid ${CREAM}`, clipPath: "polygon(0 23%,87% 0,100% 17%,92% 46%,100% 62%,81% 100%,15% 87%,20% 65%)",
      transform: `translate3d(${spread * dx}px,${spread * dy + spread ** 2 * 404}px,${spread * z}px) rotateZ(${angle * spread}deg) rotateY(${angle * spread * .47}deg) scale(${.25 + spread * .93})`,
      filter: `drop-shadow(0 19px 29px #281508) brightness(${1 + light * .18}) blur(${spread ** 2 * 3}px)`,
      opacity: remaining * Math.min(1, spread * 12),
    }} />
  ))}</>;
}

function HuellasFormulario({ id, emphasis }: { id: string; emphasis: number }) {
  const field = `${id}-campo`;
  return (
    <svg viewBox="0 0 730 645" width="914" height="808" style={{ display: "block" }}>
      <defs>
        <linearGradient id={field} x2=".2" y2="1">
          <stop stopColor="#FFF9EF" /><stop offset="1" stopColor="#E3C5AA" />
        </linearGradient>
      </defs>
      {[94, 240, 386].map((y, index) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <rect x="26" y="0" width="196" height="10" rx="5" fill="#78533E" opacity=".71" />
          <rect x="26" y="31" width="678" height="91" rx="21" fill={`url(#${field})`}
            stroke={index === 1 ? CE.orange : "#AE8365"} strokeWidth={index === 1 ? 2 + emphasis * 7 : 2} />
          <path d="M 56 76 H 274 M 56 91 H 189" stroke="#795F4F" strokeWidth="6" strokeLinecap="round" opacity=".46" />
        </g>
      ))}
    </svg>
  );
}

const PAPER_HALVES = [
  { side: -1, clip: "polygon(0 0,51% 0,49% 14%,53% 27%,48% 43%,54% 51%,48% 69%,51% 88%,48% 100%,0 100%)" },
  { side: 1, clip: "polygon(51% 0,100% 0,100% 100%,48% 100%,51% 88%,48% 69%,54% 51%,48% 43%,53% 27%,49% 14%)" },
] as const;

export function FormularioPartido({ split, emphasis, style }: { split: number; emphasis: number; style?: React.CSSProperties }) {
  return (
    <div style={{ position: "absolute", width: 914, height: 775, left: 83, transformStyle: "preserve-3d", ...style }}>
      {PAPER_HALVES.map(({ side, clip }) => (
        <div key={side} style={{ position: "absolute", inset: 0, clipPath: clip, borderRadius: 39,
          border: `4px solid ${CREAM}`, background: `linear-gradient(150deg,#FFFBF4,${PAPER} 54%,#CDA383)`,
          transformOrigin: side < 0 ? "15% 60%" : "86% 50%",
          transform: `translate3d(${side * split * 230}px,${split * (side < 0 ? 175 : 40)}px,0) rotateZ(${side * split * 18}deg) rotateY(${side * split * -41}deg)`,
          boxShadow: "inset 0 0 0 10px #EFD0B68C, 0 20px 89px #160D09" }}>
          <div style={{ position: "absolute", left: 28, right: 31, top: 24, height: 63, display: "flex", alignItems: "center", gap: 16,
            paddingLeft: 20, borderRadius: 17, background: "#9C6A501F", color: EARTH }}>
            {[1, 2, 3].map((i) => <i key={i} style={{ width: 11, height: 11, borderRadius: "50%", background: "#8755379B" }} />)}
          </div>
          <HuellasFormulario id={`formulario-${side}`} emphasis={emphasis} />
        </div>
      ))}
    </div>
  );
}

export function CintaEnviada({ fold, light, style }: { fold: number; light: number; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 1300 370" width="1300" height="370" style={{ position: "absolute", overflow: "visible", ...style }}>
      <defs>
        <linearGradient id="cierre-cinta-anverso" x2=".68" y2="1">
          <stop stopColor="#FFE6A9" /><stop offset=".35" stopColor="#FFAD59" /><stop offset=".72" stopColor={CE.orange} />
          <stop offset="1" stopColor="#9C3B19" />
        </linearGradient>
        <linearGradient id="cierre-cinta-reverso" x2=".8" y2=".7">
          <stop stopColor="#F6A866" /><stop offset=".46" stopColor="#D26128" /><stop offset="1" stopColor="#713318" />
        </linearGradient>
      </defs>
      <path d={`M 24 ${163 - fold * 85} Q 187 ${211 + fold * 76} 392 141 C 569 83 760 96 993 149 L 1270 121
          L 1294 253 L 982 286 C 744 233 596 238 403 279 Q 215 ${336 - fold * 34} 7 ${288 + fold * 24} Z`}
        fill="url(#cierre-cinta-reverso)" stroke="#E58343" strokeWidth="4" />
      <path d={`M 24 ${132 - fold * 75} Q 206 ${169 + fold * 75} 397 104 C 595 57 762 67 988 101 L 1286 88
          L 1294 237 L 984 251 C 760 219 594 190 403 251 Q 228 ${309 - fold * 33} 8 ${262 + fold * 31} Z`}
        fill="url(#cierre-cinta-anverso)" stroke="#FFD390" strokeWidth="4" />
      <path d={`M 48 ${162 - fold * 70} Q 207 ${196 + fold * 69} 408 132 C 613 87 756 94 993 127 L 1263 112
          M 36 ${242 + fold * 23} Q 221 ${283 - fold * 37} 397 228 C 588 169 755 190 987 227 L 1266 209`}
        fill="none" stroke="#71361E" strokeDasharray="9 13" strokeWidth="7" opacity=".69" />
      <path d="M 430 178 C 616 123 798 130 1007 176" fill="none" stroke="#FFECB5" strokeWidth="4" opacity={light * .65} />
    </svg>
  );
}
