import { useId } from "react";
import { interpolateColors } from "remotion";
import { CE } from "../CeKit";

export const RELOJ_DIAMETRO = 780;

const CENTRO = RELOJ_DIAMETRO / 2;
const VUELTA = 360;
const SEGUNDOS_POR_MINUTO = 60;
const DIAL_COMPLETO = SEGUNDOS_POR_MINUTO ** 2;
const RADIO_CAJA = 348;
const RADIO_BISEL = 335;
const RADIO_CARATULA = 310;
const RADIO_CARGA = 296;
const ALTURA_LECTURA = -137;
const MINUTERIA = Array.from({ length: SEGUNDOS_POR_MINUTO }, (_, indice) => indice);
const FRESADO = Array.from({ length: 120 }, (_, indice) => indice * 3);
const TRAMOS = [0, 90, 180, 270] as const;
const PERNOS = [45, 135, 225, 315] as const;

type RelojDialProps = Readonly<{
  segundos: number;
  temperatura: number;
  armado?: number;
  activo?: number;
  mostrarTiempo?: number;
  mostrarMarcas?: number;
  escalaLectura?: number;
  apertura?: number;
}>;

const saturar = (valor: number) => Math.min(1, Math.max(0, valor));
const polar = (radio: number, angulo: number) => {
  const radianes = (angulo - 90) * Math.PI / 180;
  return [radio * Math.cos(radianes), radio * Math.sin(radianes)] as const;
};

function arco(radio: number, inicio: number, fin: number) {
  const [x1, y1] = polar(radio, inicio);
  const [x2, y2] = polar(radio, fin);
  return `M${x1} ${y1} A${radio} ${radio} 0 ${fin - inicio > 180 ? 1 : 0} 1 ${x2} ${y2}`;
}

function tiempoDigital(segundos: number) {
  const tiempo = Math.floor(Math.max(0, segundos));
  return `${Math.floor(tiempo / SEGUNDOS_POR_MINUTO)}:${String(tiempo % SEGUNDOS_POR_MINUTO).padStart(2, "0")}`;
}

type Acabado = Readonly<{
  url: (id: string) => string;
  acento: string;
  luz: string;
}>;

function Materiales({ prefijo, acento }: Readonly<{ prefijo: string; acento: string }>) {
  const nombre = (id: string) => `${prefijo}-${id}`;
  return (
    <defs>
      <linearGradient id={nombre("caja")} x1="17%" y1="0%" x2="86%" y2="93%">
        <stop stopColor="#C5B7A5" />
        <stop offset=".11" stopColor="#554840" />
        <stop offset=".32" stopColor="#28231F" />
        <stop offset=".44" stopColor="#6E5C4B" />
        <stop offset=".58" stopColor="#251E19" />
        <stop offset=".81" stopColor="#0A0908" />
        <stop offset="1" stopColor="#6E6359" />
      </linearGradient>
      <linearGradient id={nombre("canto")} x1="12%" y1="0%" x2="82%" y2="100%">
        <stop stopColor="#28221E" />
        <stop offset=".52" stopColor="#100E0B" />
        <stop offset=".83" stopColor="#3D3229" />
        <stop offset="1" stopColor="#0D0B09" />
      </linearGradient>
      <linearGradient id={nombre("bisel")} x1="14%" y1="9%" x2="86%" y2="91%">
        <stop stopColor="#68574A" />
        <stop offset=".24" stopColor="#322923" />
        <stop offset=".52" stopColor="#0C0A09" />
        <stop offset=".79" stopColor="#4F4136" />
        <stop offset="1" stopColor="#1D1815" />
      </linearGradient>
      <radialGradient id={nombre("esfera")} cx="39%" cy="30%" r="81%">
        <stop stopColor="#332821" />
        <stop offset=".38" stopColor="#201A15" />
        <stop offset=".68" stopColor="#15110F" />
        <stop offset="1" stopColor="#080706" />
      </radialGradient>
      <linearGradient id={nombre("cristal")} x1="3%" y1="0%" x2="92%" y2="89%">
        <stop stopColor="#F4EFE6" stopOpacity=".19" />
        <stop offset=".54" stopColor="#F4EFE6" stopOpacity=".02" />
        <stop offset="1" stopColor="#F4EFE6" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={nombre("pantalla")} x2="0%" y1="0%" y2="100%">
        <stop stopColor="#090807" />
        <stop offset=".54" stopColor="#12100E" />
        <stop offset="1" stopColor="#211913" />
      </linearGradient>
      <linearGradient id={nombre("cifras")} x2="0%" y1="0%" y2="100%">
        <stop stopColor="#FFF8EE" />
        <stop offset=".62" stopColor="#E9DDD0" />
        <stop offset="1" stopColor="#A19A92" />
      </linearGradient>
      <radialGradient id={nombre("reflejo")} cx="36%" cy="24%" r="65%">
        <stop stopColor={acento} stopOpacity=".20" />
        <stop offset="1" stopColor={acento} stopOpacity="0" />
      </radialGradient>
      <pattern id={nombre("torno")} width="4" height="4" patternUnits="userSpaceOnUse">
        <path d="M0 1H4M0 3H4" stroke="#F4EFE6" strokeOpacity=".064" strokeWidth=".65" />
      </pattern>
    </defs>
  );
}

