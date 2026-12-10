import type { FC } from "react";
import { CE } from "../CeKit";
import type { Mundo } from "../mundo";

const flecks = Array.from({ length: 34 }, (_, i) => ({
  phase: i * 2.39996323,
  orbit: 0.26 + (i % 13) / 15,
  size: 2 + (i % 6) * 0.9,
  rate: 0.51 + (i % 7) * 0.10,
}));

export const Luces: FC<Pick<Mundo, "spin" | "x" | "y" | "glow" | "fill">> = ({ spin, x, y, glow, fill }) => (
  <>
    <div style={{
      position: "absolute", inset: 0, pointerEvents: "none",
      background: `radial-gradient(ellipse 650px 556px at ${x}px ${y + 76}px, rgba(255,107,24,${0.15 * glow}) 0%,rgba(234,77,21,${0.046 * glow}) 40%,transparent 79%)`,
    }} />
    <div style={{
      position: "absolute", left: x - 960, top: y + 156, height: 132, width: 1920, pointerEvents: "none",
      transform: `rotate(${-13 + Math.sin(spin) * 15}deg) translateY(${Math.sin(spin * 1.3) * 94}px)`,
      background: "radial-gradient(ellipse,#ffa14b66 0%,#ff591823 25%,transparent 68%)", opacity: (0.18 + fill * 0.24) * Math.min(1, Math.max(0.22, (1940 - y) / 650)),
    }} />
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", pointerEvents: "none" }}>
      {flecks.map(({ phase, orbit, size, rate }, i) => {
        const theta = phase + spin * rate;
        const cx = x + Math.cos(theta) * (305 + orbit * 610);
        const cy = y + 120 + Math.sin(theta * 0.96) * (125 + orbit * 430);
        const luma = (0.25 + glow * 0.64) * (0.5 + 0.5 * Math.sin(theta * 1.7)) ** 2;
        return (
          <ellipse key={phase} cx={cx} cy={cy} rx={size} ry={i % 3 === 0 ? size * 0.48 : size}
            fill={i % 4 === 0 ? "#ffda9e" : CE.orange} opacity={luma} />
        );
      })}
    </svg>
  </>
);

export const Cruce: FC<Mundo["bridge"]> = ({ phase, coverage, track }) => {
  if (coverage === 0) return null;
  const direction = track % 2 === 0 ? 1 : -1;
  const open = (1 - coverage) * 98;
  return (
    <div style={{
      position: "absolute", inset: 0, pointerEvents: "none",
      clipPath: `polygon(0 ${open * (phase < 0.5 ? 0.95 : 0)}%,100% ${open * (phase < 0.5 ? 1 : 0.06)}%,100% ${100 - open * (phase >= 0.5 ? 0.88 : 0)}%,0 ${100 - open * (phase >= 0.5 ? 1 : 0.04)}%)`,
      background: `radial-gradient(ellipse 1100px 970px at ${540 + direction * (phase - 0.5) * 1230}px 1220px,#482813 0%,#28190f 21%,#120c09 48%,${CE.bg} 72%)`,
    }}>
      <div style={{
        position: "absolute", left: -600, top: 985, width: 2240, height: 240, borderRadius: 100,
        transform: `perspective(900px) translateX(${direction * (phase - 0.5) * 1020}px) rotate(${direction * (16 + phase * 8)}deg) rotateX(43deg)`,
        background: "repeating-linear-gradient(180deg,#ffc3892b 0 2px,transparent 2px 7px),linear-gradient(180deg,#170f0c,#4f392a 6%,#39281f 8%,#1b1411 57%,#bf662e 61%,#ffd3a2 62%,#7d482e 64%,#211410 87%,#35231a)",
        boxShadow: "0 38px 150px #cb4c266b,0 13px 0 #170c08",
        filter: `blur(${2 + 15 * Math.sin(phase * Math.PI)}px)`,
      }} />
    </div>
  );
};
