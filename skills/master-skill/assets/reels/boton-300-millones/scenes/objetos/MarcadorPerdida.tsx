import type { FC } from "react";
import { bigNum, CE } from "../CeKit";

type Props = {
  amount: number;
  cradle: number;
  count: number;
  depart: number;
  year: number;
  settle: number;
  x: number;
  y: number;
  roll: number;
  pitch: number;
  yaw: number;
  zoom: number;
  blur: number;
  sweep: number;
};

const formatter = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
const divisions = Array.from({ length: 23 }, (_, index) => ({ x: 82 + index * 37.1, long: index % 4 === 0 }));
const housing = "linear-gradient(170deg,#3a2a24 0%,#14100d 14%,#191411 88%,#0e0b0a)";
const hatch = "repeating-linear-gradient(120deg,#dfae9424 0 2px,transparent 2px 8px)";

export const MarcadorPerdida: FC<Props> = ({
  amount, cradle, count, depart, year, settle, x, y, roll, pitch, yaw, zoom, blur, sweep,
}) => (
  <div style={{
    position: "absolute", top: 711, left: 44, right: 44, height: 485,
    transform: `perspective(1550px) translate3d(${x * .51}px,${-104 + 104 * cradle + y * .8 + depart * 105}px,0)
      rotateX(${pitch + (1 - cradle) * -41 + depart * 52}deg) rotateY(${yaw}deg) rotateZ(${roll * .61 + settle * sweep * 6}deg) scale(${zoom})`,
    filter: `blur(${blur + (1 - cradle) * 9}px)`,
    opacity: cradle * (1 - depart),
  }}>
    <div style={{
      position: "absolute", inset: "1% -4% -2%", borderRadius: 47,
      border: "5px solid #b38369", background: housing,
      boxShadow: "0 29px 0 #201410, 0 33px 0 #9d6b4e6e, 0 51px 62px #100a08d6, inset 0 7px #edbf9a8c",
      clipPath: "polygon(0 16%,7% 0,91% 0,100% 19%,100% 84%,94% 100%,7% 100%,0 84%)",
    }} />
    <div style={{
      position: "absolute", inset: "4% -3% 2%", borderRadius: 32,
      background: `${hatch},radial-gradient(ellipse at ${49 + sweep * 34}% 1%,#ffe4bf 0%,#c28b69 28%,#7b4d38 39%,#3d2821 72%)`,
      boxShadow: "inset 0 2px #ffeecc8e, inset 0 -4px #eab28f5c",
      clipPath: "polygon(0 15%,5% 0,96% 0,100% 11%,100% 88%,96% 100%,4% 100%,0 90%)",
    }} />
    <div style={{
      position: "absolute", inset: "11% 3.5% 12%", borderRadius: 19, overflow: "hidden",
      background: `radial-gradient(ellipse at ${58 + sweep * 17}% 58%,#381b18,#170e0d 65%,#100b09)`,
      border: "2px solid #8b524736", boxShadow: "0 2px #d5997586, inset 0 6px 19px #0c0908, 0 0 0 9px #1b100d",
    }}>
      <div style={{
        position: "absolute", inset: "0 0 50%", height: "100%",
        background: `radial-gradient(ellipse at ${46 + sweep * 34}% 0%,#f95f5449,transparent 57%)`,
        opacity: count * (0.55 + settle * 0.45),
      }} />
      <div style={{
        position: "absolute", top: 85, left: 17, right: 17, display: "flex", alignItems: "baseline",
        justifyContent: "center", gap: 11, whiteSpace: "nowrap", opacity: count,
        transform: `translateY(${-86 * (1 - count)}px) scale(${.96 + settle * .04})`,
        filter: `drop-shadow(0 7px 12px #951c1c96) blur(${(1 - count) * 10}px)`,
      }}>
        <span style={{ ...bigNum(60, "#ffaba0"), letterSpacing: "-0.078em" }}>-US$</span>
        <span style={{
          ...bigNum(133, "#ff7362"), letterSpacing: "-0.078em", textShadow: "0 2px #ffc3ab8c, 0 5px #9e352e",
        }}>{formatter.format(amount)}</span>
      </div>
      <div style={{
        ...bigNum(56, CE.paper), position: "absolute", top: 253, left: 36, right: 132,
        textAlign: "center", opacity: Math.min(1, year), letterSpacing: "-0.03em",
        transform: `translateY(${31 * (1 - year)}px)`,
      }}>AL AÑO</div>
    </div>
    <svg viewBox="0 0 986 393" width="100%" height="100%" style={{ position: "absolute", overflow: "visible" }}>
      <defs>
        <linearGradient id="perdida-regla">
          <stop stopColor={CE.loss} stopOpacity="0" />
          <stop offset=".30" stopColor={CE.loss} />
          <stop offset=".73" stopColor={CE.loss} stopOpacity=".75" />
          <stop offset="1" stopColor={CE.loss} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M48 35H724l33 14H948 M45 355H404l62 15H955" fill="none" stroke="url(#perdida-regla)" strokeWidth={3} opacity={count} />
      {divisions.map(({ x: tick, long }) => (
        <path key={tick} d={`M${tick} 348v${long ? 18 : 10}`} stroke={long ? "#ffa493" : "#925148"}
          strokeWidth={long ? 2.2 : 1} opacity={count * (.54 + sweep * .2 + settle * .21)} />
      ))}
    </svg>
  </div>
);
