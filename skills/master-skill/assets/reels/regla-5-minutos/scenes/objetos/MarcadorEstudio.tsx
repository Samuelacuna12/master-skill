import { bigNum, CE } from "../CeKit";

type MarcadorEstudioProps = Readonly<{
  valor: number;
  rotulo: number;
  golpe: number;
}>;

const CIFRA = 320;
const TITULO = 71;
const FUENTE = 39;
const METAL = "linear-gradient(177deg,#FFF3D8 7%,#FFC379 27%,#FF841F 60%,#C14F0B 100%)";
const CANTO = "#8B370D";

export function MarcadorEstudio({ valor, rotulo, golpe }: MarcadorEstudioProps) {
  return (
    <div style={{ width: 706, textAlign: "center", fontFamily: "Inter, Arial, sans-serif" }}>
      <div style={{
        position: "relative", display: "grid", justifyItems: "center",
        filter: `drop-shadow(0 0 ${20 + 26 * golpe}px rgba(255,113,31,${.27 + .32 * golpe}))`,
      }}>
        <span aria-hidden style={{
          ...bigNum(CIFRA, CANTO), gridArea: "1 / 1", transform: "translate(8px,12px)", fontWeight: 900,
          WebkitTextStroke: "1.8px #E28B54", textShadow: "4px 4px #5E290C, 7px 9px #331A0D, 0 20px 25px #0A0705",
        }}>{valor}</span>
        <span style={{
          ...bigNum(CIFRA), gridArea: "1 / 1", backgroundImage: METAL, fontWeight: 900,
          WebkitTextStroke: "1px #FFDE9D",
        }}>{valor}</span>
      </div>
      <div style={{ marginTop: -4, opacity: rotulo, transform: `translateY(${18 * (1 - rotulo)}px)` }}>
        <div style={{
          color: CE.paper, fontSize: TITULO, fontWeight: 800, fontStyle: "italic", letterSpacing: .7,
          lineHeight: 1.08, textShadow: "0 9px 19px #090604",
        }}>VECES MENOS</div>
        <div style={{
          width: 365, height: 2, margin: "19px auto 12px",
          background: `linear-gradient(90deg, transparent, ${CE.orange}, transparent)`,
        }} />
        <div style={{
          color: "#F0E1D3", fontSize: FUENTE, fontWeight: 590, letterSpacing: .1,
          textShadow: "0 3px 12px #100B07",
        }}>Estudio Oldroyd, 2007</div>
      </div>
    </div>
  );
}
