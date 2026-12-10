import type { CardPose } from "../direccion";
import { Caja } from "./Paquete";

const CAJAS = [
  { side: -1, spread: 475, roll: -86, arc: 292, landing: 302, finish: "natural" },
  { side: 1, spread: 421, roll: 111, arc: 428, landing: 214, finish: "sellado" },
] as const;

const BOX_WIDTH = 172;
const BOX_HEIGHT = 166;

type Props = { card: CardPose; flight: number; opacity: number };

export function cajasEnVuelo(card: CardPose, flight: number) {
  const rise = Math.sin(Math.PI * flight);
  return CAJAS.map(({ side, spread, roll, arc, landing, finish }) => ({
    finish,
    x: card.x + side * (25 + spread * flight),
    y: card.y + 34 - rise * arc + flight * flight * landing,
    depth: card.z + 54 + flight * 183,
    angle: side * 7 + flight * roll,
    scale: 0.81 + flight * 0.41,
    light: 0.62 + 0.28 * rise,
  }));
}

export function CajasExpulsadas({ card, flight, opacity }: Props) {
  if (opacity <= 0) return null;

  return cajasEnVuelo(card, flight).map(({ finish, x, y, depth, angle, scale, light }) => (
    <svg key={finish} aria-hidden="true" width={BOX_WIDTH} height={BOX_HEIGHT}
      viewBox={`0 0 ${BOX_WIDTH} ${BOX_HEIGHT}`} style={{
        position: "absolute", left: x - BOX_WIDTH / 2, top: y - BOX_HEIGHT / 2,
        overflow: "visible", opacity,
        filter: "drop-shadow(0 12px 10px #1C0D08CA) drop-shadow(0 0 6px #FFAE6D68)",
        transform: `translateZ(${depth}px) rotate(${angle}deg) scale(${scale})`,
      }}>
      <Caja id={`tienda-caja-expulsada-${finish}`} finish={finish} light={light} />
    </svg>
  ));
}
