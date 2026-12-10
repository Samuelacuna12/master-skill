import { CE } from "../CeKit";
import { ALTO_TELEFONO, ANCHO_TELEFONO } from "./Telefono";

const DESCARGAS = [
  { x: 179, y: 221, radio: 42, ancho: 1.7 },
  { x: 179, y: 221, radio: 69, ancho: 1.3 },
  { x: 179, y: 221, radio: 92, ancho: 1 },
] as const;

export function VidrioRecepcion({ carga, recorrido }: { carga: number; recorrido: number }) {
  return (
    <div aria-hidden="true" style={{
      position: "absolute", inset: 11, overflow: "hidden", borderRadius: 34,
      boxShadow: `inset 0 0 ${22 + 23 * carga}px rgba(255,122,26,${.13 + .56 * carga})`,
      opacity: carga,
    }}>
      <div style={{
        position: "absolute", inset: -60,
        background: "linear-gradient(155deg,transparent 39%,#FF801831 45%,#FFE0B6AC 51%,#FF8D454E 61%,transparent 70%)",
        transform: `translateY(${(recorrido - .3) * ALTO_TELEFONO}px) rotate(-14deg)`,
        mixBlendMode: "multiply",
      }} />
      <svg viewBox={`0 0 ${ANCHO_TELEFONO} ${ALTO_TELEFONO}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        {DESCARGAS.map(({ x, y, radio, ancho }, i) => (
          <ellipse key={radio} cx={x} cy={y} rx={radio * (1 + .86 * recorrido)}
            ry={radio * (.62 + .59 * recorrido)} fill="none" stroke={i === 0 ? "#FFF4E4" : CE.orange}
            strokeWidth={ancho} opacity={(1 - recorrido) * (1 - i * .14)}
            transform={`rotate(-15 ${x} ${y})`} />
        ))}
      </svg>
    </div>
  );
}
