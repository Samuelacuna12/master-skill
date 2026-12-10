import React from "react";
import { CE } from "../CeKit";

const KRAFT_GRAIN = "repeating-linear-gradient(97deg,#38221424 0 1px,transparent 1px 5px)";
const BOARD_FIBER = "repeating-linear-gradient(89deg,#4e2b1817 0 1px,transparent 1px 6px,#fff2c912 6px 7px,transparent 7px 12px)";
const BOARD_EDGE = "repeating-linear-gradient(90deg,#754d31 0 2px,#cf9e6b 2px 4px,#eec498 4px 6px,#9e6b46 6px 8px)";
export const PAPER_CUT = "polygon(0 0,100% 0,100% 71%,93% 73%,95% 77%,89% 79%,91% 84%,85% 87%,87% 91%,78% 93%,76% 100%,0 100%)";

const FIBRAS = [
  { x: 247, y: 436, dx: 104, dy: 159, angle: -50, width: 8 },
  { x: 268, y: 414, dx: 72, dy: 92, angle: 90, width: 6 },
  { x: 291, y: 372, dx: 122, dy: 124, angle: 16, width: 10 },
  { x: 300, y: 354, dx: 74, dy: 75, angle: 39, width: 5 },
  { x: 242, y: 454, dx: 61, dy: 134, angle: -72, width: 9 },
] as const;

export function Fragmento({ peel }: { peel: number }) {
  const scatter = Math.max(0, (peel - 0.32) / 0.68);
  return (
    <>
      <div aria-hidden="true" style={{
        position: "absolute", inset: 0, transformOrigin: "90% 83%", opacity: 1 - .17 * peel,
        transform: `translate3d(${65 * peel}px, ${162 * peel}px, ${70 * peel}px) rotate(${53 * peel}deg) rotateY(${-46 * peel}deg)`,
      }}>
        <div style={{
          position: "absolute", inset: 0,
          clipPath: "polygon(100% 70.7%,100% 100%,75.7% 100%,78% 92.7%,86.7% 90.7%,84.7% 86.7%,90.7% 83.7%,88.7% 78.7%,94.7% 76.7%,92.7% 72.7%)",
          borderBottom: "4px solid #8B6D4D",
          background: `${KRAFT_GRAIN},linear-gradient(163deg,#FFF4E3 52%,#EAD6B9 82%,#B08A64)`,
        }} />
      </div>
      <svg aria-hidden="true" viewBox="0 0 312 476" width="100%" height="100%"
        opacity={scatter} style={{ position: "absolute", inset: 0, overflow: "visible", transform: `translateZ(${32 * scatter}px)` }}>
        {FIBRAS.map(({x,y,dx,dy,angle,width}) => (
          <path key={x} d={`M0 0l${width} -2l${-width * .64} 5z`} fill={CE.paper}
            transform={`translate(${x + dx * scatter} ${y + dy * scatter}) rotate(${angle * scatter})`} />
        ))}
      </svg>
    </>
  );
}

