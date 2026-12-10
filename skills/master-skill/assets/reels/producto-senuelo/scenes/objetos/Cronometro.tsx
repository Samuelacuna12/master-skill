import { CE } from "../CeKit";
import { SCREEN } from "../direccion";
import { DIAL_ORIGIN_Y, lerp } from "../geometria";

const CENTER_X = SCREEN.width / 2;
const CENTER_Y = DIAL_ORIGIN_Y;
const TICK_COUNT = 60;
const TICKS = Array.from({ length: TICK_COUNT }, (_, index) => index);
const DEG = 180 / Math.PI;

function dial(x: number, y: number, k: number) {
  const dx = x * k;
  const dy = y * k;
  return [
    `M ${CENTER_X} ${CENTER_Y - y}`,
    `c ${dx} 0 ${x} ${y - dy} ${x} ${y}`,
    `c 0 ${dy} ${dx - x} ${y} ${-x} ${y}`,
    `c ${-dx} 0 ${-x} ${dy - y} ${-x} ${-y}`,
    `c 0 ${-dy} ${x - dx} ${-y} ${x} ${-y} Z`,
  ].join(" ");
}

type CronometroProps = {
  aperture: number;
  opacity: number;
  phase: number;
  travel?: number;
};

export function Cronometro({ aperture, opacity, phase, travel = 0 }: CronometroProps) {
  const radiusX = lerp(282, 430, aperture);
  const radiusY = lerp(462, 430, aperture);
  const curve = lerp(0.82, 0.5522847, aperture);
  const outer = dial(radiusX, radiusY, curve);
  const openingX = radiusX - lerp(143, 103, aperture);
  const openingY = radiusY - lerp(132, 103, aperture);
  const opening = dial(openingX, openingY, curve);
  const ring = `${outer} ${opening}`;
  const metal = dial(radiusX - 21, radiusY - 21, curve);
  const innerLip = dial(openingX + 22, openingY + 22, curve);
  const gasket = dial(openingX - 13, openingY - 13, curve);
  const barrel = dial(openingX - 29 - travel * 18, openingY - 29 - travel * 18, curve);
  const top = CENTER_Y - radiusY;
  const sweep = phase * DEG;
  const glass = aperture * (1 - travel);

  return (
    <svg
      aria-hidden="true"
      width={SCREEN.width}
      height={SCREEN.height}
      viewBox={`0 0 ${SCREEN.width} ${SCREEN.height}`}
      style={{ position: "absolute", inset: 0, opacity, overflow: "visible" }}
    >
      <defs>
        <linearGradient id="cronometro-acero" x1="0.08" y1="0.02" x2="0.8" y2="1">
          <stop stopColor="#FAF2E9" />
          <stop offset=".26" stopColor="#C5B9AB" />
          <stop offset=".56" stopColor="#71675E" />
          <stop offset=".83" stopColor="#28231F" />
          <stop offset="1" stopColor="#090706" />
        </linearGradient>
        <linearGradient id="cronometro-cobre" x1="0.1" y1="0.04" x2="0.84" y2="1">
          <stop stopColor="#FCE6C9" />
          <stop offset=".23" stopColor="#FFB26E" />
          <stop offset=".47" stopColor={CE.orange} />
          <stop offset=".69" stopColor="#AE4B17" />
          <stop offset=".86" stopColor="#6B2D12" />
          <stop offset="1" stopColor="#32170E" />
        </linearGradient>
        <linearGradient id="cronometro-canto" x1="0.22" y1="0.08" x2="0.68" y2="1">
          <stop stopColor="#18100C" />
          <stop offset=".48" stopColor="#23160E" />
          <stop offset=".83" stopColor={CE.orangeDeep} />
          <stop offset="1" stopColor="#E8A15E" />
        </linearGradient>
        <linearGradient id="cronometro-luz">
          <stop stopColor={CE.paper} stopOpacity="0" />
          <stop offset=".49" stopColor={CE.paper} stopOpacity=".34" />
          <stop offset=".61" stopColor="#FFD0A1" stopOpacity=".1" />
          <stop offset="1" stopColor={CE.orange} stopOpacity="0" />
        </linearGradient>
        <radialGradient id="cronometro-cristal" cx=".35" cy=".28" r=".69">
          <stop stopColor="#332019" />
          <stop offset=".48" stopColor="#1D120E" />
          <stop offset=".84" stopColor="#110B09" />
          <stop offset="1" stopColor="#080605" />
        </radialGradient>
        <linearGradient id="cronometro-reflexion" x1=".12" y1="0" x2=".8" y2="1">
          <stop stopColor="#FFD1A3" stopOpacity=".31" />
          <stop offset=".34" stopColor="#FFB179" stopOpacity=".07" />
          <stop offset=".43" stopColor="#B65E29" stopOpacity="0" />
          <stop offset=".61" stopColor="#542E1A" stopOpacity="0" />
          <stop offset="1" stopColor="#FF964A" stopOpacity=".2" />
        </linearGradient>
        <pattern id="cronometro-torno" width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 .5h3" stroke="#2E150B" strokeOpacity=".25" />
          <path d="M0 1.5h3" stroke="#FFF1DF" strokeOpacity=".22" />
        </pattern>
        <clipPath id="cronometro-mascara">
          <path d={ring} clipRule="evenodd" />
        </clipPath>
      </defs>
      <g transform={`translate(0 ${aperture * -22})`} opacity={aperture}>
        <rect x={500} y={top - 12} width={80} height={48} rx={9} fill={CE.cardHi} stroke="#925026" strokeWidth={2} />
        <rect x={476} y={top - 37} width={128} height={38} rx={11} fill="url(#cronometro-acero)" />
        <rect x={476} y={top - 37} width={128} height={38} rx={11} fill="url(#cronometro-cobre)" stroke="#FFD2A0" strokeWidth={1.5} />
        {TICKS.slice(0, 13).map((index) => (
          <path key={index} d={`M${487 + index * 8.8} ${top - 28}v23`} stroke="#4C210D" strokeWidth={2.4} />
        ))}
        <path d={`M${CENTER_X + radiusX - 108} ${top + 90}l44 -34q9 -6 17 3l19 23q6 8 -1 15l-42 36z`} fill="url(#cronometro-cobre)" stroke="#F9B37B" strokeWidth={2} />
      </g>
      <path d={ring} transform={`translate(0 ${21 + 19 * travel})`} fill="#080605" fillRule="evenodd" stroke="#000" strokeWidth={14} style={{ filter: "drop-shadow(0 16px 27px #0009)" }} />
      <g opacity={glass}>
        <path d={opening} fill="url(#cronometro-cristal)" />
        <path d={opening} fill="url(#cronometro-reflexion)" />
        <path d={gasket} fill="none" stroke="#854623" strokeOpacity=".63" strokeWidth={3} />
      </g>
      <path d={ring} fill="url(#cronometro-acero)" fillRule="evenodd" stroke="#F8E7D2" strokeOpacity=".29" strokeWidth={2} />
      <path d={ring} fill="url(#cronometro-cobre)" fillRule="evenodd" opacity={aperture} />
      <path d={`${innerLip} ${opening}`} fill="url(#cronometro-canto)" fillRule="evenodd" opacity={lerp(0.47, 1, aperture)} />
      <path d={`${opening} ${barrel}`} fill="url(#cronometro-canto)" fillRule="evenodd" opacity={aperture * (0.38 + travel * 0.39)} />
      <path d={ring} fill="url(#cronometro-torno)" fillRule="evenodd" opacity=".44" />
      <path d={metal} fill="none" stroke="#FEF2E4" strokeOpacity=".35" strokeWidth={1.4} />
      <path d={innerLip} fill="none" stroke="#2E150C" strokeWidth={2} />
      <path d={opening} fill="none" stroke="#FFBF81" strokeOpacity={lerp(0.38, 0.88, aperture)} strokeWidth={lerp(2, 4, aperture)} />
      <path d={barrel} fill="none" stroke={CE.orange} strokeOpacity={aperture * (0.28 + travel * 0.63)} strokeWidth={1.8 + travel * 2.2} />
      <path d={outer} fill="none" stroke={CE.orange} strokeOpacity={0.48 * aperture} strokeWidth={4} style={{ filter: "drop-shadow(0 0 15px #FF7A1A)" }} />
      <g clipPath="url(#cronometro-mascara)">
        <rect x={CENTER_X - 160 + Math.sin(phase) * 310} y={CENTER_Y - 650} width={320} height={1300}
          fill="url(#cronometro-luz)" transform={`rotate(-29 ${CENTER_X} ${CENTER_Y})`} />
      </g>
      <g opacity={aperture}>
        {TICKS.map((index) => {
          const angle = index * 2 * Math.PI / TICK_COUNT;
          const mark = index % 5 === 0;
          const x = CENTER_X + Math.sin(angle) * (radiusX - 44);
          const y = CENTER_Y - Math.cos(angle) * (radiusY - 44);
          return (
            <rect
              key={index}
              x={x - (mark ? 3 : 1)}
              y={y - 12}
              width={mark ? 6 : 2}
              height={mark ? 25 : 13}
              rx={mark ? 2 : 1}
              transform={`rotate(${angle * DEG} ${x} ${y})`}
              fill={mark ? "#FFF0DC" : "#38190E"}
              opacity={mark ? 0.94 : 0.72}
            />
          );
        })}
        <path d={`M${CENTER_X - 11} ${top + 53}h22l-11 22z`} transform={`rotate(${sweep} ${CENTER_X} ${CENTER_Y})`} fill="#FFF2DF" />
      </g>
    </svg>
  );
}
