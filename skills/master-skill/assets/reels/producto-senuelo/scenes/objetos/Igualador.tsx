import { CE } from "../CeKit";
import { SCREEN, type Camera, type Pose } from "../direccion";
import { clampUnit, lerp, projectCardPoint } from "../geometria";
import { FACE_LABELS } from "./Tarjeta";

type Props = { camera: Camera; cards: Pose["cards"]; amount: number };

const BASELINE_GAP = 13;
const PRICE_SPAN = 199;

export function Igualador({ camera, cards, amount }: Props) {
  if (amount <= 0) return null;
  const x = FACE_LABELS.price.x + PRICE_SPAN / 2;
  const y = FACE_LABELS.price.y + FACE_LABELS.price.height + BASELINE_GAP;
  const decoy = projectCardPoint(camera, cards.decoy, x, y);
  const bundle = projectCardPoint(camera, cards.bundle, x, y);
  const middle = (decoy.x + bundle.x) / 2;
  const middleY = (decoy.y + bundle.y) / 2;
  const width = Math.max(0, (bundle.x - decoy.x) * amount * 0.5);
  const glowing = clampUnit((amount - 0.24) / 0.76);
  const line = `M${middle - width} ${lerp(middleY, decoy.y, amount)}L${middle + width} ${lerp(middleY, bundle.y, amount)}`;
  return (
    <svg width={SCREEN.width} height={SCREEN.height} aria-hidden="true"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", opacity: amount }}>
      <path d={line} fill="none" stroke={CE.orange} opacity=".29" strokeWidth={15} style={{ filter: "blur(8px)" }} />
      <path d={line} fill="none" stroke={CE.orangeDeep} strokeWidth={5} />
      <path d={line} fill="none" stroke="#FFDCAC" strokeWidth={1.7} />
      {[decoy, bundle].map((point, i) => (
        <g key={i} opacity={glowing} transform={`translate(${point.x} ${point.y})`}>
          <path d="M-42 0h84M0-13v26M-15 8h30" fill="none" stroke={CE.orange} strokeWidth={2} opacity=".78" />
          <circle r={8} fill="#412816" stroke={CE.orange} strokeWidth={2.6} />
          <circle r={2.6} fill="#FFD59F" />
        </g>
      ))}
    </svg>
  );
}
