import { CE } from "../CeKit";

type FilaMensajesProps = Readonly<{
  caidas: readonly number[];
  brillo: number;
  impacto: number;
  revelado: number;
  propagacion: number;
  superviviente: number;
}>;

const TABLERO = {
  ancho: 920,
  alto: 446,
  giroCaida: Math.PI * .51,
  recorrido: "M759 122 171 177C67 185 56 318 150 325L825 344",
  apoyo: "M817 96 154 146C25 155 27 346 122 356L865 378 897 354 878 315 150 300C89 296 95 211 161 209L817 154Z",
  salida: { x: 812, y: 343 },
};

const PUESTOS = [
  ...Array.from({ length: 8 }, (_, i) => ({
    x: 754 - i * 80, y: 121 + i * 7.7, escala: .72 + i * .02,
  })),
  { x: 132, y: 195, escala: .89 },
  { x: 102, y: 241, escala: .93 },
  { x: 112, y: 283, escala: .97 },
  ...Array.from({ length: 9 }, (_, i) => ({
    x: 156 + i * 69, y: 321 + i * 2, escala: 1 + i * .014,
  })),
];

export const MENSAJES_QUE_CAEN = PUESTOS.length;

function perspectiva(indice: number) {
  const puesto = PUESTOS[indice];
  const detalle = PUESTOS[indice + 1] ?? TABLERO.salida;
  const distancia = Math.hypot(detalle.x - puesto.x, detalle.y - puesto.y);
  return { ...puesto, dx: (detalle.x - puesto.x) / distancia, dy: (detalle.y - puesto.y) / distancia };
}

type FichaProps = Readonly<{ indice: number; caida: number; brillo: number }>;

function Ficha({ indice, caida, brillo }: FichaProps) {
  const { x, y, escala, dx, dy } = perspectiva(indice);
  const fase = caida * TABLERO.giroCaida;
  const avance = Math.sin(fase);
  const altura = Math.cos(fase);
  const frente = 0.67 + brillo * .33;
  const giro = `matrix(${escala * .88} ${escala * (-.16 * dx)} ${escala * (-.84 * avance * dx - .05 * altura)} ${escala * (.93 * altura - .65 * avance * dy)} ${x} ${y})`;

  return (
    <g>
      <ellipse cx={x + 35 * avance * dx} cy={y + 5 + 24 * avance * dy} rx={21 + 31 * avance} ry={5 + 3 * avance}
        transform={`rotate(${dx * 5} ${x} ${y})`} fill="#090706" opacity={.51 + caida * .26} />
      <g transform={giro} opacity={frente}>
        <rect x="-31" y="-124" width="69" height="128" rx="10"
          fill="url(#fila-metal)" stroke="#A38462" strokeWidth="1.65" />
        <rect x="-34" y="-129" width="65" height="126" rx="9"
          fill="url(#fila-cara)" stroke="#EFCAA3" strokeWidth="1.7" />
        <rect x="-34" y="-129" width="65" height="126" rx="9" fill="url(#fila-grano)" opacity=".68" />
        <path d="M-27-114v-5q0-4 5-4h43M-27-103v86q0 6 6 6h41" fill="none"
          stroke="#FFF3D7" opacity={.79 * (1 - caida * .65)} strokeWidth="1.45" />
        <path d="M-22-91q0-5 5-5h34q5 0 5 5v27q0 5-5 5H-3l-12 9v-9q-7 0-7-5Z"
          fill="#31241C" stroke="#433327" strokeWidth="2" />
        <path d="M-14-84h28m-28 9H6" stroke="#FFE5C7" strokeWidth="2.4" strokeLinecap="round" opacity=".78" />
        <path d="M-20-31h38m-38 7h18" stroke="#573D2B" strokeWidth="2.1" strokeLinecap="round" opacity=".66" />
        <path d="M-22-10h40" stroke={CE.orange} strokeWidth="2.2" strokeLinecap="round" opacity={brillo * (1 - caida)} />
      </g>
    </g>
  );
}

export function FilaMensajes({ caidas, brillo, impacto, revelado, propagacion, superviviente }: FilaMensajesProps) {
  const bordeVisible = .28 + .73 * revelado;
  const { x: salidaX, y: salidaY } = TABLERO.salida;

  return (
    <svg width={TABLERO.ancho} height={TABLERO.alto} viewBox={`0 0 ${TABLERO.ancho} ${TABLERO.alto}`}
      style={{ display: "block", overflow: "visible" }} aria-hidden>
      <defs>
        <linearGradient id="fila-cara" x1="0" y1="0" x2=".84" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#D3B796" />
          <stop offset=".38" stopColor="#A8876C" />
          <stop offset="1" stopColor="#625045" />
        </linearGradient>
        <linearGradient id="fila-metal" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#AD825B" />
          <stop offset="1" stopColor="#32241B" />
        </linearGradient>
        <linearGradient id="fila-base" x1="0" y1="0" x2=".48" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#2C241D" />
          <stop offset=".59" stopColor="#171210" />
          <stop offset="1" stopColor="#3B2A20" />
        </linearGradient>
        <linearGradient id="fila-oculta" gradientUnits="objectBoundingBox">
          <stop offset={Math.max(0, bordeVisible - .1)} stopColor="white" />
          <stop offset={Math.min(bordeVisible, 1)} stopColor="white" stopOpacity={revelado ** 3} />
        </linearGradient>
        <mask id="fila-funda">
          <rect width={TABLERO.ancho} height={TABLERO.alto} fill="url(#fila-oculta)" />
        </mask>
        <pattern id="fila-grano" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 .5h5m-4 3h2" stroke="#FFEFDA" strokeOpacity=".09" />
        </pattern>
      </defs>
      <g mask="url(#fila-funda)">
        <path d={TABLERO.apoyo} transform="translate(0 15)" fill="#0C0907" stroke="#49372A" strokeWidth="2.5" />
        <path d={TABLERO.apoyo} fill="url(#fila-base)" stroke="#957052" strokeWidth="2" />
        <path d={TABLERO.apoyo} fill="url(#fila-grano)" opacity=".9" />
        <path d={TABLERO.recorrido} fill="none" stroke="#BD946D" strokeWidth="20" opacity=".12" />
        <path d={TABLERO.recorrido} fill="none" stroke="#D79761" strokeWidth="1.7" strokeDasharray="3 7" opacity=".71" />
        <path d={TABLERO.recorrido} fill="none" stroke={CE.orange} strokeWidth="3"
          opacity={impacto * .69} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - propagacion} style={{ filter: "drop-shadow(0 0 10px #F77922)" }} />
        {caidas.map((caida, indice) => <Ficha key={indice} indice={indice} caida={caida} brillo={brillo} />)}
        <ellipse cx={salidaX} cy={salidaY} rx="57" ry="19" fill="#0C0908" stroke="#BC9B7D" strokeWidth="2" />
        <ellipse cx={salidaX} cy={salidaY} rx="46" ry="11" fill="none" stroke="#FFEBD1" strokeWidth="3"
          opacity={.3 + superviviente * .65} style={{ filter: "drop-shadow(0 0 9px #FAA969)" }} />
      </g>
    </svg>
  );
}
