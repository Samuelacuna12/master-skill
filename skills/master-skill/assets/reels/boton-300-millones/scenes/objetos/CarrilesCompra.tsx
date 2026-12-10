import type { CSSProperties } from "react";
import { ease, prog, stagger } from "../../../../src/engine/moves";
import { bigNum, CE } from "../CeKit";
import { CART_HEIGHT, CART_WIDTH, CheckoutCart } from "./CheckoutCart";

const LANES = [
  { x: 641, y: 1028, size: .62, offset: 95, angle: 29 },
  { x: 367, y: 1115, size: .74, offset: 100, angle: -43 },
  { x: -106, y: 1196, size: .86, offset: 76, angle: -68 },
  { x: 361, y: 921, size: .71, offset: -40, angle: 0 },
] as const;

export function CompraFinal({
  f, dropAt, isolateAt, departure, enter = 1, showFigure = true,
}: {
  f: number;
  dropAt: number;
  isolateAt: number;
  departure: number;
  enter?: number;
  showFigure?: boolean;
}) {
  const isolation = prog(f, isolateAt - 36, 36, ease.inOut);
  const figure = prog(f, dropAt - 33, 33, ease.out);
  return (
    <div style={{
      position: "absolute", inset: 0, transformStyle: "preserve-3d",
      transform: `translateY(${departure * 600}px) rotateX(${departure * -16}deg) scale(${1 + departure * .43})`,
      opacity: enter * (1 - departure), transformOrigin: "540px 1450px",
    }}>
      {showFigure ? <CompraFigura f={f} dropAt={dropAt} isolateAt={isolateAt} /> : null}
      <svg aria-hidden viewBox="0 0 1080 960"
        style={{ position: "absolute", left: 0, top: 980, width: 1080, height: 960, overflow: "visible" }}>
        <path d="m-110 905 676-524 157-315 63 8-113 365-452 521"
          fill="none" stroke={CE.orange} strokeWidth={3 + isolation * 3} opacity={.4 + isolation * .42} />
        <path d="m-130 515 415-235 163-251m-229 652 282-171 152-278m-333 548 286-189 107-277"
          fill="none" stroke="#ffd2ac" strokeWidth="2" opacity={.32 + figure * .2} />
      </svg>
      {LANES.map(({ x, y, size, offset, angle }, index) => {
        const lostAt = dropAt + (index - 2) * 7;
        const falls = angle !== 0;
        const loss = falls ? prog(f, lostAt - 26, 26, ease.back) : 0;
        const visibleLoss = Math.min(1, loss);
        const dropX = falls ? (index < 2 ? 81 : -13) * loss + index * isolation * 36 : -92 * isolation;
        const dropY = falls ? offset * loss + 58 * isolation : 74 * isolation;
        const rattle = falls ? Math.sin((f - lostAt) * .54) * (1 - prog(f, lostAt, 20)) * loss * 7 : 0;
        const wheelTrip = (f - dropAt) * (falls ? .0028 : .0065);
        const cartSize = size + (falls ? -.08 : .29) * isolation;
        return (
          <CheckoutCart key={x} id={`checkout-lane-${index}`} travel={wheelTrip}
            tilt={angle * loss + rattle} lost={visibleLoss} style={{
              position: "absolute", left: x + dropX + 40 * (1 - enter),
              top: y + dropY + 400 * (1 - enter), width: CART_WIDTH * cartSize, height: CART_HEIGHT * cartSize,
              opacity: falls ? 1 - isolation * .35 : 1,
              filter: falls ? `drop-shadow(0 0 ${18 + 19 * loss}px rgba(240,68,58,${.25 * loss}))`
                : `drop-shadow(0 0 ${20 + 38 * isolation}px #ff732d88)`,
            }} />
        );
      })}
    </div>
  );
}

export function CompraFigura({ f, dropAt, isolateAt }: { f: number; dropAt: number; isolateAt: number }) {
  const entry = prog(f, dropAt - 27, 27, ease.out);
  const exit = prog(f, isolateAt - 37, 37, ease.inOut);
  return (
    <div style={{
      position: "absolute", top: 597 + 77 * (1 - entry), left: 62, right: 118,
      height: 330, color: CE.ink, opacity: entry * (1 - exit),
      transform: `perspective(1390px) translate(${-101 * (1 - entry) + 245 * exit}px,${17 * exit}px) rotateY(${(1 - entry) * -22 + exit * 51}deg)`,
      display: "flex", alignItems: "baseline", justifyContent: "space-evenly", gap: 20,
      textShadow: "0 22px 35px #000d",
    }}>
      <span style={bigNum(310, CE.loss)}>3</span>
      <span style={{
        fontFamily: "Inter, system-ui, sans-serif", fontWeight: 900, fontSize: 64,
        letterSpacing: "-.065em", whiteSpace: "nowrap",
      }}>DE CADA</span>
      <span style={bigNum(270, CE.paper)}>4</span>
    </div>
  );
}

