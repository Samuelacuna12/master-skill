import { CE } from "../CeKit";
import { SCREEN, type Formation, type Pose } from "../direccion";
import { centroRecuento, RECUENTO, RESULTADOS } from "../experimento";
import { lerp } from "../geometria";

type CountStage = keyof typeof RECUENTO;

const DEPTH = 46;
const LIP = 18;
const LOWER_GLOW = "#FC7C26";
const TRACE_LIGHT = "#FFDAB1";
const START_X = SCREEN.width / 2;
const START_Y = 1408;

const WEIGHTS: Partial<Record<Formation, Record<CountStage, number>>> = {
  two: { before: 0.19, after: 0 },
  crowd: { before: 0.7, after: 0 },
  gather: { before: 0.9, after: 0 },
  before: { before: 1, after: 0 },
  surge: { before: 0, after: 0.54 },
  after: { before: 0, after: 1 },
};

function Canal({ stage, x, count, opacity, phase, hit }: {
  stage: CountStage;
  x: number;
  count: number;
  opacity: number;
  phase: number;
  hit: number;
}) {
  const { columns, step, baseline } = RECUENTO[stage];
  const span = (columns - 1) * step;
  const half = span / 2 + LIP;
  const foot = baseline + 33;
  const empty = count === 0;
  const rowCount = Math.ceil(count / columns);
  const head = baseline - Math.max(0, rowCount - 1) * step - 15;
  const glow = count / 100;
  const shift = (1 - opacity) * 30;
  const lower = `M${x - half} ${head}v${foot - head}h${half * 2}v${head - foot}`;
  const track = `M${START_X} ${START_Y}C${START_X} ${foot + 102},${x} ${foot + 106},${x} ${foot + 7}`;
  return (
    <g opacity={opacity} transform={`translate(0 ${shift})`}>
      {!empty && <path d={track} fill="none" stroke={LOWER_GLOW} strokeWidth={3} strokeOpacity={0.12 + glow * 0.44}
        strokeDasharray="9 15" strokeDashoffset={Math.sin(phase * 35) * 58} />}
      <path d={lower} stroke={empty ? TRACE_LIGHT : LOWER_GLOW} strokeWidth={empty ? 2 : 3} fill="none"
        strokeOpacity={empty ? 0.42 : 0.2 + glow * 0.59 + hit * 0.13} />
      <path d={`M${x - half} ${foot + 6}h${half * 2}`} stroke="#080604" strokeWidth={7} opacity={0.76} />
      <path d={`M${x - half * 0.78} ${foot}h${half * 1.56}`} stroke={empty ? "#B39B87" : CE.orange} strokeWidth={5}
        opacity={empty ? 0.38 : 0.45 + glow * 0.55} />
      {rowCount > 0 && Array.from({ length: rowCount }, (_, row) => row).map((row) => (
        <path key={row} d={`M${x - half} ${baseline - row * step}h12m${span + LIP * 2 - 24} 0h12`}
          stroke={TRACE_LIGHT} strokeWidth={1.4} opacity={0.29 + glow * 0.32} />
      ))}
      {empty && <path d={`M${x - 24} ${baseline}h48`} stroke="#CAB19A" strokeDasharray="6 7" strokeWidth={2} opacity={0.54} />}
    </g>
  );
}

export function Canales({ from, to, amount, phase, hit, cards }: {
  from: Formation;
  to: Formation;
  amount: number;
  phase: number;
  hit: number;
  cards: Pose["cards"];
}) {
  const before = lerp(WEIGHTS[from]?.before ?? 0, WEIGHTS[to]?.before ?? 0, amount);
  const after = lerp(WEIGHTS[from]?.after ?? 0, WEIGHTS[to]?.after ?? 0, amount);
  if (Math.max(before, after) <= 0) return null;

  const start = [
    { id: "digital", count: RESULTADOS.before.digital },
    { id: "bundle", count: RESULTADOS.before.bundle },
  ] as const;
  const end = [
    { id: "digital", count: RESULTADOS.after.digital },
    { id: "decoy", count: RESULTADOS.after.decoy },
    { id: "bundle", count: RESULTADOS.after.bundle },
  ] as const;

  return (
    <svg aria-hidden="true" width={SCREEN.width} height={SCREEN.height}
      style={{ position: "absolute", inset: 0, overflow: "visible", transform: `translateZ(${DEPTH}px)` }}>
      {before > 0 && start.map(({ id, count }) =>
        <Canal key={`inicio-${id}`} stage="before" x={centroRecuento(cards[id].x)} count={count} opacity={before} phase={phase} hit={hit} />)}
      {after > 0 && end.map(({ id, count }) =>
        <Canal key={`final-${id}`} stage="after" x={centroRecuento(cards[id].x)} count={count} opacity={after} phase={phase} hit={hit} />)}
    </svg>
  );
}
