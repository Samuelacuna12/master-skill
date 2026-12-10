import React, { type CSSProperties } from "react";
import { CE, cardShadow } from "../CeKit";

export { Mano } from "./Mano";
export { Moneda } from "./Moneda";

const PAPER_SHADE = "#D9CFC3";
const SCREEN_EDGE = "rgba(250,227,203,0.2)";
const SCREEN_DEPTH = "inset 0 1px 0 rgba(255,241,223,0.2), inset 0 -2px 0 #120E0B";
const GRAIN = "repeating-linear-gradient(24deg, transparent 0 3px, rgba(255,244,229,0.13) 3px 4px)";
const INTERFACE_FONT = "Inter, sans-serif";
const CORNER = 34;
const SPACING = 22;

const chrome: CSSProperties = {
  boxSizing: "border-box",
  position: "relative",
  overflow: "hidden",
  border: `1px solid ${SCREEN_EDGE}`,
  borderRadius: CORNER,
  boxShadow: `${cardShadow}, ${SCREEN_DEPTH}`,
  fontFamily: INTERFACE_FONT,
  color: CE.ink,
};

interface GlyphProps {
  kind: "bag" | "send" | "play" | "corners" | "ellipsis";
  size?: number;
}

const shapes = {
  bag: "M5 8h14l2 13H3L5 8Zm4 1V6a3 3 0 0 1 6 0v3",
  send: "M21 3 10 14m11-11-5 18-6-7-7-6 18-5Z",
  play: "M8 4l12 8-12 8V4Z",
  corners: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
  ellipsis: "M5 12h.1m6.9 0h.1m6.9 0h.1",
} satisfies Record<GlyphProps["kind"], string>;

