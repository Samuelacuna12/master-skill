import { CE } from "../CeKit";
import { COLUMNS, SCREEN } from "../direccion";
import { counterLip, lerp } from "../geometria";

const { width: WIDTH, height: HEIGHT } = SCREEN;
const CENTER = WIDTH / 2;
const SLOT_CENTER = COLUMNS.center;
const WELLS = [COLUMNS.left, SLOT_CENTER, COLUMNS.right] as const;
const GRAIN_STREAKS = [42, 106, 178, 220, 348, 413, 564, 679, 734, 812, 995, 1060] as const;
const VITRINA_METAL = "#331E15";
const VITRINA_LUZ = "#FFAA60";

type MostradorProps = {
  shop: number;
  gap: number;
  light: number;
  shift: number;
};

export function Mostrador({ shop, gap, light, shift }: MostradorProps) {
  const { left, y: top } = counterLip(shop);
  const bottom = lerp(2030, 1795, shop);
  const right = WIDTH - left;
  const foot = lerp(-480, 26, shop);
  const radius = lerp(10, 30, shop);
  const chrome = lerp(10, 98, shop);
  const glowX = CENTER + Math.sin(shift) * 285;
  const reflection = lerp(0.34, 0.63, light);
  const unfolding = Math.sin(Math.PI * shop);
  const yaw = unfolding * 29;
  const depth = unfolding * 46;
  const railTravel = unfolding * 45;
  const shape = [
    `M ${left + radius} ${top}`,
    `H ${right - radius} Q ${right} ${top} ${right + radius * (1 - shop)} ${top + radius}`,
    `L ${WIDTH - foot} ${bottom - radius} Q ${WIDTH - foot} ${bottom} ${WIDTH - foot - radius} ${bottom}`,
    `H ${foot + radius} Q ${foot} ${bottom} ${foot} ${bottom - radius}`,
    `L ${left - radius * (1 - shop)} ${top + radius} Q ${left} ${top} ${left + radius} ${top} Z`,
  ].join(" ");
  const wellY = top + 188;
  const wellHeight = 636;
  const holeW = 254 * gap;
  const holeH = 550 * gap;
  const holeLeft = SLOT_CENTER - holeW / 2;
  const holeTop = wellY + 61;
  const guideRun = (Math.sin(shift * 1.7) * 0.5 + 0.5) * Math.max(0, holeH - 96);
  const fissure = `M${SLOT_CENTER} ${wellY - 8}l-13 81 18 58 -17 75 19 57 -14 95 11 61 -17 84 15 68 -7 52`;

  return (
    <svg aria-hidden="true" width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      style={{
        position: "absolute", inset: 0, overflow: "visible", transformOrigin: "50% 37%",
        transform: shop > 0 ? `translateZ(${depth}px) rotateY(${yaw}deg)` : undefined,
      }}>
      <defs>
        <linearGradient id="mostrador-carbon" x1="0" y1="0" x2=".26" y2="1">
          <stop stopColor="#483528" />
          <stop offset=".03" stopColor="#28211B" />
          <stop offset=".48" stopColor="#211A15" />
          <stop offset=".86" stopColor="#120E0C" />
          <stop offset="1" stopColor={CE.bg} />
        </linearGradient>
        <linearGradient id="mostrador-vitrina" x1=".16" y1="0" x2=".73" y2="1">
          <stop stopColor="#2D231D" />
          <stop offset=".39" stopColor="#16100D" />
          <stop offset=".73" stopColor="#0E0B09" />
          <stop offset="1" stopColor="#20140E" />
        </linearGradient>
        <linearGradient id="mostrador-bisel" x1="0" y1=".25" x2="1" y2=".75">
          <stop stopColor="#4E3930" />
          <stop offset=".17" stopColor="#F7D4B1" />
          <stop offset=".41" stopColor="#6A4E37" />
          <stop offset=".67" stopColor="#2D1A11" />
          <stop offset=".86" stopColor="#B07A58" />
          <stop offset="1" stopColor="#362217" />
        </linearGradient>
        <radialGradient id="mostrador-reflejo" cx={glowX} cy={top + 144} r="742"
          gradientUnits="userSpaceOnUse" gradientTransform={`translate(0 ${(top + 144) * 0.43}) scale(1 .57)`}>
          <stop stopColor="#F0B47B" stopOpacity={0.35 * reflection} />
          <stop offset=".48" stopColor={CE.orange} stopOpacity={0.17 * reflection} />
          <stop offset="1" stopColor={CE.orange} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mostrador-chrome" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#553728" />
          <stop offset=".12" stopColor="#2E211B" />
          <stop offset=".68" stopColor="#17100D" />
          <stop offset="1" stopColor="#100B09" />
        </linearGradient>
        <linearGradient id="mostrador-sombra-hueco" x1="0" y1="0" x2=".48" y2="1">
          <stop stopColor="#120D0A" />
          <stop offset=".18" stopColor="#241B16" />
          <stop offset=".7" stopColor="#140F0C" />
          <stop offset="1" stopColor="#332116" />
        </linearGradient>
        <linearGradient id="mostrador-canto-inserto" x1="0" y1="0" x2=".95" y2=".7">
          <stop stopColor="#493123" />
          <stop offset=".2" stopColor="#EA9751" />
          <stop offset=".47" stopColor="#613B23" />
          <stop offset=".79" stopColor="#EA8A45" />
          <stop offset="1" stopColor="#3A251A" />
        </linearGradient>
        <linearGradient id="mostrador-guia-inserto" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#FFB977" stopOpacity=".17" />
          <stop offset=".52" stopColor={CE.orange} stopOpacity=".94" />
          <stop offset="1" stopColor="#F7AF6D" stopOpacity=".14" />
        </linearGradient>
        <pattern id="mostrador-inserto-veta" width="9" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 2h9M1 5h5" fill="none" stroke="#C7A17F" strokeWidth=".54" opacity=".25" />
        </pattern>
        <linearGradient id="mostrador-linea" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor={CE.orange} stopOpacity="0" />
          <stop offset=".36" stopColor={CE.orange} stopOpacity=".49" />
          <stop offset=".51" stopColor="#FFD9AC" stopOpacity=".84" />
          <stop offset=".72" stopColor={CE.orange} stopOpacity=".28" />
          <stop offset="1" stopColor={CE.orange} stopOpacity="0" />
        </linearGradient>
        <pattern id="mostrador-cepillado" width="37" height="9" patternUnits="userSpaceOnUse">
          <path d="M0 .5h19m7 2h10M8 6h26" fill="none" stroke="#FFDDC3" strokeWidth=".6" strokeOpacity=".15" />
          <path d="M4 7.5h12m10 -3h11" fill="none" stroke="#060504" strokeWidth=".9" strokeOpacity=".44" />
        </pattern>
        <clipPath id="mostrador-contorno">
          <path d={shape} />
        </clipPath>
        <clipPath id="mostrador-inserto">
          <rect x={holeLeft} y={holeTop} width={holeW} height={holeH} rx={14} />
        </clipPath>
      </defs>
      <path d={shape} fill="#080605" transform="translate(0 23)" style={{ filter: "drop-shadow(0 22px 28px #000B)" }} />
      <path d={shape} fill={VITRINA_METAL} stroke="#7B472B" strokeWidth={2.5}
        transform={`translate(${12 * shop + unfolding * 23} ${30 * shop + unfolding * 17})`} opacity={shop} />
      <path d={shape} fill="url(#mostrador-carbon)" />
      <g clipPath="url(#mostrador-contorno)">
        <path d={shape} fill="url(#mostrador-cepillado)" opacity={1 - shop * 0.76} />
        <path d={shape} fill="url(#mostrador-reflejo)" opacity={1 - shop} />
        <g opacity={(1 - shop) * 0.36}>
          {GRAIN_STREAKS.map((x) => (
            <path key={x} d={`M${lerp(CENTER, x, 0.55)} ${top}L${CENTER + (x - CENTER) * 1.9} ${bottom}`} stroke="#8F6852" strokeWidth="1" />
          ))}
          <path d={`M-20 ${top + 643}h1120 M-20 ${top + 657}h1120`} stroke="#875E48" opacity=".56" />
          <path d={`M-20 ${top + 746}h1120`} stroke="#090706" strokeWidth="2" />
        </g>
        <rect x={glowX - 630} y={top + 4} width={1260} height={3} fill="url(#mostrador-linea)" opacity={(1 - shop) * reflection} />
        <g opacity={shop}>
          <path d={shape} fill="url(#mostrador-vitrina)" />
          <path d={shape} fill="url(#mostrador-reflejo)" opacity=".75" />
          <rect x={left} y={top} width={right - left} height={chrome} fill="url(#mostrador-chrome)" />
          <path d={`M${left + 17} ${top + chrome}H${right - 17}M${left + 26} ${bottom - 46}H${right - 34}`} stroke="#BD6838" strokeWidth={3} opacity=".72" />
          <path d={`M${left + 29 + railTravel} ${top + chrome - 12 + railTravel * 0.35}h116M${right - 145 - railTravel} ${top + chrome - 12 + railTravel * 0.35}h116`}
            stroke={VITRINA_LUZ} strokeWidth={6} opacity={.55 + light * .35} strokeLinecap="round" />
          <path d={`M${left + 28} ${top + 25}L${left + 28} ${bottom - 63}M${right - 28} ${top + 25}L${right - 28} ${bottom - 63}`}
            stroke="#C17342" strokeWidth={3} opacity=".56" />
          <rect x={glowX - 274} y={top + chrome - 2} width={548} height={3.5} fill="url(#mostrador-linea)" />
          {WELLS.map((x) => (
            <g key={x} opacity={x === SLOT_CENTER ? 1 - gap : 1}>
              <rect x={x - 134} y={wellY} width={268} height={wellHeight} rx={12} fill="#120D0A" fillOpacity=".61" stroke="#895636" strokeOpacity=".62" />
              <path d={`M${x - 122} ${wellY + 39}v-18h22M${x + 122} ${wellY + 39}v-18h-22M${x - 122} ${wellY + wellHeight - 31}v18h22m222-18v18h-22`} fill="none" stroke="#867365" strokeOpacity=".48" strokeWidth={2} />
              <path d={`M${x - 107} ${wellY + wellHeight + 30}h214m-214 20h147`} stroke="#7D6758" strokeOpacity=".27" strokeWidth={3} />
            </g>
          ))}
          <path d={`M${SLOT_CENTER - 117} ${wellY + wellHeight - 67}v47h234v-47`} fill="none" stroke={VITRINA_LUZ}
            strokeWidth={3} strokeLinecap="round" opacity={(1 - gap) ** 3 * light * 0.64} />
          <g opacity={gap}>
            <rect x={holeLeft - 14} y={holeTop - 12} width={holeW + 28} height={holeH + 24} rx={24} fill="url(#mostrador-canto-inserto)" stroke="#F48B45" strokeWidth={2} />
            <rect x={holeLeft} y={holeTop} width={holeW} height={holeH} rx={14} fill="url(#mostrador-sombra-hueco)" stroke="#593C2A" strokeWidth={2} />
            <g clipPath="url(#mostrador-inserto)">
              <rect x={holeLeft} y={holeTop} width={holeW} height={holeH} fill="url(#mostrador-inserto-veta)" />
              <rect x={holeLeft + 12} y={holeTop + 13} width={holeW * .9} height={holeH * .94} rx={11} fill="none" stroke="#BF8963" strokeOpacity=".48" />
              <path d={`M${holeLeft} ${holeTop + holeH * .76}q${holeW / 2} ${holeH * -.045} ${holeW} 0v${holeH * .24}h${-holeW}z`} fill="#452819" opacity=".62" />
              <path d={`M${holeLeft} ${holeTop + holeH * .76}q${holeW / 2} ${holeH * -.045} ${holeW} 0`} fill="none" stroke="#9A6A48" strokeOpacity=".62" strokeWidth={2} />
              {[0.12, 0.88].map((portion) => (
                <g key={portion}>
                  <rect x={holeLeft + holeW * portion - 4} y={holeTop + 20} width={8} height={holeH * .91} rx={3} fill="#070504" stroke="#B7764A" strokeWidth={1} />
                  <rect x={holeLeft + holeW * portion - 1.8} y={holeTop + 26 + guideRun} width={3.6} height={65 * gap} rx={1.5} fill="url(#mostrador-guia-inserto)" opacity={light} />
                </g>
              ))}
              <path d={`M${SLOT_CENTER - 35} ${holeTop + holeH - 31}l35 11 35-11m-56-16l21 7 21-7`} fill="none" stroke={CE.orange} strokeWidth={2} strokeOpacity=".74" />
            </g>
            <path d={fissure} pathLength={1} stroke="#E76126" strokeWidth={36} opacity=".35" fill="none"
              strokeDasharray="1 1" strokeDashoffset={1 - gap} style={{ filter: "blur(12px)" }} />
            <path d={fissure} pathLength={1} stroke="#FF9B49" strokeWidth={8 + light * 8} opacity=".92" fill="none"
              strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - gap} />
            <path d={fissure} pathLength={1} stroke="#FFE3BA" strokeWidth={2.5} opacity=".86" fill="none"
              strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - gap} />
          </g>
          <path d={`M${left + 44} ${bottom - 97}H${right - 44}m${left + 44 - right + 44} 23h208`} stroke="#766457" strokeOpacity=".34" />
        </g>
      </g>
      <path d={shape} fill="none" stroke="url(#mostrador-bisel)" strokeWidth={lerp(2.5, 1.4, shop)} opacity={lerp(0.78, 0.45, shop)} />
      <path d={shape} fill="none" stroke="#F48A45" strokeWidth={3} opacity={shop * (0.41 + light * 0.31)}
        style={{ filter: "drop-shadow(0 0 10px #FF6B2B7F)" }} />
    </svg>
  );
}