function Pulsador({ acabado, angulo, principal = false }: Readonly<{
  acabado: Acabado;
  angulo: number;
  principal?: boolean;
}>) {
  const ancho = principal ? 82 : 48;
  const alto = principal ? 46 : 35;
  const y = principal ? -386 : -372;
  const estrias = principal ? 13 : 7;
  return (
    <g transform={`rotate(${angulo})`}>
      <rect x={-ancho / 2 + 11} y={y + 15} width={ancho - 22} height={alto} rx="7" fill={acabado.url("canto")} />
      <rect x={-ancho / 2} y={y} width={ancho} height={alto - 12} rx="7" fill={acabado.url("caja")} stroke="#332921" strokeWidth="2" />
      {Array.from({ length: estrias }, (_, indice) => {
        const x = -ancho / 2 + 7 + indice * (ancho - 14) / (estrias - 1);
        return <path key={indice} d={`M${x} ${y + 6}v${alto - 24}`} stroke="#17120F" strokeWidth="2" strokeOpacity=".7" />;
      })}
      <path d={`M${-ancho / 2 + 9} ${y + 3}H${ancho / 2 - 9}`} stroke="#F4EFE6" strokeOpacity=".33" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function Bisel({ acabado, armado }: Readonly<{ acabado: Acabado; armado: number }>) {
  const expansion = (1 - armado) * 24;
  return (
    <g>
      {TRAMOS.map((inicio) => {
        const [dx, dy] = polar(expansion, inicio + 45);
        const giro = (1 - armado) * (inicio % 180 === 0 ? -4 : 4);
        const sector = arco(RADIO_BISEL, inicio + 1, inicio + 89);
        return (
          <g key={inicio} transform={`translate(${dx} ${dy}) rotate(${giro})`}>
            <path d={sector} fill="none" stroke={acabado.url("bisel")} strokeWidth="27" />
            <path d={arco(RADIO_BISEL + 12, inicio + 2, inicio + 88)} fill="none" stroke="#BFB2A2" strokeOpacity=".33" strokeWidth="1.3" />
          </g>
        );
      })}
      <g opacity={armado}>
        {FRESADO.map((angulo) => (
          <path key={angulo} d="M0 -346v9" transform={`rotate(${angulo})`} stroke={angulo % 15 === 0 ? "#A99C8B" : "#0A0807"} strokeOpacity=".43" strokeWidth="1.5" />
        ))}
        {PERNOS.map((angulo) => {
          const [x, y] = polar(RADIO_BISEL, angulo);
          return (
            <g key={angulo} transform={`translate(${x} ${y}) rotate(${angulo})`}>
              <circle r="8" fill="#100D0A" stroke="#A18D7A" strokeOpacity=".56" />
              <circle r="5.5" fill={acabado.url("caja")} />
              <path d="M-3.3 0h6.6" stroke="#0B0806" strokeWidth="1.8" />
            </g>
          );
        })}
      </g>
    </g>
  );
}

function Minuteria({ acabado, carga, marcas }: Readonly<{ acabado: Acabado; carga: number; marcas: number }>) {
  return (
    <g>
      <circle r={RADIO_CARGA} fill="none" stroke="#4D3F34" strokeWidth="2" />
      {carga > 0 && <path d={arco(RADIO_CARGA, 0, carga * 359.9)} fill="none" stroke={acabado.acento} strokeWidth="5" strokeLinecap="round" />}
      {MINUTERIA.map((marca) => {
        const mayor = marca % 5 === 0;
        const extremo = mayor ? 268 : 277;
        return <path key={marca} d={`M0 -286V${-extremo}`} transform={`rotate(${marca * 6})`} stroke={mayor ? "#CEC1B1" : "#76695D"} strokeWidth={mayor ? 3.5 : 1.1} strokeLinecap="round" />;
      })}
      {[0, 15, 30, 45].map((marca) => {
        const [x, y] = polar(239, marca * 6);
        return (
          <text key={marca} opacity={marcas} x={x} y={y + 11} textAnchor="middle" fill="#E5D9CA" fontFamily="Inter, Arial, sans-serif" fontWeight="650" fontSize="34">{String(marca).padStart(2, "0")}</text>
        );
      })}
      <circle r="211" fill="none" stroke="#80705F" strokeWidth="1" strokeOpacity=".21" />
      <circle r="202" fill="none" stroke="#060504" strokeWidth="2" strokeOpacity=".7" />
    </g>
  );
}

function Agujas({ acabado, segundos, activo }: Readonly<{ acabado: Acabado; segundos: number; activo: number }>) {
  const anguloMinutos = segundos / DIAL_COMPLETO * VUELTA;
  const anguloSegundos = segundos / SEGUNDOS_POR_MINUTO * VUELTA;
  return (
    <g opacity={0.58 + 0.42 * activo}>
      <g transform={`rotate(${anguloMinutos})`}>
        <path d="M-13 17-11-134 0-162 11-134 13 17Z" transform="translate(2 5)" fill="#000" opacity=".58" />
        <path d="M-13 17-11-134 0-162 11-134 13 17Z" fill={acabado.url("caja")} stroke="#BCAD9E" strokeWidth="1.4" />
        <path d="M0-146 4-132 5-29H-5L-4-132Z" fill="#E3D5C5" opacity=".8" />
      </g>
      <g transform={`rotate(${anguloSegundos})`}>
        <path d="M3-264V42" stroke="#000" strokeWidth="8" strokeOpacity=".54" />
        <path d="M0-264 4-249 3 36H-3L-4-249Z" fill={acabado.acento} />
        <path d="M0-254V-207" stroke={acabado.luz} strokeWidth="1.4" strokeLinecap="round" />
        <circle cy="43" r="10" fill={acabado.url("esfera")} stroke={acabado.acento} strokeWidth="3" />
      </g>
      <circle cy="4" r="19" fill="#060504" opacity=".71" />
      <circle r="16" fill={acabado.url("caja")} stroke="#AAA092" strokeWidth="1.3" />
      <circle r="6" fill={acabado.acento} stroke={acabado.luz} strokeWidth="1.1" />
    </g>
  );
}

export function RelojDial({
  segundos, temperatura, armado = 1, activo = 1, mostrarTiempo = 1, mostrarMarcas = 1, escalaLectura = 1, apertura = 0,
}: RelojDialProps) {
  const prefijo = `reloj-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const tiempo = tiempoDigital(segundos);
  const calor = saturar(temperatura);
  const energia = saturar(activo);
  const acabado: Acabado = {
    url: (id) => `url(#${prefijo}-${id})`,
    acento: interpolateColors(calor, [0, 1], ["#807C75", CE.orange]),
    luz: interpolateColors(calor, [0, 1], ["#CCC6BA", "#FFE0B8"]),
  };
  const carga = saturar(segundos / DIAL_COMPLETO);
  const paso = saturar(apertura);
  return (
    <svg
      width={RELOJ_DIAMETRO}
      height={RELOJ_DIAMETRO}
      viewBox={`${-CENTRO} ${-CENTRO} ${RELOJ_DIAMETRO} ${RELOJ_DIAMETRO}`}
      aria-hidden="true"
      style={{ display: "block", overflow: "visible" }}
    >
      <Materiales prefijo={prefijo} acento={acabado.acento} />
      {paso > 0 && (
        <defs>
          <radialGradient id={`${prefijo}-velo`}>
            <stop offset=".73" stopColor="#000" />
            <stop offset="1" stopColor="#FFF" />
          </radialGradient>
          <mask id={`${prefijo}-apertura`} maskUnits="userSpaceOnUse" x={-CENTRO} y={-CENTRO} width={RELOJ_DIAMETRO} height={RELOJ_DIAMETRO}>
            <rect x={-CENTRO} y={-CENTRO} width={RELOJ_DIAMETRO} height={RELOJ_DIAMETRO} fill="#FFF" />
            <circle r={paso * 180} fill={acabado.url("velo")} opacity={paso} />
          </mask>
        </defs>
      )}
      <g mask={paso > 0 ? acabado.url("apertura") : undefined}>
        <Pulsador acabado={acabado} angulo={0} principal />
        <Pulsador acabado={acabado} angulo={50} />
        <circle cy="15" r={RADIO_CAJA + 1} fill={acabado.url("canto")} stroke="#14110E" strokeWidth="2" />
        <circle cy="8" r={RADIO_CAJA + 2} fill={acabado.url("canto")} stroke="#595044" strokeWidth="1.1" />
        <circle r={RADIO_CAJA} fill={acabado.url("caja")} stroke="#A89A88" strokeOpacity=".6" strokeWidth="1.2" />
        <circle r={RADIO_CAJA - 4} fill={acabado.url("torno")} />
        <circle r={RADIO_CARATULA + 14} fill="#0D0A08" stroke="#A79A8B" strokeWidth="1.2" strokeOpacity=".4" />
        <circle r={RADIO_CARATULA} fill={acabado.url("esfera")} stroke="#847364" strokeWidth="1.4" strokeOpacity=".72" />
        <circle r={RADIO_CARATULA - 3} fill={acabado.url("reflejo")} opacity={0.2 + calor * 0.8} />
        <circle r={RADIO_CARATULA - 5} fill={acabado.url("torno")} opacity=".34" />
        <Bisel acabado={acabado} armado={saturar(armado)} />
        <Minuteria acabado={acabado} carga={carga} marcas={saturar(mostrarMarcas)} />
        <Agujas acabado={acabado} segundos={segundos} activo={energia} />
        <g opacity={saturar(mostrarTiempo)} transform={`translate(0 ${ALTURA_LECTURA}) scale(${escalaLectura})`}>
          <rect x="-143" y="-50" width="286" height="101" rx="20" fill="#070605" stroke="#493D32" strokeWidth="1.8" />
          <rect x="-139" y="-46" width="278" height="93" rx="17" fill={acabado.url("pantalla")} stroke="#756658" strokeOpacity=".44" />
          <path d="M-121-43H120" stroke={acabado.luz} strokeOpacity={0.12 + energia * 0.2} strokeWidth="1.5" strokeLinecap="round" />
          <text x="-3" y="26" textAnchor="middle" fill={acabado.url("cifras")} fontFamily="Inter, Arial, sans-serif" fontStyle="italic" fontWeight="800" fontSize="77" letterSpacing="-2.8" style={{ fontVariantNumeric: "tabular-nums" }}>{tiempo}</text>
        </g>
        <path d="M-275-133A306 306 0 0 1 221-212C109-221-75-205-250-120Z" fill={acabado.url("cristal")} />
        <path d={arco(RADIO_CARATULA + 5, 291, 386)} fill="none" stroke={acabado.luz} strokeWidth="1.55" opacity={0.16 + energia * 0.24} />
        <path d={arco(RADIO_CAJA - 1, 222, 306)} fill="none" stroke={acabado.acento} strokeWidth="2.2" opacity={0.11 + calor * 0.4} />
      </g>
    </svg>
  );
}