const Glyph: React.FC<GlyphProps> = ({ kind, size = 28 }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d={shapes[kind]} fill={kind === "play" ? "currentColor" : undefined} stroke="currentColor"
      strokeWidth={kind === "ellipsis" ? 3.4 : 1.65} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

interface BotonProps {
  label: string;
  icon?: GlyphProps["kind"];
  pulso?: number;
  tamano?: number;
}

const Boton: React.FC<BotonProps> = ({ label, icon, pulso = 0, tamano = 32 }) => (
  <div style={{
    position: "relative", height: 70, display: "flex", alignItems: "center", justifyContent: "center", gap: 13,
    color: CE.ink, fontSize: tamano, fontWeight: 720, borderRadius: 15, isolation: "isolate", overflow: "hidden",
    background: `linear-gradient(169deg, ${CE.orange} 0%, #AC360B 85%)`,
    border: "1px solid #FFAF75", transform: `translateZ(${8 - 7 * pulso}px) scale(${1 - 0.035 * pulso})`,
    boxShadow: `inset 0 1px 0 #FFD3AB, 0 6px 0 #532006, 0 14px 22px rgba(143,53,15,${0.25 + 0.32 * pulso})`,
  }}>
    {icon && <Glyph kind={icon} />}
    {label}
    <div style={{
      position: "absolute", inset: 0, background: `radial-gradient(ellipse at 53% 30%, rgba(255,219,170,${0.29 * pulso}), transparent 68%)`,
      pointerEvents: "none", zIndex: -1,
    }} />
  </div>
);

const Caja: React.FC<{ pulso?: number; width?: number }> = ({ pulso = 0, width = 270 }) => (
  <svg aria-hidden="true" width={width} height={width * 235 / 306} viewBox="0 0 306 235" style={{
    display: "block", overflow: "visible", filter: "drop-shadow(8px 18px 12px rgba(15,7,3,0.57))",
    transform: `translateY(${-6 * pulso}px) rotate(${3 * pulso}deg)`,
  }}>
    <path d="M20 96 128 37l151 36v111l-110 30-149-40Z" fill="#2F1A10" stroke="#3C2416" strokeWidth="3" />
    <path d="M21 91 128 35l151 37-109 55Z" fill="#BD976E" stroke="#E5C39B" strokeLinejoin="round" />
    <path d="M21 91v88l149 36v-88Z" fill="#A47D55" stroke="#C4A17D" />
    <path d="M170 127v88l109-30V72Z" fill="#755034" stroke="#A57D54" />
    <path d="M151 64 205 77 94 108l-33-8Z" fill="#D4B388" />
    <path d="M61 100 94 108v31l-33-9Z" fill="#B8976E" />
    <path d="M21 100 167 134m-145-26 145 34M176 132l102-51m-102 60 102-51M39 164l111 27m-111-20 111 27"
      stroke="#EDD5B6" strokeOpacity=".15" />
    <path d="M20 91 170 127l108-55M170 128v87" stroke="#FCE1BA" strokeOpacity=".52" strokeWidth="2" fill="none" />
    <path d="m196 154 38-16v26l-38 15Z" fill="#D9C19D" />
    <path d="m203 155 20-8m-20 13 16-7m-16 12 22-9" stroke="#614327" strokeOpacity=".6" />
    <path d="m27 172 125 30m26-1 89-26" stroke="#3E281B" strokeOpacity=".32" />
  </svg>
);

export const Producto: React.FC<{ presion?: number }> = ({ presion = 0 }) => (
  <div style={{ ...chrome, width: 464, height: 480, padding: SPACING, background: `linear-gradient(150deg, ${CE.paper}, ${PAPER_SHADE})`, color: CE.bg }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 44, padding: "0 5px 10px", borderBottom: "1px solid #AFA093" }}>
      <Glyph kind="bag" />
      <Glyph kind="ellipsis" />
    </div>
    <div style={{
      display: "grid", placeItems: "center", height: 225, marginTop: 13, borderRadius: 17, overflow: "hidden",
      background: `${GRAIN}, radial-gradient(ellipse at 42% 35%, #E8D9C7, #B19A83 80%)`,
      border: "1px solid #F9EDDD", boxShadow: "inset 0 -12px 45px rgba(91,49,24,0.26)",
    }}>
      <Caja pulso={presion} />
    </div>
    <div style={{ margin: "12px 0 11px", fontSize: 38, fontWeight: 760, letterSpacing: -1.1 }}>Tu producto</div>
    <Boton label="Comprar" icon="bag" pulso={presion} />
  </div>
);

const MEDIA_AD = "#BB9978";
const DISPLAY_BORDER = "#AF9985";

