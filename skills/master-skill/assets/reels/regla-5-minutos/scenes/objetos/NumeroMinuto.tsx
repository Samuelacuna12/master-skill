import { bigNum, CE } from "../CeKit";

const TAMANO = 576;
const EXTRUSION = [
  "1px 2px #D7894C", "2px 4px #AA6534", "4px 7px #A85D2D", "6px 10px #914719",
  "9px 14px #703311", "11px 18px #5C290E", "13px 23px #381C10", "16px 31px 24px #090605",
].join(",");

export function NumeroMinuto({ numero, calor }: { numero: 1 | 3 | 5; calor: number }) {
  return (
    <div style={{
      ...bigNum(TAMANO, "#FEF5E9"), width: TAMANO * .86, textAlign: "center", userSelect: "none",
      position: "relative", fontWeight: 900, fontFamily: "Inter, Arial Black, sans-serif",
      filter: `drop-shadow(0 0 ${36 * calor}px ${CE.orangeSoft})`,
    }}>
      <span style={{ position: "absolute", inset: 0, textShadow: EXTRUSION, color: "#7D4B31" }} aria-hidden="true">{numero}</span>
      <span style={{ position: "relative", color: "transparent", backgroundClip: "text",
        backgroundImage: "linear-gradient(165deg,#FFF9EF 12%,#F2E5DB 39%,#BC947B 86%)",
        WebkitTextStroke: "1px #EBD3B9",
      }}>{numero}</span>
    </div>
  );
}
