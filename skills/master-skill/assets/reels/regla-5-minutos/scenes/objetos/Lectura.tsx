import { bigNum, CE } from "../CeKit";

const CARA = "Inter, Arial, sans-serif";
const TINTA = "#FFF1DB";

export function SelloPerdida() {
  return (
    <div style={{
      position: "relative", width: 690, height: 144, display: "grid", placeItems: "center",
      border: `6px solid ${CE.loss}`, outline: "2px solid #FFC3B5", outlineOffset: -13, borderRadius: 15,
      background: "repeating-linear-gradient(127deg,#73242320 0 3px,transparent 3px 6px),linear-gradient(166deg,#33120F,#180B0B)",
      boxShadow: "0 12px 0 #45110E, 0 26px 28px #130504D9, 0 0 56px #F0443A68, inset 0 0 34px #841F1F",
    }}>
      <span style={{
        fontFamily: CARA, fontSize: 76, lineHeight: .95, letterSpacing: -4, fontStyle: "italic", fontWeight: 850,
        color: "#FFD1C7", textShadow: "0 5px 0 #841E1A",
      }}>VENTA PERDIDA</span>
      {[19, 651].map((x) => <i key={x} style={{
        position: "absolute", left: x, top: 63, width: 12, height: 12, borderRadius: "50%",
        background: CE.loss, boxShadow: "inset 0 2px 0 #FFD1C7",
      }} />)}
    </div>
  );
}

export function Lectura({ numero, unidadTexto }: { numero: string; unidadTexto: string }) {
  return (
    <div style={{
      textAlign: "center", fontFamily: CARA, whiteSpace: "nowrap",
      filter: "drop-shadow(0 7px 1px #150904) drop-shadow(0 0 18px #FF7A1A55)",
    }}>
      <div style={{ ...bigNum(230), paddingRight: 13 }}>{numero}</div>
      <div style={{ color: TINTA, fontSize: 42, fontWeight: 800, letterSpacing: 5 }}>{unidadTexto}</div>
    </div>
  );
}