export const Anuncio: React.FC<{ pulso: number; titulo?: number }> = ({ pulso, titulo = 1 }) => (
  <div style={{
    ...chrome, width: 516, height: 441, padding: SPACING,
    color: CE.bg, background: `linear-gradient(153deg, ${CE.paper}, #CDB8A4)`,
    borderColor: "#F4DFC9",
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 13, height: 52 }}>
      <div style={{
        display: "grid", placeItems: "center", width: 43, height: 43, borderRadius: "50%",
        background: "#36241B", color: CE.paper, boxShadow: "inset 0 1px 1px #D5A77B",
      }}><Glyph kind="bag" size={25} /></div>
      <span style={{ fontSize: 41, fontWeight: 750, letterSpacing: -1.4, opacity: titulo }}>Anuncio</span>
      <span style={{ marginLeft: "auto", color: "#503A2B" }}><Glyph kind="ellipsis" size={32} /></span>
    </div>
    <div style={{
      position: "relative", height: 259, marginTop: 13, display: "grid", placeItems: "center", overflow: "hidden",
      borderRadius: 19, border: `1px solid ${DISPLAY_BORDER}`, boxShadow: "inset 0 -35px 45px #3C20193B",
      background: `${GRAIN},radial-gradient(ellipse at 62% 39%,#F8E5CD,${MEDIA_AD} 78%)`,
    }}>
      <div style={{
        width: 263, height: 186, position: "absolute", border: "2px solid #FFF3DD", borderRadius: "50%",
        transform: `rotate(-24deg) scale(${0.58 + 1.04 * pulso})`, opacity: 0.27 * (1 - pulso),
        boxShadow: `0 0 32px ${CE.orange}, inset 0 0 18px #FFF0D4`,
      }} />
      <Caja pulso={pulso} width={306} />
      <div style={{
        position: "absolute", inset: 0, background: "linear-gradient(110deg,transparent 30%,#FFF3D487 50%,transparent 67%)",
        transform: `translateX(${-420 + 850 * pulso}px)`,
      }} />
    </div>
    <div style={{
      display: "flex", height: 46, marginTop: 13, justifyContent: "space-between",
      alignItems: "center", color: "#4A3529",
    }}>
      <svg aria-hidden="true" width={68} height={37} viewBox="0 0 68 37" fill="none">
        <path d="M18 28l-9 5v-5H7a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5h20a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5Z"
          stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M11 16h12m-12 6h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M40 14 64 8l-5 24-8-8-11-10ZM51 24 64 8"
          stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" opacity=".8" />
      </svg>
      <div style={{ width: 228, height: 6, borderRadius: 4, background: "#A28973", overflow: "hidden" }}>
        <div style={{ width: `${22 + 78 * pulso}%`, height: "100%", background: "#B85121" }} />
      </div>
      <Glyph kind="corners" size={29} />
    </div>
  </div>
);

type MiniaturaProps = { progreso: number; presion: number; vuelo: number };
const ANCHO_VIDEO = 528;
const ALTO_VIDEO = 279;
const BORDE_VIDEO = 16;
const DECK = 164;

export const Miniatura: React.FC<MiniaturaProps> = ({ progreso, presion, vuelo }) => {
  const cursor = 10 + 84 * progreso;
  const bajo = DECK * (1 - vuelo);
  return (
    <div style={{
      position: "relative", width: ANCHO_VIDEO, height: ALTO_VIDEO + bajo, borderRadius: 30,
      border: "2px solid #AA7D5D", boxShadow: `0 30px 75px #08050396, 0 0 38px #CB672836`,
      fontFamily: INTERFACE_FONT, color: CE.ink, overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0, height: ALTO_VIDEO,
        border: `${BORDE_VIDEO * (1 - 0.52 * vuelo)}px solid #211710`, boxSizing: "border-box",
        boxShadow: "inset 0 0 0 1px #BB8E6E, inset 0 0 24px #09060579",
        background: "linear-gradient(153deg,#FFE6CA19,transparent 43%)",
      }} />
      <div style={{
        position: "absolute", inset: `${ALTO_VIDEO - 1}px 0 0`, overflow: "hidden",
        boxSizing: "border-box", padding: "0 18px 14px",
        background: "linear-gradient(159deg,#3D3026,#1D1510 62%)",
        borderTop: "1px solid #A77D5E",
      }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 14, height: 65, padding: "0 3px",
          position: "relative", color: CE.paper,
        }}>
          <Glyph kind="play" size={28} />
          <div style={{ position: "relative", width: "100%", height: 5, background: "#6F5746", borderRadius: 4 }}>
            <div style={{ width: `${cursor}%`, height: "100%", borderRadius: 4, background: CE.orange }} />
            <div style={{
              position: "absolute", left: `${cursor}%`, top: "50%", width: 13, height: 13, transform: "translate(-50%, -50%)",
              borderRadius: "50%", background: CE.paper, boxShadow: `0 0 11px ${CE.orange}`,
            }} />
          </div>
          <Glyph kind="corners" size={29} />
        </div>
        <div style={{ opacity: Math.max(0, 1 - 5 * vuelo) }}>
          <Boton label="Enviar" icon="send" pulso={presion} tamano={43} />
        </div>
      </div>
    </div>
  );
};
