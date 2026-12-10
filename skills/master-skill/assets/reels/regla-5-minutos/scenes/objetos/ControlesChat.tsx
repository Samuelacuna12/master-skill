import type { CSSProperties } from "react";
import { interpolateColors } from "remotion";
import { CE } from "../CeKit";

const ANCHO_CONTROL = 470;
const ALTO_CONTROL = 118;
const TINTA_CHAT = "#FFF3E6";
const TINTA_TOSTADA = "#2A160E";
const CANTO_BRONCE = "#A26744";
const METAL_CHAT = "#2B1B14";
const VIDRIO_CHAT = "inset 0 2px 0 #FFF3DE64, inset 0 -4px 8px #08060559, 0 14px 26px #080605AB";
const TIPOGRAFIA: CSSProperties = {
  fontFamily: "Inter, Arial, sans-serif",
  fontWeight: 750,
  lineHeight: 1.09,
  letterSpacing: -1,
};
const GUIA_LUZ = "#FFE2B7";

function Avion({ entregado = false }: { entregado?: boolean }) {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      {entregado ? (
        <path d="M4 18l6 6L24 9m-5 12 3 3L31 14" stroke={CE.orange} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="m5 6 24 10L5 27l4-9 12-2-12-2-4-8Z" fill={TINTA_CHAT} stroke={TINTA_CHAT} strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

function Bolsa() {
  return (
    <svg width="53" height="53" viewBox="0 0 39 39" fill="none" aria-hidden="true">
      <path d="M9 14h21l2 19H7l2-19Z" fill="#482619" stroke={TINTA_CHAT} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M15 17v-5a4.5 4.5 0 0 1 9 0v5" stroke={TINTA_CHAT} strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  );
}

function ReflejoVidrio({ brillo }: { brillo: number }) {
  return (
    <span aria-hidden="true" style={{
      position: "absolute", inset: 0, pointerEvents: "none", opacity: brillo,
      background: "linear-gradient(106deg, transparent 15%, #FFF1CB30 23%, transparent 29%, transparent 36%, #FFF1CB13 37%, transparent 40%)",
    }} />
  );
}

export function ControlChat({ chat, trazo, pulso, escribir }: {
  chat: number; trazo: number; pulso: number; escribir: number;
}) {
  const alto = ALTO_CONTROL - 21 * chat;
  const base = interpolateColors(chat, [0, 1], ["#BA511A", "#36241B"]);
  const canto = interpolateColors(chat, [0, 1], ["#FFBE85", CANTO_BRONCE]);
  const linea = `M22 ${alto - 28}Q211 ${alto * 0.57} ${ANCHO_CONTROL - 23} 17`;
  return (
    <div style={{
      position: "relative", boxSizing: "border-box", isolation: "isolate", overflow: "hidden",
      width: ANCHO_CONTROL, height: alto, borderRadius: 25 + 20 * chat,
      border: `2px solid ${canto}`,
      background: `linear-gradient(155deg,#FFE7C869 0,transparent 32%,#62260452 72%),${base}`,
      boxShadow: `${VIDRIO_CHAT},0 ${8 * (1 - chat)}px 0 #451E10,0 0 90px #FF732C41`,
    }}>
      <ReflejoVidrio brillo={.81 - .46 * chat} />
      <div style={{
        ...TIPOGRAFIA, position: "absolute", inset: 0, display: "flex", alignItems: "center",
        justifyContent: "center", gap: 21, fontSize: 61, color: TINTA_CHAT, opacity: 1 - chat,
        textShadow: "0 4px 1px #512912",
      }}>
        <Bolsa />Vender
      </div>
      <svg viewBox={`0 0 ${ANCHO_CONTROL} ${alto}`} width={ANCHO_CONTROL} height={alto} aria-hidden="true"
        style={{ position: "absolute", inset: 0, opacity: 1 - chat }}>
        <path d={linea} stroke="#2C1109" strokeWidth="22" strokeLinecap="round" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - trazo} />
        <path d={linea} stroke={CE.orange} strokeWidth="13" strokeLinecap="round" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - trazo} />
        <path d={linea} stroke={GUIA_LUZ} strokeWidth="3" strokeLinecap="round" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - trazo} />
      </svg>
      <div style={{
        position: "absolute", left: 29, top: 27, width: 22, height: 28, borderRadius: 13,
        border: "2px solid #B28C73", transform: "rotate(22deg)", opacity: chat * .78,
      }} />
      <div style={{
        position: "absolute", left: 80 + escribir * 151, top: 25, width: 3, height: 39,
        background: GUIA_LUZ, boxShadow: `0 0 17px ${CE.orange}`, opacity: chat * pulso,
      }} />
      <div style={{
        position: "absolute", right: 12, top: 12, width: 67, height: 67,
        display: "grid", placeItems: "center", borderRadius: "50%", opacity: chat,
        background: "linear-gradient(145deg,#EB762F,#843813 72%)", border: "1px solid #E5A16F",
        boxShadow: "inset 0 2px 0 #FFBB8A7D,0 4px 8px #170B09",
      }}>
        <Avion />
      </div>
    </div>
  );
}

export function RespuestaChat({
  texto, ancho, tamano, salto, enviado = 0, cursor = 0, claro = 0,
}: {
  texto: string; ancho: number; tamano: number; salto?: number;
  enviado?: number; cursor?: number; claro?: number;
}) {
  const cara = interpolateColors(claro, [0, 1], ["#542815", "#F0D8C0"]);
  const tinta = interpolateColors(claro, [0, 1], [TINTA_CHAT, TINTA_TOSTADA]);
  const canto = interpolateColors(claro, [0, 1], ["#CF8353", "#FFF2DC"]);
  const cursorEnSegunda = salto !== undefined && texto.length > salto;
  const subrayado = (
    <span aria-hidden="true" style={{
      display: "inline-block", verticalAlign: "-.07em", width: 3, height: ".82em", marginLeft: 4,
      background: CE.orange, opacity: cursor,
    }} />
  );
  return (
    <div style={{
      ...TIPOGRAFIA, position: "relative", isolation: "isolate", width: ancho,
      boxSizing: "border-box", padding: "27px 59px 26px 33px", minHeight: 105,
      display: "flex", alignItems: "center", color: tinta, fontSize: tamano,
      border: `2px solid ${canto}`, borderRadius: "26px 26px 9px 26px",
      background: `linear-gradient(155deg,#FFF0DB4A,transparent 62%),${cara}`,
      boxShadow: VIDRIO_CHAT,
    }}>
      <ReflejoVidrio brillo={.36} />
      <span aria-hidden="true" style={{
        position: "absolute", bottom: -2, right: -13, zIndex: -1,
        width: 23, height: 24, background: cara, borderRight: `2px solid ${canto}`,
        borderBottom: `2px solid ${canto}`, borderBottomRightRadius: 13, transform: "skewX(28deg)",
      }} />
      <div style={{ whiteSpace: "nowrap" }}>
        <div>{texto.slice(0, salto)}{!cursorEnSegunda && subrayado}</div>
        {salto !== undefined && (
          <div style={{ minHeight: tamano * 1.09 }}>
            {texto.slice(salto).trimStart()}{cursorEnSegunda && subrayado}
          </div>
        )}
      </div>
      <div style={{ position: "absolute", bottom: 8, right: 10, height: 34, opacity: enviado }}>
        <Avion entregado />
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <svg width="49" height="49" viewBox="0 0 49 49" aria-hidden="true">
      <circle cx="24.5" cy="24.5" r="23.5" fill={METAL_CHAT} stroke="#E8AE83" />
      <circle cx="24.5" cy="20" r="7.5" fill="#F0BD94" />
      <path d="M11 35c2-12 25-12 27 0Z" fill="#F0BD94" />
    </svg>
  );
}

export function RespuestaEntrante({ fase, respuesta }: { fase: number; respuesta: number }) {
  const color = interpolateColors(respuesta, [0, 1], ["#795039", "#AD4B1B"]);
  const tinta = interpolateColors(respuesta, [0, 1], ["#FFE0BA", "#FFD5A2"]);
  return (
    <div style={{
      position: "relative", boxSizing: "border-box", width: 152 + 117 * respuesta, height: 70 + 24 * respuesta,
      border: "2px solid #D29167", borderRadius: "29px 29px 29px 9px",
      background: `linear-gradient(150deg,#FFFFFF30,transparent 61%),${color}`,
      boxShadow: `${VIDRIO_CHAT},0 0 ${32 * respuesta}px #FF85464A`,
    }}>
      <span style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)" }}><Avatar /></span>
      <div style={{
        position: "absolute", inset: "0 74px", display: "flex", alignItems: "center", gap: 11, opacity: 1 - respuesta,
      }}>
        {[0, 1, 2].map((indice) => (
          <span key={indice} style={{
            flex: "0 0 10px", height: 10, borderRadius: "50%", background: tinta,
            opacity: .38 + .62 * (.5 + .5 * Math.cos(fase - indice * 1.1)),
            transform: `translateY(${-5 * Math.max(0, Math.sin(fase - indice * 1.1))}px)`,
          }} />
        ))}
      </div>
      <svg width="183" height="53" viewBox="0 0 183 53" aria-hidden="true" style={{
        position: "absolute", top: "50%", left: 73, transform: "translateY(-50%)", opacity: respuesta,
      }}>
        <path d="M3 17h160M3 37h107" stroke={tinta} strokeWidth="5" strokeLinecap="round"
          pathLength="1" strokeDasharray="1" strokeDashoffset={1 - respuesta} />
      </svg>
    </div>
  );
}

const RUTA_PREGUNTA = "M40 181C209 52 353 51 499 119S652 228 793 151";
const RUTA_RESPUESTA = "M793 204C638 279 595 274 448 223S211 102 61 161";

export function EnlaceChat({ salida, vuelta }: { salida: number; vuelta: number }) {
  const conexiones = [
    { d: RUTA_PREGUNTA, p: salida, color: GUIA_LUZ },
    { d: RUTA_RESPUESTA, p: vuelta, color: CE.orange },
  ];
  return (
    <svg width="835" height="310" viewBox="0 0 835 310" fill="none" aria-hidden="true" style={{ overflow: "visible" }}>
      {conexiones.map(({ d, p, color }) => (
        <g key={d} opacity={p > 0 ? .9 : 0}>
          <path d={d} stroke={CE.orange} strokeWidth="13" strokeOpacity=".38" pathLength="1"
            strokeLinecap="round" strokeDasharray="1" strokeDashoffset={1 - p} style={{ filter: "blur(6px)" }} />
          <path d={d} stroke={color} strokeWidth="2.5" pathLength="1"
            strokeLinecap="round" strokeDasharray="1" strokeDashoffset={1 - p} />
        </g>
      ))}
    </svg>
  );
}
