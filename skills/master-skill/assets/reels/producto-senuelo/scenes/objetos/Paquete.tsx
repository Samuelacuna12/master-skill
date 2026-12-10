import { CE } from "../CeKit";
import type { CardKind } from "./Tarjeta";

type Finish = "natural" | "sellado" | "cobre" | "grafito";

const STOCK = {
  natural: { top: "#F5D6A7", face: "#CB9B61", shade: "#8E5735", side: "#AD744A", tape: "#F3E1B9", ink: "#634331" },
  sellado: { top: "#EFDDC1", face: "#CEAF8E", shade: "#86624B", side: "#A9896D", tape: "#F4EADC", ink: "#625043" },
  cobre: { top: "#FFD4A7", face: "#D18C50", shade: "#844226", side: "#AF6435", tape: "#FFB069", ink: "#6E3A24" },
  grafito: { top: "#D8D0C4", face: "#9D9487", shade: "#554E46", side: "#81796D", tape: "#DBD1C4", ink: "#484139" },
} as const;

export function Caja({ id, finish, light }: { id: string; finish: Finish; light: number }) {
  const stock = STOCK[finish];
  const top = "M8 44 66 13l102 30-52 33Z";
  const front = "M8 44 116 76v80L8 120Z";
  const side = "M116 76l52-33v80l-52 33Z";
  return (
    <>
      <defs>
        <linearGradient id={`${id}-frente`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop stopColor={stock.top} />
          <stop offset=".58" stopColor={stock.face} />
          <stop offset="1" stopColor={stock.side} />
        </linearGradient>
        <linearGradient id={`${id}-costado`} x1="0%" y1="10%" x2="100%" y2="100%">
          <stop stopColor={stock.side} />
          <stop offset="1" stopColor={stock.shade} />
        </linearGradient>
        <linearGradient id={`${id}-tapa`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop stopColor="#FFF4DE" />
          <stop offset=".59" stopColor={stock.top} />
          <stop offset="1" stopColor={stock.face} />
        </linearGradient>
        <pattern id={`${id}-kraft`} width="5" height="7" patternUnits="userSpaceOnUse">
          <path d="M.4 2.9h2m1-1v1.4m-3 3.4 1-1.8" stroke={stock.ink} strokeWidth=".42" fill="none" opacity=".33" />
        </pattern>
      </defs>
      <path d={front} fill={`url(#${id}-frente)`} stroke={stock.shade} strokeWidth=".8" />
      <path d={side} fill={`url(#${id}-costado)`} stroke={stock.shade} strokeWidth=".8" />
      <path d={top} fill={`url(#${id}-tapa)`} stroke={stock.shade} strokeWidth=".75" />
      <path d={`${top}${front}${side}`} fill={`url(#${id}-kraft)`} opacity=".5" />
      <path d="M55 21l103 29-15 10L39 29Z" fill={stock.tape} opacity=".83" />
      <path d="m143 60 15-10v26l-15 10Z" fill={stock.tape} opacity=".73" />
      <path d="m12 47 104 31 50-32M116 78v73" stroke="#FFF3DA" strokeWidth="1.2" strokeOpacity={.44 + .4 * light} fill="none" />
      <path d="m13 116 103 35 49-31M66 14l100 29" stroke={stock.ink} strokeWidth=".7" strokeOpacity=".74" fill="none" />
      <path d="m19 70 42 13v26l-42-13Z" fill="#FFF1D7" stroke={stock.ink} strokeWidth=".8" />
      <path d="M23 76v13m2-12v13m5-11v13m3-12v13m5-12v13m2-12v13m5-11v13m3-12v13m2-12v13m6-11v13" stroke={stock.ink} strokeWidth="1.2" />
      <path d="m79 125 18 6m-16-7v-16l-4 4m4-4 3 6m10 12v-14l-4 4m4-4 3 6" stroke={stock.ink} strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity=".87" />
      <path d="m125 130 14-9m-14 13 9-6m10-20 14-9m-14 13 12-8" stroke={stock.ink} strokeWidth=".91" fill="none" opacity=".68" />
    </>
  );
}

export function Paquete({ kind, light }: { kind: CardKind; light: number }) {
  const complete = kind === "bundle";
  const variant = {
    digital: { finish: "natural", transform: "translate(20 5) scale(1.12)" },
    decoy: { finish: "sellado", transform: "translate(46 22) scale(.91 .98)" },
    bundle: { finish: "cobre", transform: "translate(7 39) scale(.99)" },
    competitor: { finish: "grafito", transform: "translate(213 10) scale(-1.09 1.09)" },
  } as const;

  return (
    <svg aria-hidden="true" viewBox="0 0 244 210" width="100%" height="100%" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs>
        <radialGradient id={`sombra-carton-${kind}`}>
          <stop stopColor="#463121" stopOpacity=".61" />
          <stop offset=".44" stopColor="#4F3829" stopOpacity=".42" />
          <stop offset="1" stopColor="#5C402B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="125" cy={complete ? 193 : 180} rx="102" ry="19" fill={`url(#sombra-carton-${kind})`} />
      {complete && (
        <>
          <path d="m83 162 58-12 80 21-38 13Z" fill="#593B2940" />
          <g transform="translate(87 4) scale(.82)"><Caja id="carton-secundario" finish="natural" light={light} /></g>
        </>
      )}
      <g transform={variant[kind].transform}>
        <Caja id={`carton-${kind}`} finish={variant[kind].finish} light={light} />
      </g>
    </svg>
  );
}
