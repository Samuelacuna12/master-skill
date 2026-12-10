import { CARD_IDS, SCREEN, type CounterPose, type Pose } from "../direccion";

export function Sombras({ cards, counter, phase }: {
  cards: Pose["cards"];
  counter: CounterPose;
  phase: number;
}) {
  const lateral = Math.sin(phase * 11);
  const onShop = counter.shop;
  return (
    <svg aria-hidden="true" width={SCREEN.width} height={SCREEN.height}
      style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs>
        <radialGradient id="sombra-contacto">
          <stop stopColor="#050403" stopOpacity="0.62" />
          <stop offset="0.44" stopColor="#050403" stopOpacity="0.37" />
          <stop offset="1" stopColor="#050403" stopOpacity="0" />
        </radialGradient>
      </defs>
      {CARD_IDS.map((key) => {
        const pose = cards[key];
        const distance = Math.max(0, pose.z * 0.14);
        const x = pose.x - lateral * (14 + distance * 0.65);
        const y = Math.max(1030, pose.y + (170 + 34 * onShop) * pose.scale + distance * 0.56);
        const weight = pose.opacity * (0.7 + onShop * 0.25);
        const width = pose.scale * 118 + distance * 0.95;
        return (
          <ellipse key={key} cx={x} cy={y} rx={width} ry={29 + distance * 0.64 + 18 * onShop}
            fill="url(#sombra-contacto)" opacity={weight}
            transform={`rotate(${pose.rz * 0.22} ${x} ${y})`} />
        );
      })}
    </svg>
  );
}
