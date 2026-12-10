import { CE } from "../CeKit";
import { COLUMNS, SCREEN, type FixturePose } from "../direccion";
import { clampUnit, lerp } from "../geometria";

const PRICE_TAG_Y = 698;
const LABEL_LENGTH = 174;
const LABEL_HEIGHT = 58;
const LABEL_PATH = "M0 13Q0 0 13 0H138L174 29 138 58H13Q0 58 0 45Z";
const TRACK_Y = 1390;
const IMPACT_X = (COLUMNS.center + COLUMNS.right) / 2;
const TAG_PATHS = [
  { side: -1, x: COLUMNS.center - 108, drop: 132 },
  { side: 1, x: COLUMNS.right + 79, drop: 222 },
] as const;

function Etiqueta({ x: startX, drop, side, arrival, release }: (typeof TAG_PATHS)[number] & { arrival: number; release: number }) {
  const highlighted = side === -1;
  const rebound = 19 * Math.sin(clampUnit(release * 2.8) * Math.PI);
  const x = lerp(startX, IMPACT_X + side * LABEL_LENGTH / 2, arrival) + side * (rebound + release * 38);
  const top = PRICE_TAG_Y + drop * (1 - arrival) - Math.sin(arrival * Math.PI) * 24;
  const angle = side * ((1 - arrival) * 28 - rebound * 0.23);
  return (
    <g transform={`translate(${x - LABEL_LENGTH / 2} ${top}) rotate(${angle} ${LABEL_LENGTH / 2} ${LABEL_HEIGHT / 2})`}>
      <g transform={highlighted ? undefined : `translate(${LABEL_LENGTH} 0) scale(-1 1)`}>
        <path d={LABEL_PATH} fill="#302018" transform="translate(1 7)" opacity=".8" />
        <path d={LABEL_PATH} fill="url(#guias-papel)" stroke={highlighted ? CE.orangeDeep : "#A08870"} strokeWidth={2.6} />
        <path d="M18 14h81m-81 12h67m-67 12h43" fill="none" stroke="#674D39" strokeWidth={2.1} opacity=".58" />
        <path d="M11 47h108" fill="none" stroke="#CBAF94" strokeWidth={1.5} />
        <circle cx="136" cy="29" r="7.5" fill="#BF9A79" stroke="#8B6149" strokeWidth={1.7} />
        <circle cx="136" cy="29" r="3.2" fill="#40291D" />
        <path d="M135 27c4-19 20-23 26-13 4 6-3 12-10 11" fill="none" stroke={highlighted ? CE.orangeDeep : "#69503E"} strokeWidth={2.4} />
      </g>
    </g>
  );
}

export function Guias({ tags, tagExit, rails, phase }: FixturePose & { phase: number }) {
  if (Math.max(tags, rails) <= 0) return null;
  const current = Math.sin(phase * 39) * 0.5 + 0.5;
  const impact = Math.pow(clampUnit((tags - .83) / .17), 2) * (1 - clampUnit(tagExit * 6));
  const pulse = 0.78 + current * 0.22;
  const tagsOpacity = clampUnit(tags * 2.5) * (1 - clampUnit((tagExit - 0.34) / 0.66));
  const guideOpacity = clampUnit((tags - 0.62) / 0.38);
  const alignedY = PRICE_TAG_Y + LABEL_HEIGHT + 15;
  return (
    <svg aria-hidden="true" width={SCREEN.width} height={SCREEN.height} style={{
      position: "absolute", inset: 0, overflow: "visible", transform: "translateZ(72px)",
    }}>
      <defs>
        <linearGradient id="guias-papel" x1="0" y1="0" x2=".23" y2="1">
          <stop stopColor="#FFF9ED" />
          <stop offset="1" stopColor="#E5D2B9" />
        </linearGradient>
        <linearGradient id="guias-metal">
          <stop stopColor="#8A4927" stopOpacity=".4" />
          <stop offset=".22" stopColor="#E47D3E" />
          <stop offset=".51" stopColor="#F4B882" />
          <stop offset=".82" stopColor="#E78946" />
          <stop offset="1" stopColor="#9B5C35" stopOpacity=".54" />
        </linearGradient>
      </defs>
      <g opacity={rails}>
        <path d={`M${COLUMNS.left} ${TRACK_Y}H${COLUMNS.right}`} stroke="#100A07" strokeWidth={7} opacity=".48" fill="none" />
        <path d={`M${COLUMNS.left} ${TRACK_Y}H${COLUMNS.right}`} stroke="url(#guias-metal)" strokeWidth={3} fill="none" />
        {[COLUMNS.left, COLUMNS.center, COLUMNS.right].map((x) => (
          <g key={x}>
            <circle cx={x} cy={TRACK_Y} r={12} fill="#371D10" stroke={CE.orange} strokeWidth={2} />
            <circle cx={x} cy={TRACK_Y} r={4.2} fill={CE.paper} />
            <path d={`M${x - 14} ${TRACK_Y + 28}h28`} stroke={CE.orangeDeep} strokeWidth={2} opacity={0.72} />
          </g>
        ))}
        <path d={`M${lerp(COLUMNS.left, COLUMNS.right - 54, current)} ${TRACK_Y}h54`} stroke="#FFE9D1" strokeWidth={3} strokeLinecap="round" opacity=".72" />
      </g>
      <g opacity={tagsOpacity} transform={`translate(0 ${-95 * tagExit * tagExit})`}>
        <g opacity={guideOpacity}>
          <path d={`M${IMPACT_X - LABEL_LENGTH - 18} ${alignedY}H${IMPACT_X + LABEL_LENGTH + 18}`}
            fill="none" stroke={CE.orange} strokeWidth={2.6} strokeDasharray="12 7" strokeDashoffset={current * 19} />
          <path d={`M${IMPACT_X - LABEL_LENGTH / 2} ${alignedY - 8}v16m${LABEL_LENGTH} -16v16`}
            fill="none" stroke="#FFF2D8" strokeWidth={2.4} />
        </g>
        {TAG_PATHS.map((tag) => <Etiqueta key={tag.side} {...tag} arrival={tags} release={tagExit} />)}
        <g transform={`translate(${IMPACT_X} ${PRICE_TAG_Y + LABEL_HEIGHT / 2})`} opacity={impact * pulse}>
          <ellipse rx={26 + impact * 32} ry={15 + impact * 17} fill="#FF7C38" opacity=".57" style={{ filter: "blur(9px)" }} />
          <path d="M0-32L4-5 29 0 4 4 0 34-4 4-29 0-4-5Z" fill="#FFF2D6" />
          <path d="M-14-18l-13-14m43 12 14-12m-12 59 11 14m-49-13-13 13"
            fill="none" stroke="#FFA057" strokeWidth={3.1} strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
