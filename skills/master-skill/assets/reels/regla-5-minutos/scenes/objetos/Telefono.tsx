import type { ReactNode } from "react";
import { interpolateColors } from "remotion";
import { CE, cardShadow } from "../CeKit";

export const ANCHO_TELEFONO = 352;
export const ALTO_TELEFONO = 640;

const RADIO = 48;
const BISEL = 10;
const METAL = "linear-gradient(142deg,#928275,#352B24 15%,#160F0C 47%,#6D5B4D 76%,#1D1916)";
const REFLEJO = "linear-gradient(150deg,rgba(255,228,195,.16),transparent 38%,rgba(145,96,60,.05))";
const SISTEMA = "Inter, Arial, sans-serif";
const HILOS = [104, 150, 227, 311, 389, 458] as const;
const LENTES = [{ x: 13, y: 15 }, { x: 60, y: 17 }, { x: 18, y: 64 }] as const;

const tono = (papel: number, oscuro: string, claro: string) => interpolateColors(papel, [0, 1], [oscuro, claro]);

function Controles({ papel }: { papel: number }) {
  const fondo = tono(papel, "#28221E", "#E6D9CC");
  const borde = tono(papel, "#423830", "#C9B5A3");
  const simbolo = tono(papel, "#C9B29D", "#584133");
  return (
    <svg width="272" height="40" viewBox="0 0 272 40" style={{ display: "block" }} aria-hidden="true">
      <rect x=".5" y=".5" width="271" height="39" rx="19.5" fill={fondo} stroke={borde} />
      <circle cx="23" cy="20" r="11" fill={borde} />
      <path d="M17 20h12m-6-6v12M48 25v-10" stroke={simbolo} strokeWidth="1.5" />
      <path d="M242 13l13 7-13 6 3-6z" fill={simbolo} />
    </svg>
  );
}

function Interfaz({ papel, contraluz, modo }: { papel: number; contraluz: number; modo: "chat" | undefined }) {
  const linea = tono(papel, "#D69565", "#65473A");
  const avatar = tono(papel, "#86674F", "#A96742");
  const simbolo = tono(papel, "#EFD8BD", "#FFEEE0");
  return (
    <svg width="100%" height="100%" viewBox="0 0 332 620" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
      <rect x="0" y="39" width="332" height="50" fill={linea} fillOpacity=".075" />
      {HILOS.map((y, i) => <path key={y} d={`M0 ${y}H332 M${(i + 1) * 47} 98V544`} stroke={linea} opacity=".062" />)}
      <path d="M16 89H316M22 543H310" stroke={linea} opacity=".3" />
      <path d="M29 59l-5 5 5 5" fill="none" stroke={linea} strokeWidth="1.7" />
      <circle cx="49" cy="64" r="14" fill={avatar} />
      <circle cx="49" cy="60" r="3.5" fill={simbolo} />
      <path d="M42 70c1-8 13-8 14 0Z" fill={simbolo} />
      <path d="M282 59l5 3 5-3v9l-5-3-5 3Zm17 1h.01m0 4h.01m0 4h.01" fill="none" stroke={linea} strokeWidth="1.6" strokeLinecap="round" opacity=".75" />
      {modo === "chat" && <>
        <path d="M30 119H93M238 119H302" stroke={linea} opacity=".19" />
        <path d="M121 119h90" stroke={linea} opacity=".27" strokeLinecap="round" strokeDasharray="1 5" />
      </>}
      <path d="M22 22h15m-7 5h7m237-4v4m5-6v6m5-8v8m7-7h17v7h-17z" fill="none" stroke={linea} strokeWidth="1.5" strokeOpacity=".7" />
      <path d="M121 606h90" stroke={linea} strokeWidth="4" strokeLinecap="round" opacity=".61" />
      <path d="M26 188l42-26m232 282-63 43" stroke={CE.orange} strokeWidth="2" opacity={contraluz * .24} />
    </svg>
  );
}

type TelefonoProps = {
  children?: ReactNode;
  contraluz?: number;
  giro?: number;
  pulso?: number;
  etiqueta?: string;
  tema?: "oscuro" | "papel";
  modo?: "chat";
  papel?: number;
};

