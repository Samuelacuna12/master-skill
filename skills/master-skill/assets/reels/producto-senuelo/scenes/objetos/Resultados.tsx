import { bigNum, CE } from "../CeKit";
import { COLUMNS } from "../direccion";
import { RESULTADOS } from "../experimento";

const BASELINE_Y = 1233;
const UNIT = {
  before: [{ x: 253, value: RESULTADOS.before.digital }, { x: 748, value: RESULTADOS.before.bundle }],
  after: [
    { x: COLUMNS.left, value: RESULTADOS.after.digital },
    { x: COLUMNS.center, value: RESULTADOS.after.decoy },
    { x: COLUMNS.right, value: RESULTADOS.after.bundle },
  ],
} as const;

export function Resultados({ stage, opacity, lift }: {
  stage: keyof typeof UNIT;
  opacity: number;
  lift: number;
}) {
  if (opacity <= 0) return null;
  return UNIT[stage].map(({ x, value }, index, all) => {
    const emphasized = stage === "after" && index === all.length - 1;
    return (
      <div key={x} style={{
        position: "absolute", zIndex: 2, width: 188, top: BASELINE_Y, left: x - 94,
        textAlign: "center", opacity,
        transform: `translateY(${lift + index * (1 - opacity) * 8}px)`,
        pointerEvents: "none",
      }}>
        <div style={{
          ...bigNum(emphasized ? 114 : stage === "before" ? 111 : 99, emphasized ? CE.orange : undefined),
          display: "inline-block", padding: "0 0.09em",
          filter: "drop-shadow(0 4px 9px #0C0A09)",
        }}>{value}</div>
        <div aria-hidden="true" style={{
          height: 2, width: opacity * 122, margin: "7px auto 0",
          background: emphasized ? CE.orange : "#FFE7CF75",
        }} />
      </div>
    );
  });
}