const MAIL_COUNT = 17;
const MAIL_W = 220;
const MAIL_H = 143;

export function CheckoutEnvelope({ style, face }: { style: CSSProperties; face: number }) {
  return (
    <div aria-hidden style={{
      width: MAIL_W, height: MAIL_H, boxSizing: "border-box",
      border: "2px solid #ffdfbf", borderRadius: 13, overflow: "hidden",
      background: `linear-gradient(163deg, #fff6ea, ${CE.paper} 52%, #cba78a)`,
      boxShadow: "0 15px 36px #110a07b8, inset 0 0 15px #23201724",
      ...style,
    }}>
      <svg viewBox={`0 0 ${MAIL_W} ${MAIL_H}`} width={MAIL_W} height={MAIL_H}>
        <path d="M2 142 101 64q9-7 17 0l101 79m-99-79 97 68" fill="none" stroke="#b68a6d" strokeWidth="2" opacity=".73" />
        <path d="M-2 0 96 88q14 10 27 0L222 1" fill="#fff3df" stroke="#ba8b69" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M1 0 96 82q15 9 27 0L220 0" fill="none" stroke="#fff8ef" strokeWidth="4" opacity={face} />
        <circle cx="110" cy="84" r={8 + 3 * face} fill={CE.orange} opacity={.55 + .45 * face} />
      </svg>
    </div>
  );
}

export function CheckoutMailTrack({ light, lift, sink, sweep }: {
  light: number; lift: number; sink: number; sweep: number;
}) {
  return (
    <div aria-hidden style={{
      position: "absolute", left: -106, top: 1173, width: 1292, height: 540,
      opacity: lift * (1 - sink), transformOrigin: "center 75%",
      transform: `translate3d(0,${(1 - lift) * 267 + sink * 460}px,${-135 * sink}px) rotateX(${42 - lift * 16 + sink * 43}deg) rotateZ(${-14 + lift * 5}deg)`,
      borderRadius: "38px 38px 12px 12px", border: "3px solid #815c42",
      background: "linear-gradient(170deg, #312924, #12100f 28%, #211b17 83%, #080706)",
      boxShadow: "0 34px 75px #000b, inset 0 6px 28px #9b6c4545", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: "14px 31px 62px", border: "3px solid #a2785a", borderRadius: 32,
        background: "repeating-linear-gradient(0deg, #997253 0px, #362720 6px, #261d19 9px 24px, #0f0c0c 26px 30px)",
        boxShadow: "inset 0 15px 33px #0e0b0b",
      }}>
        {[29, 50, 71].map((left) => (
          <div key={left} style={{
            position: "absolute", top: 0, bottom: 0, width: 4, left: `${left}%`,
            background: CE.orange, opacity: .3 + light * .59, boxShadow: `0 0 15px ${CE.orange}`,
          }} />
        ))}
        <div style={{
          position: "absolute", left: -280 + sweep * 1320, top: 0, width: 330, bottom: 0,
          background: "linear-gradient(82deg, transparent, #e1b18e3b 52%, transparent)", transform: "skewX(19deg)",
        }} />
      </div>
    </div>
  );
}

export function LluviaCorreo({
  f, launchAt, fallOut, energy,
}: { f: number; launchAt: number; fallOut: number; energy: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", opacity: 1 - fallOut }}>
      {Array.from({ length: MAIL_COUNT }, (_, i) => {
        const start = stagger(launchAt, i, 5);
        const duration = 107 + (i % 4) * 9;
        const p = prog(f, start, duration, ease.inOut);
        const gravity = prog(f, start + 18, duration - 18, ease.in);
        const tilt = (i % 2 === 0 ? -1 : 1) * (i * 7 + p * 166);
        const x = 417 + (i % 4) * 42 + (i % 2 === 0 ? 1 : -1) * p * (315 + i % 5 * 182);
        const y = 1185 - Math.sin(p * Math.PI) * (380 + i % 4 * 37) + gravity * 1210 + 80 * fallOut;
        const size = (.59 + (i % 5) * .18) * (.48 + p * .72);
        const visible = prog(f, start, 11) * (1 - prog(f, start + duration - 15, 15));
        return (
          <CheckoutEnvelope key={i} face={energy} style={{
            position: "absolute", left: x, top: y, opacity: visible,
            transform: `rotate(${tilt}deg) rotateY(${-25 + 50 * p}deg) translateZ(${(i % 5) * 32}px) scale(${size})`,
            filter: `blur(${p * 2 + (i % 3) * .8}px)`,
          }} />
        );
      })}
    </div>
  );
}
