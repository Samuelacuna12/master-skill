import React from "react";
import { CE } from "../CeKit";
import { CART_HEIGHT, CART_WIDTH, CheckoutCart } from "./CheckoutCart";

const LIGHT = "#FFE4C4";
const CARPET_WIDTH = 1340;
const CARPET_HEIGHT = 1050;
const RUNWAY_CENTER = CARPET_WIDTH / 2;
const OUTER_RAILS = [-390, 390] as const;
const INNER_RAILS = [-195, 0, 195] as const;
const TIES = Array.from({ length: 18 }, (_, index) => index);
const BREAKS = [.12, .22, .34, .49, .65, .82, .99] as const;

const railX = (offset: number, depth: number): number => RUNWAY_CENTER + offset * (.3 + depth * 2.65);

function railSection(offset: number, width: number): string {
  return `M ${railX(offset - width, 0)} 0 H ${railX(offset + width, 0)} L ${railX(offset + width, 1)} ${CARPET_HEIGHT}
    H ${railX(offset - width, 1)} Z`;
}

type PistaProps = {
  id: string;
  progress: number;
  light: number;
  style?: React.CSSProperties;
};

export function PistaCompra({ id, progress, light, style }: PistaProps) {
  const metal = `${id}-metal`;
  const reflection = `${id}-reflection`;
  const edge = `${id}-edge`;
  const rims = `${id}-rims`;
  const grooves = `${id}-grooves`;
  return (
    <svg viewBox={`0 0 ${CARPET_WIDTH} ${CARPET_HEIGHT}`} width={CARPET_WIDTH} height={CARPET_HEIGHT}
      style={{ position: "absolute", left: -130, top: 930, overflow: "visible", ...style }}>
      <defs>
        <linearGradient id={metal} x2="0" y2="1">
          <stop stopColor="#241812" /><stop offset=".37" stopColor="#16110E" />
          <stop offset="1" stopColor="#0C0A09" />
        </linearGradient>
        <radialGradient id={reflection} cx=".5" cy=".12" r=".63" gradientTransform="scale(1 1.18)">
          <stop stopColor={CE.orange} stopOpacity={0.09 + light * 0.48} />
          <stop offset=".41" stopColor={CE.orange} stopOpacity={0.04 + light * 0.17} />
          <stop offset="1" stopColor={CE.orange} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={edge} x2="0" y2="1">
          <stop stopColor={LIGHT} stopOpacity={0.19 + light * 0.61} />
          <stop offset=".67" stopColor={CE.orange} stopOpacity={0.12 + light * 0.43} />
          <stop offset="1" stopColor={CE.orange} stopOpacity=".08" />
        </linearGradient>
        <linearGradient id={rims} x2=".88" y2=".96">
          <stop stopColor="#6F5949" /><stop offset=".21" stopColor="#D4B99E" />
          <stop offset=".31" stopColor="#3B2A23" /><stop offset=".52" stopColor="#5D4C43" />
          <stop offset=".62" stopColor="#AD8665" /><stop offset=".74" stopColor="#341F17" />
          <stop offset="1" stopColor="#1A100C" />
        </linearGradient>
        <linearGradient id={grooves} x2="0" y2="1">
          <stop stopColor="#17120F" /><stop offset=".51" stopColor="#32241D" />
          <stop offset="1" stopColor={CE.bg} />
        </linearGradient>
      </defs>
      <path d="M 552,0 H 788 L 1839,1050 H -499Z" fill={`url(#${metal})`} />
      <path d="M 552,0 H 788 L 1839,1050 H -499Z" fill={`url(#${reflection})`} />
      {TIES.map((tie) => {
        const p = (tie / TIES.length + progress) % 1;
        const depth = p ** 2.2;
        const y = depth * CARPET_HEIGHT;
        const edgeX = railX(385, depth);
        const shadowWidth = 2 + depth * 16;
        return (
          <g key={tie} opacity={Math.sin(p * Math.PI) * (.49 + light * .47)}>
            <path d={`M ${CARPET_WIDTH - edgeX} ${y + shadowWidth} H ${edgeX}`} stroke="#090605" strokeWidth={shadowWidth} />
            <path d={`M ${CARPET_WIDTH - edgeX} ${y} H ${edgeX}`} stroke="#B49A85" strokeWidth={1.4 + depth * 6} />
            <path d={`M ${CARPET_WIDTH - edgeX} ${y + 4 + depth * 6} H ${edgeX}`} stroke="#623822" strokeWidth={1 + depth * 6} />
          </g>
        );
      })}
      {INNER_RAILS.map((lane) => (
        <g key={lane}>
          <path d={railSection(lane, lane === 0 ? 8 : 12)} fill={`url(#${grooves})`} />
          <path d={`M ${railX(lane + 7, 0)} 0 L ${railX(lane + 7, 1)} ${CARPET_HEIGHT}`}
            stroke={`url(#${edge})`} strokeWidth={lane === 0 ? 2 : 4} />
        </g>
      ))}
      {OUTER_RAILS.map((lane) => (
        <g key={lane}>
          <path d={railSection(lane, 29)} fill="#0B0807" transform="translate(0 15)" />
          <path d={railSection(lane, 24)} fill={`url(#${rims})`} />
          <path d={railSection(lane, 10)} fill={`url(#${grooves})`} />
          <path d={`M ${railX(lane * .96, 0)} 0 L ${railX(lane * .96, 1)} ${CARPET_HEIGHT}`}
            stroke={`url(#${edge})`} strokeWidth="5" />
          {BREAKS.map((depth) => (
            <g key={depth}>
              <path d={`M ${railX(lane - 23, depth)} ${CARPET_HEIGHT * depth} H ${railX(lane + 23, depth)}`}
                stroke="#241610" strokeWidth={1 + depth * 5} />
              <ellipse cx={railX(lane, depth)} cy={CARPET_HEIGHT * depth} rx={3 + depth * 5} ry={1.5 + depth * 3}
                fill={LIGHT} stroke="#553D30" strokeWidth="1.4" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

type ReflejosProps = {
  energy: number;
  progress: number;
  centerX: number;
  centerY: number;
};

const EMBERS = Array.from({ length: 18 }, (_, index) => ({
  angle: index * Math.PI * 2 / 18 + (index % 3) * .08,
  length: 74 + (index % 5) * 22,
  reach: 180 + (index % 7) * 44,
}));

export function Reflejos({ energy, progress, centerX, centerY }: ReflejosProps) {
  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      {EMBERS.map(({ angle, length, reach }) => {
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);
        const radius = 67 + reach * progress;
        const tail = length * energy * (1 - progress * .66);
        return <line key={angle} x1={centerX + dx * radius} y1={centerY + dy * radius}
          x2={centerX + dx * (radius + tail)} y2={centerY + dy * (radius + tail)}
          stroke={LIGHT} strokeOpacity={energy * (1 - progress) ** 2}
          strokeWidth={2.4 + length / 46} strokeLinecap="round" />;
      })}
    </svg>
  );
}

export type CarPose = Readonly<{
  x: number;
  y: number;
  size: number;
  angle: number;
  turn: number;
  wheel: number;
}>;

export function Estampida({ cars }: { cars: readonly CarPose[] }) {
  return (
    <>
      {cars.map(({ x, y, size, angle, turn, wheel }, index) => (
        <CheckoutCart key={index} id={`estampida-${index}`} travel={wheel} tilt={angle} style={{
          position: "absolute", left: x - CART_WIDTH * size / 2, top: y - CART_HEIGHT * size,
          width: CART_WIDTH * size, height: CART_HEIGHT * size,
          transform: `perspective(860px) rotateY(${turn}deg)`,
          filter: `drop-shadow(0 ${size * 26}px ${size * 22}px rgba(9,6,5,.7))`,
        }} />
      ))}
    </>
  );
}