export function Telefono({ children, contraluz = .5, giro = 0, pulso = 0, etiqueta, tema = "oscuro", modo, papel }: TelefonoProps) {
  const claridad = papel ?? (tema === "papel" ? 1 : 0);
  const fondo = tono(claridad, "#1C1715", "#FCF3E7");
  const fondoBajo = tono(claridad, "#12100F", "#DACDBE");
  const brillo = tono(claridad, "#D39C72", "#FFF7EB");
  return (
    <div style={{ width: ANCHO_TELEFONO, height: ALTO_TELEFONO, position: "relative", perspective: 1100 }}>
      <div style={{
        position: "absolute", inset: 0, transform: `rotateY(${giro}deg)`, transformStyle: "preserve-3d",
        boxShadow: `${cardShadow}, 0 0 ${40 + 55 * pulso}px rgba(255,122,26,${contraluz * .27 + pulso * .14})`,
        borderRadius: RADIO,
      }}>
        <div style={{
          position: "absolute", inset: 0, borderRadius: RADIO, background: METAL, backfaceVisibility: "hidden",
          border: `1px solid ${brillo}`, boxShadow: "inset 0 3px 0 #FFFFFF29, inset 0 0 0 4px #211710",
        }}>
          <div style={{
            position: "absolute", inset: BISEL, overflow: "hidden", borderRadius: RADIO - BISEL,
            background: `${REFLEJO}, radial-gradient(ellipse at 65% 36%,rgba(183,102,53,${contraluz * .19}),transparent 72%),
              linear-gradient(161deg,${fondo},${fondoBajo})`,
            boxShadow: "inset 0 0 0 2px #0A0807",
          }}>
            <Interfaz papel={claridad} contraluz={contraluz} modo={modo} />
            <div style={{
              position: "absolute", top: 13, left: "50%", width: 84, height: 19, borderRadius: 13,
              transform: "translateX(-50%)", background: "#090706", boxShadow: "0 1px 0 #95816D83",
            }}>
              <i style={{ position: "absolute", right: 13, top: 6, width: 7, height: 7, borderRadius: 7, background: "#5C4C40", boxShadow: "inset 0 0 0 2px #29211C" }} />
            </div>
            {etiqueta && <div style={{
              position: "absolute", left: 70, right: 20, top: 44, fontFamily: SISTEMA, fontWeight: 720,
              fontSize: 40, letterSpacing: -1.3, whiteSpace: "nowrap", color: tono(claridad, "#F0E0D0", "#3C2B22"),
            }}>{etiqueta}</div>}
            <div style={{ position: "absolute", left: 30, bottom: 26 }}><Controles papel={claridad} /></div>
          </div>
          {children && <div style={{ position: "absolute", inset: 0 }}>{children}</div>}
        </div>
        <div style={{
          position: "absolute", inset: 0, borderRadius: RADIO, backfaceVisibility: "hidden",
          transform: "rotateY(180deg) translateZ(1px)",
          background: "repeating-linear-gradient(120deg,#FFFFFF06 0 1px,transparent 1px 4px),linear-gradient(130deg,#A29990,#5A4F48 21%,#29221F 55%,#766A60)",
          border: "2px solid #B6A79A", boxShadow: "inset 0 0 0 6px #28221E, inset 0 0 28px #000A",
        }}>
          <div style={{
            position: "absolute", left: 26, top: 27, width: 119, height: 119, borderRadius: 34,
            background: "linear-gradient(142deg,#685C52,#211C19)", border: "2px solid #86796F",
            boxShadow: "0 8px 11px #000A, inset 0 0 0 4px #332C28",
          }}>
            {LENTES.map(({ x, y }) => <i key={x} style={{
              position: "absolute", left: x, top: y, width: 39, height: 39, borderRadius: "50%",
              background: "radial-gradient(circle at 40% 35%,#C5A98B,#3F3530 24%,#100E0D 52%,#786B60 60%,#1B1614 70%)",
              boxShadow: "0 0 0 2px #847569, 0 4px 7px #150D09",
            }} />)}
            <i style={{ position: "absolute", top: 71, left: 73, width: 18, height: 18, borderRadius: "50%", background: "#CAB49B", boxShadow: "inset 0 0 0 2px #A08772" }} />
          </div>
          <span style={{ position: "absolute", left: 15, bottom: 61, height: 1.5, width: 71, background: "#B8A697", opacity: .7 }} />
        </div>
      </div>
    </div>
  );
}

export function HuecoChat({ energia }: { energia: number }) {
  return (
    <div style={{
      position: "absolute", left: 36, top: 169, width: 278, height: 91, borderRadius: 24,
      border: `2px dashed rgba(255,201,154,${energia * .79})`,
      background: `linear-gradient(134deg,rgba(255,143,77,${energia * .22}),rgba(89,52,31,.07))`,
      boxShadow: `0 0 28px rgba(255,122,26,${energia * .28}), inset 0 0 32px rgba(18,12,9,${energia * .54})`,
    }} />
  );
}
