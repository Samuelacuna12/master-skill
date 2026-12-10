import type { CSSProperties, ReactNode } from "react";
import { bigNum, CE } from "../CeKit";
import { Shopper } from "./CheckoutShopper";

export { Shopper } from "./CheckoutShopper";

const MAX_WIDTH = 1080;
const MAX_HEIGHT = 1920;
const HORIZON = 1040;
const FOG_FLOOR = "#140e0a";

type LensProps = {
  children: ReactNode;
  x: number;
  y: number;
  scale: number;
  roll: number;
  yaw: number;
  pitch?: number;
  blur: number;
  safeTop?: number;
};

export function CheckoutLens({ children, x, y, scale, roll, yaw, pitch = 0, blur, safeTop = 0 }: LensProps) {
  return (
    <div style={{
      position: "absolute", inset: 0,
      filter: blur > .25 ? `blur(${blur}px)` : undefined,
      clipPath: safeTop === 0 ? undefined : `inset(${safeTop}px 0 0)`,
    }}>
      <div style={{
        position: "absolute", inset: 0, transformStyle: "preserve-3d",
        transformOrigin: "540px 1060px",
        transform: `perspective(1480px) translate3d(${x}px,${y}px,0) rotateZ(${roll}deg) rotateX(${pitch}deg) rotateY(${yaw}deg) scale(${scale})`,
      }}>{children}</div>
    </div>
  );
}

type HallProps = {
  sweep: number;
  gate?: number;
  energy: number;
  style?: CSSProperties;
  vanishing?: number;
};

export function CheckoutHall({ sweep, gate = 0, energy, style, vanishing = 0 }: HallProps) {
  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", ...style }}>
      <div style={{
        position: "absolute", inset: 0,
        background: `radial-gradient(ellipse 685px 518px at ${415 + sweep * 270}px 1205px, #843616 0%, #301710 46%, ${CE.bg}00 82%)`,
        opacity: .33 + .36 * energy,
      }} />
      <svg viewBox={`0 0 ${MAX_WIDTH} ${MAX_HEIGHT}`} style={{ width: MAX_WIDTH, height: MAX_HEIGHT, overflow: "visible" }}>
        <path d={`M-380 1920 ${435 + vanishing} 1040H${660 + vanishing}l864 880`} fill={FOG_FLOOR} opacity=".44" />
        {Array.from({ length: 5 }, (_, index) => {
          const x = -290 + index * 415;
          return (
            <path key={index} d={`M${463 + index * 36 + vanishing} ${HORIZON} ${x + sweep * 31} ${MAX_HEIGHT}`}
              fill="none" stroke={CE.orange} strokeWidth={index === 1 || index === 3 ? 3.5 : 2}
              opacity={.22 + energy * .37} />
          );
        })}
        {Array.from({ length: 10 }, (_, index) => {
          const depth = (index + sweep) / 10;
          const inset = 433 * (1 - depth);
          return (
            <path key={index} d={`M${inset - 65} ${HORIZON + depth ** 2 * 970}H${1145 - inset}`}
              fill="none" stroke={depth > .6 ? "#fa9d5e" : "#a55d35"} strokeWidth={2 + 2 * depth}
              opacity={(depth < .94 ? depth : .06) * (.31 + .36 * energy)} />
          );
        })}
        <path d="M-100 1890C660 1650 800 1410 1190 1430" fill="none" stroke="#fd7a31" strokeWidth="5"
          opacity={.12 + .49 * gate} />
      </svg>
      <div style={{
        position: "absolute", left: sweep * 1320 - 250, top: 990, width: 184, height: 810,
        background: "linear-gradient(97deg, transparent 41%, #ffab793c 56%, transparent 69%)",
        transform: "rotate(27deg) skewY(-12deg)", filter: "blur(27px)", opacity: energy,
      }} />
    </div>
  );
}

const QUEUE = [
  { x: 16, y: 958, scale: .91, depth: 58, gesture: .29, pose: "chaqueta", mirrored: false },
  { x: 341, y: 899, scale: .96, depth: 85, gesture: .04, pose: "camisa", mirrored: true },
  { x: 647, y: 847, scale: 1.02, depth: 142, gesture: .17, pose: "buzo", mirrored: false },
] as const;

type QueueProps = {
  arrivals: readonly number[];
  sweep: number;
  step: number;
  thirdLight: number;
  spread?: number;
  depart?: number;
  focusThird?: number;
  style?: CSSProperties;
};

export function CheckoutQueue({
  arrivals, sweep, step, thirdLight, spread = 0, depart = 0, focusThird = 0, style,
}: QueueProps) {
  return (
    <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", ...style }}>
      {QUEUE.map(({ x, y, scale, depth, gesture, pose, mirrored }, index) => {
        const enter = arrivals[index] ?? 0;
        const light = index === 2 ? thirdLight : .69 + Math.sin(sweep * Math.PI * 2 + index) * .24;
        const direction = 1 - index;
        const travelX = [-211 * depart, 109 * depart, -316 * focusThird][index];
        const travelY = [205 * depart, -37 * depart, 128 * focusThird][index];
        const travelZ = [102 * depart, -243 * depart, 54 * focusThird][index];
        const turn = [-29 * depart, -51 * depart, 18 * focusThird][index];
        const stance = index === 2 ? -.27 + focusThird * .32 : direction * spread * .31;
        const usingPhone = index === 1 ? (.4 + spread * .63) * (1 - depart) : 0;
        return (
          <Shopper key={x} id={`checkout-queue-${index}`} light={light} step={step + index * .31}
            pose={pose} mirrored={mirrored} gesture={gesture * enter + spread * .4}
            stance={stance} phone={usingPhone}
            style={{
              position: "absolute", left: x, top: y,
              transform: `translate3d(${travelX + (1 - enter) * (210 + index * 100) + direction * spread * 250}px,${travelY + (1 - enter) * 190 + Math.sin(step * Math.PI * 2 + index) * 10}px,${depth + travelZ}px) rotateY(${turn + direction * (14 + spread * 22)}deg) scale(${scale + spread * .14})`,
              opacity: Math.min(1, enter) * (index === 2 ? 1 : 1 - depart * .64),
              filter: `drop-shadow(0 0 ${15 + depth * .11}px rgba(255,122,26,${light * .37}))`,
            }} />
        );
      })}
    </div>
  );
}

export function CheckoutNumeral({ value, style, size = 602 }: { value: 1 | 2 | 3; size?: number; style?: CSSProperties }) {
  const face = bigNum(size);
  return (
    <div style={{
      ...face, position: "absolute", width: 610, lineHeight: .85, textAlign: "center",
      filter: "drop-shadow(0 9px 0 #b87d55) drop-shadow(0 23px 0 #6a4535) drop-shadow(0 30px 40px #000a)",
      ...style,
    }}>{value}</div>
  );
}
