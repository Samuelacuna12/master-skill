import { interpolateColors } from "remotion";
import { CE } from "../CeKit";
import { mezcla } from "../mundo";

const ANCHO = 640;
const ALTO = 238;
const MITAD_X = ANCHO / 2;
const MITAD_Y = ALTO / 2;
const CONTORNO = "M78 35H561Q595 35 595 69V159Q595 193 561 193H181L133 218Q126 222 126 213L128 193H78Q45 193 45 159V69Q45 35 78 35Z";

const fragmentacion = [
  { poligono: "0,0 177,0 143,99 0,134", x: 82, y: 67, dx: -194, dy: -125, giro: -21, angulo: -2.51 },
  { poligono: "177,0 358,0 327,90 239,119 143,99", x: 250, y: 54, dx: -35, dy: -151, giro: 10, angulo: -1.94 },
  { poligono: "358,0 514,0 483,101 327,90", x: 410, y: 64, dx: 65, dy: -135, giro: 16, angulo: -1.1 },
  { poligono: "514,0 640,0 640,140 543,157 483,101", x: 558, y: 70, dx: 156, dy: -66, giro: 29, angulo: -.32 },
  { poligono: "640,140 640,238 448,238 464,147 483,101 543,157", x: 541, y: 187, dx: 171, dy: 104, giro: -23, angulo: .51 },
  { poligono: "327,90 483,101 464,147 448,238 292,238 286,154", x: 370, y: 174, dx: 36, dy: 134, giro: -13, angulo: 1.16 },
  { poligono: "143,99 239,119 327,90 286,154 292,238 132,238 105,184", x: 202, y: 168, dx: -100, dy: 155, giro: 23, angulo: 1.96 },
  { poligono: "0,134 143,99 105,184 132,238 0,238", x: 68, y: 176, dx: -173, dy: 90, giro: -33, angulo: 2.7 },
];

export function Mensaje({ calor, fragmentos, orbita }: {
  calor: number; fragmentos: number; orbita: number;
}) {
  const color = (frio: string, caliente: string) => interpolateColors(calor, [0, 1], [frio, caliente]);
  const fractura = fragmentos > .005;
  const opacidad = Math.max(.45, 1 - orbita * .24);

  return (
    <svg width={ANCHO} height={ALTO} viewBox={`0 0 ${ANCHO} ${ALTO}`} style={{
      display: "block", overflow: "visible",
      filter: `drop-shadow(0 24px 24px rgba(0,0,0,.7)) drop-shadow(0 0 ${10 + calor * 26}px rgba(255,122,26,${calor * .36}))`,
    }}>
      <defs>
        <linearGradient id="mensaje-cristal" x1="5%" y1="6%" x2="91%" y2="100%">
          <stop stopColor={color("#797775", "#FFBA7D")} />
          <stop offset=".17" stopColor={color("#3A3836", "#B63F0A")} />
          <stop offset=".55" stopColor={color("#262625", "#602407")} />
          <stop offset="1" stopColor={color("#51504E", "#8F2F08")} />
        </linearGradient>
        <linearGradient id="mensaje-bisel" x1="3%" y1="0%" x2="59%" y2="100%">
          <stop stopColor={color("#E7E4DF", "#FFEDD6")} />
          <stop offset=".49" stopColor={color("#777675", CE.orange)} />
          <stop offset="1" stopColor={color("#383838", "#A6390D")} />
        </linearGradient>
        <linearGradient id="mensaje-avatar" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop stopColor={color("#C4C0BB", "#FFE0B7")} />
          <stop offset="1" stopColor={color("#5D5B59", "#F17625")} />
        </linearGradient>
        <pattern id="mensaje-trama" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0H4" stroke="#FFFFFF" strokeOpacity=".06" />
          <circle cx="1" cy="2" r=".35" fill="#FFFFFF" fillOpacity=".11" />
        </pattern>
        {fragmentacion.map(({ poligono }, i) => (
          <clipPath id={`mensaje-placa-${i}`} key={poligono}><polygon points={poligono} /></clipPath>
        ))}
        <g id="mensaje-superficie">
          <path d={CONTORNO} transform="translate(3 8)" fill={color("#20201F", "#361004")} stroke={color("#494846", "#8C2E09")} strokeWidth="5" />
          <path d={CONTORNO} fill="url(#mensaje-cristal)" stroke="url(#mensaje-bisel)" strokeWidth="3" />
          <path d={CONTORNO} fill="url(#mensaje-trama)" />
          <path d="M65 66Q65 52 82 52H558Q575 52 578 68" fill="none" stroke={color("#CECBC6", "#FFF1D8")} strokeOpacity=".62" strokeWidth="2.4" />
          <path d="M191 176H560Q576 176 577 161" fill="none" stroke={color("#858482", "#FF914D")} strokeOpacity=".6" strokeWidth="1.7" />
          <circle cx="111" cy="112" r="38" fill="#1A120E" fillOpacity=".78" stroke="url(#mensaje-bisel)" strokeWidth="2" />
          <circle cx="111" cy="102" r="11" fill="url(#mensaje-avatar)" />
          <path d="M91 130C93 109 129 109 131 130Z" fill="url(#mensaje-avatar)" />
          <circle cx="139" cy="82" r="6" fill={color("#A19F9B", "#FFB475")} />
          <text x="171" y="133" fontFamily="Inter, Arial, sans-serif" fontSize="68" fontWeight="700" textLength="397" lengthAdjust="spacingAndGlyphs"
            letterSpacing="-2" fill={color("#E4E2DE", "#FFF8EB")}>Hola, ¿precio?</text>
          <path d="M535 157l6 5 11-11m-1 8 4 3 10-11" fill="none" stroke={color("#ACAAA7", "#FFC088")} strokeWidth="2" strokeLinecap="round" opacity=".71" />
        </g>
      </defs>
      {fractura ? fragmentacion.map(({ poligono, x, y, dx, dy, giro, angulo }, i) => {
        const radio = 440 + (i % 3) * 19;
        const destinoX = MITAD_X + Math.cos(angulo) * radio;
        const destinoY = MITAD_Y + Math.sin(angulo) * radio;
        const desplazaX = mezcla(dx, destinoX - x, orbita) * fragmentos;
        const desplazaY = mezcla(dy, destinoY - y, orbita) * fragmentos;
        const rota = mezcla(giro, angulo * 180 / Math.PI + 83, orbita) * fragmentos;
        return (
          <g key={poligono} opacity={opacidad} transform={`translate(${desplazaX} ${desplazaY}) rotate(${rota} ${x} ${y})`}>
            <use href="#mensaje-superficie" clipPath={`url(#mensaje-placa-${i})`} />
          </g>
        );
      }) : <use href="#mensaje-superficie" />}
    </svg>
  );
}