export function Filamentos({ amount }: { amount: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 312 476" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: amount, overflow: "visible", filter: "drop-shadow(0 0 3px #fff6)" }}>
      <g stroke="#d9d8d5" strokeWidth="1.1" fill="none" opacity=".72">
        <path d="M205 0 260 71 310 111M231 -8 260 71 318 52M272 -8 260 71 221 153M314 1 260 71 316 147M260 71 184 94" />
        <path d="M223 24Q232 28 242 23Q253 31 266 28Q276 35 290 30Q290 42 298 57Q289 67 286 93Q271 95 256 100Q245 87 232 85Q232 69 227 51Z" />
        <path d="M244 50Q249 51 253 48Q258 55 264 51Q270 56 276 51Q277 62 284 63Q278 70 276 84Q268 81 255 83Q253 78 245 76Q247 69 244 50Z" />
        <path d="M0 341 66 400 0 453M0 378 66 400 0 473M0 420 66 400 83 477M0 473 66 400 119 453M66 400 104 367" />
        <path d="M16 354Q18 370 18 383Q25 395 21 414Q26 424 16 440Q29 442 38 431Q62 433 73 430Q82 422 88 419M36 373Q33 385 42 392Q46 398 39 407Q43 414 37 424Q50 415 61 414Q68 417 70 417Q74 412 78 411" />
      </g>
      <g fill="#fbf5ea" opacity=".8">
        <circle cx="260" cy="71" r="2.5" /><circle cx="286" cy="93" r="1.8" /><circle cx="232" cy="85" r="1.7" />
        <circle cx="66" cy="400" r="2.8" /><circle cx="88" cy="419" r="2" /><circle cx="42" cy="392" r="1.9" />
      </g>
    </svg>
  );
}

function Remache({ left }: { left: number }) {
  return <div style={{
    position: "absolute", top: 9, left, width: 9, height: 9, borderRadius: "50%",
    border: "1px solid #E1AA73",
    background: "radial-gradient(circle at 34% 29%, #FFE1AA, #9B6642 64%, #3E2111 80%)",
    boxShadow: "0 2px 3px #321A0F",
  }} />;
}

function Bisagra({ opacity, depth }: { opacity: number; depth: number }) {
  return (
    <div aria-hidden="true" style={{
      position: "absolute", left: 116, top: 141, width: 87, height: 56, borderRadius: 8,
      transform: `translateZ(${depth}px) rotate(-7deg)`, opacity,
      background: `${KRAFT_GRAIN},linear-gradient(124deg,#F7D2A2 3%,#8B4D28 51%,#B57849 67%,#3D2418)`,
      boxShadow: "0 7px 10px #391C13C7,inset 0 2px 0 #FFEAC2", border: "1px solid #C89662",
    }}>
      <div style={{
        position: "absolute", top: 24, left: -4, right: -4, height: 15, borderRadius: 10,
        background: "repeating-linear-gradient(90deg,transparent 0 13px,#2E190F88 13px 17px),linear-gradient(#FFDAA9,#D38C4D 24%,#7D441F 62%,#2F1A0F)",
        border: "1px solid #BA7D51", boxShadow: "0 4px 7px #2B170EC9,inset 0 1px 0 #FFE1B5",
      }} />
      <Remache left={11} />
      <Remache left={65} />
      <div style={{ position: "absolute", left: 10, right: 10, bottom: 6, height: 2, background: "#F1B78981" }} />
    </div>
  );
}

function Puntal({ opening, opacity, depth }: { opening: number; opacity: number; depth: number }) {
  return (
    <div aria-hidden="true" style={{
      position: "absolute", left: 146, top: 171, width: 40, height: 355, opacity,
      transform: `translateZ(${depth}px) rotate(${13 + 18 * opening}deg) rotateX(${39 * opening}deg)`,
      transformOrigin: "54% 4%", transformStyle: "preserve-3d",
      borderRadius: "4px 4px 8px 8px",
      background: `${BOARD_FIBER},linear-gradient(90deg,#4E2F1D 0%,#B77948 17%,#F3BE79 39%,#CE9259 67%,#714022 100%)`,
      border: "1px solid #E7B582",
      boxShadow: "inset 2px 0 0 #FDD1A1,8px 11px 12px #40261782",
    }}>
      <div style={{
        position: "absolute", top: 16, bottom: 24, left: 7, right: 8,
        background: "repeating-linear-gradient(95deg,#7B4B2969 0 1px,transparent 1px 6px)",
        borderRadius: 6,
      }} />
      <div style={{
        position: "absolute", bottom: -3, left: -2, right: -2, height: 21, borderRadius: "3px 3px 7px 7px",
        border: "1px solid #D8A675", boxShadow: "0 4px 3px #2C1713A8,inset 0 1px 0 #FFCD99",
        background: "repeating-radial-gradient(ellipse at 23% 38%,#925735 0 1px,#C38B58 2px 4px)",
      }} />
    </div>
  );
}

export function Caballete({ amount }: { amount: number }) {
  const opacity = Math.min(1, amount * 4.4);
  const lit = 0.43 + amount * 0.41;
  const depth = 8 + amount * 8;
  return (
    <>
      <div style={{
        position: "absolute", inset: 0, borderRadius: 14, border: "2px solid #F2C89A",
        overflow: "hidden", background: `${BOARD_FIBER},linear-gradient(114deg,#B37C51,#EEBF8C 15%,#CB925D 47%,#BD824E 75%,#75492B)`,
        boxShadow: "inset 0 0 50px #4528188C,0 15px 27px #000B",
      }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at ${19 + 44 * amount}% 14%,#FFF0CAA8,transparent 64%)`, opacity: lit }} />
        <div style={{ position: "absolute", inset: "10px 17px", border: "1px solid #8053328D", borderRadius: 8, boxShadow: "inset 0 1px 1px #FFF0C59A" }} />
        <div style={{
          position: "absolute", inset: "8px auto 8px 3px", width: 11,
          background: `linear-gradient(90deg,#8E532F,transparent 64%,#75492A9D),${BOARD_EDGE}`,
          borderRight: "1px solid #FFE2B9",
        }} />
        <div style={{ position: "absolute", inset: "15px 16px auto", height: 15, opacity: .89, background: BOARD_EDGE, boxShadow: "0 3px 4px #4C2C1E96" }} />
        <div style={{ position: "absolute", inset: "auto 17px 14px", height: 10, opacity: .75, background: BOARD_EDGE, boxShadow: "0 -3px 3px #F0C19562" }} />
        <svg aria-hidden="true" viewBox="0 0 312 476" preserveAspectRatio="none" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          <path d="M40 35C43 131 25 185 28 251L37 432M276 39c-4 103 8 247-3 377M181 32c12 46-16 121-7 210" stroke="#6B4228" strokeOpacity=".15" fill="none" strokeWidth="3" />
          <path d="M39 124l23-4m-29 178 17-3m193-224 36-7m-22 236 24-1m-42 57 33-5M37 414l18 1m27-3 12-2m170-170 28-3" stroke="#65452F" strokeOpacity=".36" fill="none" strokeWidth=".85" />
          <path d="M42 86q57 11 81-3m111 79 17-2m-15 212 28 4m-210-93 36-8m24 154 36-2" stroke="#FFEDC8" strokeOpacity=".50" fill="none" strokeWidth="1.2" />
          <path d="m138 160 53-7 20 16-6 37-63 7-12-21z" fill="#6B3528" fillOpacity=".25" stroke="#FFDB9F" strokeOpacity=".55" opacity={opacity} />
        </svg>
        <div style={{
          position: "absolute", top: 181, left: 166, width: 32, height: 293,
          transformOrigin: "center top", transform: `skewX(${31 * amount}deg) scaleY(${1 - amount * 0.2})`,
          background: "linear-gradient(180deg,#3D2115A8,#492B1611)", opacity: amount,
        }} />
      </div>
      <Puntal opening={amount} opacity={opacity} depth={depth} />
      <Bisagra opacity={opacity} depth={depth + 2} />
    </>
  );
}

export function Moño({ gift }: { gift: number }) {
  const ribbonFace = "linear-gradient(90deg,#8f2d05,#f66413 19%,#ffa258 41%,#ff7a1a 55%,#a83304 87%,#fe9d4f)";
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, opacity: gift, transform: "translateZ(9px)", pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: 1, bottom: 0, left: "71%", width: 26, borderRadius: 4, background: ribbonFace, boxShadow: "2px 2px 5px #59230c92", transform: `scaleY(${gift})`, transformOrigin: "top" }} />
      <div style={{ position: "absolute", top: "19%", left: 1, right: 1, height: 25, borderRadius: 4, background: ribbonFace, boxShadow: "2px 2px 5px #59230c92", transform: `scaleX(${gift})`, transformOrigin: "72% 50%" }} />
      <svg viewBox="0 0 176 138" style={{ position: "absolute", top: "4%", right: "-6%", width: "60%", overflow: "visible", transformOrigin: "51% 65%", transform: `scale(${.54 + .46 * gift}) rotate(${10 * (1 - gift)}deg)`, filter: "drop-shadow(0 8px 6px #73270d93)" }}>
        <path d="M88 78Q62 101 60 135L43 119 24 126Q41 92 75 70Z" fill="#ec5210" stroke="#ff9c47" strokeWidth="2" />
        <path d="M89 74Q124 83 146 118L124 115 114 134Q100 103 77 83Z" fill="#bc3a04" stroke="#ff8238" strokeWidth="2" />
        <path d="M86 78Q52 78 24 67 4 58 13 36 30 20 54 40 74 49 87 66Z" fill="#a83507" />
        <path d="M88 75Q65 69 36 56 17 49 23 39 38 24 62 44 77 57 91 67Z" fill="#ff8b38" stroke="#ffb975" strokeWidth="3" />
        <path d="M89 71Q112 38 134 32 163 21 163 43 164 70 131 81L93 79Z" fill="#c34209" />
        <path d="M88 70Q117 61 147 48 157 40 148 36 135 30 115 45L88 69Z" fill="#ff954e" stroke="#ffd39a" strokeWidth="3" />
        <path d="M80 69Q88 62 99 70L100 84Q92 92 80 84Z" fill={CE.orange} stroke="#ffc482" strokeWidth="3" />
      </svg>
    </div>
  );
}
