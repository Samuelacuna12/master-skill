import { interpolateColors } from "remotion";
import type { MaterialEstudio } from "../estudio";

type SuperficieProps = MaterialEstudio & {
  x: number;
  y: number;
  ambiente: number;
  perdida: number;
  desenfoque: number;
};

const LAMINA = "M-350 330Q-368 245-282 229L1077-39Q1161-54 1178 40L1516 1741Q1536 1838 1446 1860L77 2148Q-15 2164-35 2072Z";
const COSTURA = "M-265 272 1093 5Q1136-3 1150 54l336 1699q10 52-48 66L65 2104";
const ESPEJO = "M-270 399 1106 132 1340 1328-53 1594Z";
const ANILLOS = [565, 590, 602, 626, 657, 674, 687, 703, 741, 769, 775, 806] as const;

export function Superficie({ papel, cobre, giro, bisel, x, y, ambiente, perdida, desenfoque }: SuperficieProps) {
  const altura = 810 + y * .43;
  const naranja = interpolateColors(cobre, [0, 1], ["#512519", "#D97039"]);
  const tostado = interpolateColors(cobre, [0, 1], ["#26120E", "#A94922"]);
  const sombra = interpolateColors(cobre, [0, 1], ["#0B0908", "#422215"]);
  const brillo = interpolateColors(cobre, [0, 1], ["#A05532", "#FFD2A1"]);
  const laca = interpolateColors(papel, [0, 1], ["#9F694B", "#FCEDE1"]);

  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" aria-hidden="true"
      style={{ position: "absolute", inset: 0, display: "block", overflow: "hidden" }}>
      <defs>
        <linearGradient id="estudio-fondo" x1="0%" y1="78%" x2="100%" y2="5%">
          <stop stopColor={naranja} />
          <stop offset=".48" stopColor={tostado} />
          <stop offset="1" stopColor={sombra} />
        </linearGradient>
        <linearGradient id="estudio-lamina" x1="7%" y1="90%" x2="77%" y2="0%">
          <stop stopColor="#644330" />
          <stop offset=".23" stopColor="#BA9275" />
          <stop offset=".46" stopColor="#DDC4AB" />
          <stop offset=".79" stopColor={laca} />
          <stop offset=".94" stopColor="#B29378" />
          <stop offset="1" stopColor="#4C3125" />
        </linearGradient>
        <linearGradient id="estudio-metal" x1="0%" y1="10%" x2="78%" y2="100%">
          <stop stopColor={brillo} stopOpacity=".13" />
          <stop offset=".18" stopColor={brillo} />
          <stop offset=".41" stopColor="#351911" />
          <stop offset=".6" stopColor={naranja} />
          <stop offset=".83" stopColor="#31180F" />
          <stop offset="1" stopColor={brillo} stopOpacity=".48" />
        </linearGradient>
        <linearGradient id="estudio-vidrio" x1="2%" y1="0%" x2="85%" y2="100%">
          <stop stopColor="#FFF2D8" stopOpacity=".56" />
          <stop offset=".26" stopColor="#FFE0BC" stopOpacity=".18" />
          <stop offset=".32" stopColor="#FFF1DA" stopOpacity=".025" />
          <stop offset=".67" stopColor="#3B1B10" stopOpacity=".1" />
          <stop offset=".74" stopColor="#251712" stopOpacity=".28" />
          <stop offset="1" stopColor="#1C0E09" stopOpacity=".06" />
        </linearGradient>
        <radialGradient id="estudio-contraluz" gradientUnits="userSpaceOnUse" cx={510 + x} cy={altura + 220} r="1070">
          <stop stopColor={brillo} stopOpacity={ambiente * .43} />
          <stop offset=".48" stopColor={naranja} stopOpacity={ambiente * .22} />
          <stop offset="1" stopColor={sombra} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="estudio-sombra" cx="49%" cy="53%" r="75%">
          <stop offset=".34" stopColor="#150B07" stopOpacity="0" />
          <stop offset=".78" stopColor="#1B0D08" stopOpacity=".18" />
          <stop offset="1" stopColor="#100A08" stopOpacity=".6" />
        </radialGradient>
        <pattern id="estudio-trama" width="9" height="11" patternUnits="userSpaceOnUse">
          <path d="M0 0h9M0 5h3m2 4h3" stroke="#FFF0D8" strokeOpacity=".047" strokeWidth="1" />
          <path d="M0 2h4m1 5h4" stroke="#160C08" strokeOpacity=".085" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1080" height="1920" fill="url(#estudio-fondo)" />
      <g transform={`translate(${x * .66} ${y * .57}) rotate(${giro} 531 981)`}
        style={{ filter: desenfoque > 0 ? `blur(${desenfoque * .39}px)` : undefined }}>
        <g opacity={papel}>
          <path d={LAMINA} fill="#28150D" stroke="#2A160E" strokeWidth="30" transform="translate(28 45)" />
          <path d={LAMINA} fill="url(#estudio-lamina)" stroke="#F4D8B7" strokeWidth="4" />
          <path d={LAMINA} fill="url(#estudio-trama)" />
          <path d={ESPEJO} fill="url(#estudio-vidrio)" />
          <path d={COSTURA} fill="none" stroke="#422B23" strokeOpacity=".52" strokeWidth="12" />
          <path d={COSTURA} fill="none" stroke="#FFF2D9" strokeOpacity=".72" strokeWidth="2" />
        </g>
        <g fill="none" opacity={bisel * (1 - papel * .72)}
          transform={`translate(${805 + x * .51} ${1312 + y * 1.08}) rotate(${giro * .6}) scale(1.37 .98)`}>
          <circle r="694" stroke="#140A07" strokeWidth="101" opacity=".31" />
          {ANILLOS.map((r, i) => <circle key={r} r={r} stroke="url(#estudio-metal)"
            strokeOpacity={i % 3 === 0 ? .66 : .26} strokeWidth={i % 3 === 0 ? 3.1 : 1.3} />)}
          <path d="M-511 539A742 742 0 0 1-659-333M-442 544A701 701 0 0 0 625 302" stroke="url(#estudio-metal)" strokeWidth="3.5" />
          <circle r="722" stroke="url(#estudio-metal)" strokeWidth="38" opacity=".22" />
        </g>
      </g>
      <rect width="1080" height="1920" fill="url(#estudio-contraluz)" />
      <rect width="1080" height="1920" fill="url(#estudio-sombra)" />
      <rect width="1080" height="1920" fill="url(#estudio-trama)" opacity=".55" />
      <rect width="1080" height="1920" fill="#6C1610" opacity={perdida * .16} />
    </svg>
  );
}
