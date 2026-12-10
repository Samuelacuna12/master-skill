import type { CSSProperties } from "react";
import { CE } from "../CeKit";

export type MagazineOffer = "digital" | "decoy" | "bundle";

const PAPER_GRAIN = "repeating-linear-gradient(101deg,#56342415 0 1px,transparent 1px 4px)";
const PAGE_EDGE = "repeating-linear-gradient(0deg,#f9ebd6 0 1px,#b9a48d 1px 2px,#ddccb5 2px 3px)";
const FOLIOS = [0, 1, 2] as const;
type Folio = (typeof FOLIOS)[number];

function Fotograbado({ id }: { id: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 160 169" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ display: "block" }}>
      <defs>
        <linearGradient id={`${id}-dia`} x1="0%" y1="13%" x2="90%" y2="100%">
          <stop stopColor="#D9CDB9" />
          <stop offset=".59" stopColor="#F7E8D2" />
          <stop offset="1" stopColor="#9D7F66" />
        </linearGradient>
        <linearGradient id={`${id}-hormigon`} x1="0%" y1="20%" x2="100%" y2="100%">
          <stop stopColor="#FFEDD2" />
          <stop offset=".62" stopColor="#D1B398" />
          <stop offset="1" stopColor="#95735C" />
        </linearGradient>
        <pattern id={`${id}-trama`} width="2.5" height="2.5" patternUnits="userSpaceOnUse">
          <circle cx=".7" cy=".7" r=".43" fill="#38251D" fillOpacity=".43" />
        </pattern>
      </defs>
      <path d="M0 0h160v169H0z" fill={`url(#${id}-dia)`} />
      <path d="M0 123 45 110 88 112 160 74v95H0z" fill="#A48972" />
      <path d="m0 148 83-27 77 10v38H0z" fill="#755A4A" />
      <path d="M0 158 79 133l81-1v37H0z" fill="#C3A88C" />
      <path d="m18 113 7-66 62-24 11 72-10 28z" fill="#8C6C57" />
      <path d="m25 47 62-24 37 12-58 24z" fill="#F7DEC1" />
      <path d="m66 59 58-24v74l-58 24z" fill={`url(#${id}-hormigon)`} />
      <path d="m18 113 7-66 41 12v74z" fill="#745644" />
      <path d="m34 65 7 2v42l-7-2zm13 5 7 3v42l-7-3z" fill="#392C26" />
      <path d="m76 66 35-15v52l-35 16z" fill="#44322B" />
      <path d="m85 70 26-11v44l-26 13z" fill="#2C211D" />
      <path d="m105 65 8-4v34l-8 4z" fill={CE.orange} />
      <path d="m75 117 36-15 25 5-39 17z" fill="#E5C6A6" />
      <path d="m72 123 39-17 25 4-39 18z" fill="#BC9C7F" />
      <path d="m69 129 42-19 25 4-39 20z" fill="#E8C9AA" />
      <path d="m67 136 44-21 25 3-40 22z" fill="#AA8B74" />
      <path d="m17 113 49 19m0-74 58-23M62 54l59-25" fill="none" stroke="#FFFAE6" strokeOpacity=".58" />
      <path d="M0 0h160v169H0z" fill={`url(#${id}-trama)`} opacity=".68" />
    </svg>
  );
}

function Portada({ id, light }: { id: string; light: number }) {
  return (
    <div style={{
      position: "absolute", inset: 0, overflow: "hidden", background: `${PAPER_GRAIN},#F4E9D7`,
    }}>
      <div style={{ position: "absolute", inset: "7% 8% auto", height: "10%", borderTop: "2px solid #38271F" }}>
        <div style={{ position: "absolute", top: "31%", left: 0, width: "28%", height: "41%", background: CE.orangeDeep }} />
        <div style={{ position: "absolute", top: "31%", right: 0, width: "30%", height: "19%", background: "#AD9681" }} />
      </div>
      <div style={{ position: "absolute", inset: "19% 8% 13%", overflow: "hidden" }}>
        <Fotograbado id={id} />
      </div>
      <div style={{ position: "absolute", inset: "91% 8% 5%", background: "linear-gradient(90deg,#30231A 35%,transparent 35% 41%,#AC9380 41% 69%,transparent 69%)" }} />
      <div style={{ position: "absolute", inset: 0, opacity: .32 + light * .42, background: "linear-gradient(116deg,#fff1d071,transparent 41%,#fff7e02e 48%,transparent 68%)" }} />
    </div>
  );
}

function Pagina({ id, lado }: { id: string; lado: Folio }) {
  const par = lado !== 1;
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: `${PAPER_GRAIN},#FFF0DA` }}>
      <div style={{ position: "absolute", inset: "10% 10% auto 13%", height: "5%", background: "linear-gradient(90deg,#2F231E 59%,transparent 59%)", borderTop: "1px solid #8D7563" }} />
      <div style={{ position: "absolute", top: "22%", left: "13%", right: par ? "10%" : "44%", height: par ? "34%" : "49%", overflow: "hidden" }}>
        <Fotograbado id={id} />
      </div>
      <div style={{ position: "absolute", left: par ? "13%" : "63%", right: "10%", top: par ? "63%" : "22%", bottom: "12%", columns: par ? 2 : 1, columnGap: 5 }}>
        {FOLIOS.map((index) => (
          <div key={index} style={{ height: 16 + 3 * index, marginBottom: 3, background: "repeating-linear-gradient(180deg,#735B4C65 0 1px,transparent 1px 4px)" }} />
        ))}
      </div>
      <div style={{ position: "absolute", inset: "auto 10% 5% 13%", height: 1, background: "#8D7563" }} />
    </div>
  );
}

function Lector({ id, light, bundled, uncover }: { id: string; light: number; bundled: boolean; uncover: number }) {
  return (
    <div style={{
      position: "absolute", left: bundled ? `${56 + uncover * 8}%` : "17%", top: bundled ? `${22 + uncover * 5}%` : "3%",
      width: bundled ? "41%" : "66%", height: bundled ? "72%" : "91%", minWidth: 0,
      transform: `translateZ(${35 + uncover * 24}px) rotate(${bundled ? 10 + uncover * 3 : 4}deg)`, borderRadius: 14,
      border: "1px solid #877A6C", boxSizing: "border-box", overflow: "hidden",
      background: "linear-gradient(140deg,#726358 0%,#302923 31%,#15110E 61%,#66564A 100%)",
      boxShadow: "1px 0 0 #C7B6A4 inset,1px 2px 1px #211A17,4px 3px 0 #423229,8px 17px 17px #2C190F78",
    }}>
      <div style={{ position: "absolute", inset: "3px 4px 4px 3px", borderRadius: 10, background: "#100D0B", boxShadow: "0 0 0 1px #050403 inset" }} />
      <div style={{ position: "absolute", inset: "14px 8px 14px", overflow: "hidden", borderRadius: 4, background: "#271F1A" }}>
        <div style={{ position: "absolute", inset: "8% 0 10%", boxShadow: "0 0 0 1px #A1856C" }}><Portada id={id} light={light} /></div>
        <svg aria-hidden="true" viewBox="0 0 120 10" preserveAspectRatio="none" width="100%" height="8%" style={{ position: "absolute", top: 0, left: 0 }}>
          <path d="M8 5h21M92 4h4m5 0h4m5 0h4" stroke="#F2E1CE" strokeWidth="1.05" strokeLinecap="round" />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 120 13" preserveAspectRatio="none" width="100%" height="10%" style={{ position: "absolute", bottom: 0, left: 0 }}>
          <path d="M9 4h102" stroke="#F3D6BB" strokeOpacity=".33" />
          <path d="M9 4h38" stroke={CE.orange} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="47" cy="4" r="2" fill="#FFD3AF" />
          <path d="m12 8-3 2 3 2m96-4 3 2-3 2M53 10h14" stroke="#F6E4CF" strokeWidth="1" strokeLinecap="round" fill="none" />
        </svg>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: .5 + light * .3, background: "linear-gradient(115deg,#E5D1BB35 0%,transparent 28%,#FFF0DA17 34%,transparent 60%)" }} />
      </div>
      <div style={{ position: "absolute", top: 6, left: "calc(50% - 2px)", width: 4, height: 4, borderRadius: 4, background: "#776257", boxShadow: "0 0 0 1px #332922" }} />
      <div style={{ position: "absolute", bottom: 7, left: "36%", right: "36%", height: 2, borderRadius: 2, background: "#AFA195" }} />
    </div>
  );
}

function Impresa({ id, fold, light, bundled, uncover }: {
  id: string;
  fold: number;
  light: number;
  bundled: boolean;
  uncover: number;
}) {
  const leafFace: CSSProperties = { position: "absolute", inset: 0, borderRadius: "1px 3px 3px 1px", backfaceVisibility: "hidden", overflow: "hidden" };
  return (
    <div style={{
      position: "absolute", left: bundled ? `${7 - uncover * 5}%` : "16%", top: bundled ? "10%" : "5%",
      width: bundled ? "56%" : "69%", height: bundled ? "79%" : "86%",
      transform: `translateZ(${-12 * uncover}px) rotate(${bundled ? -13 + uncover * 5 : -5}deg) rotateY(${-8 * fold}deg)`, transformStyle: "preserve-3d",
    }}>
      <div style={{
        position: "absolute", inset: "2px -6px -7px 0", borderRadius: "2px 6px 5px 2px", background: PAGE_EDGE,
        borderRight: "1px solid #A68D74", boxShadow: "0 14px 22px #291A126e, 2px 3px 0 #664A38",
      }} />
      <Pagina id={`${id}-papel-base`} lado={1} />
      {FOLIOS.map((index) => (
        <div key={index} style={{
          position: "absolute", inset: `${index + 1}px ${-index}px ${-index}px ${index + 1}px`,
          boxShadow: "2px 2px 0 #AA917B", transformOrigin: "0 50%", transformStyle: "preserve-3d",
          transform: `rotateY(${-fold * (22 + index * 28)}deg) translateZ(${index + 1}px)`,
        }}>
          <div style={leafFace}><Pagina id={`${id}-pagina-${index}`} lado={index} /></div>
          {index === 2 && <div style={{ ...leafFace, transform: "rotateY(180deg)" }}><Pagina id={`${id}-retirada`} lado={1} /></div>}
        </div>
      ))}
      <div style={{
        position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: "0 50%",
        transform: `rotateY(${-fold * 138}deg) translateZ(5px)`,
      }}>
        <div style={{ ...leafFace, boxShadow: "1px 1px 0 #6D4833", outline: "1px solid #BB9777" }}>
          <Portada id={`${id}-papel`} light={light} />
          <div style={{ position: "absolute", inset: "0 auto 0 0", width: 7, background: "linear-gradient(90deg,#36251DCC,#5A3D2855,transparent)" }} />
        </div>
        <div style={{ ...leafFace, transform: "rotateY(180deg)" }}><Pagina id={`${id}-reverso`} lado={0} /></div>
      </div>
    </div>
  );
}

export function Revista({ kind, fold, light, uncover }: {
  kind: MagazineOffer;
  fold: number;
  light: number;
  uncover: number;
}) {
  const bundled = kind === "bundle";
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, perspective: 520, perspectiveOrigin: "50% 47%" }}>
      <div style={{ position: "absolute", inset: "4% 0 2%", transformStyle: "preserve-3d" }}>
        {kind !== "digital" && <Impresa id={`revista-${kind}`} fold={fold} light={light} bundled={bundled} uncover={uncover} />}
        {kind !== "decoy" && <Lector id={`lector-${kind}`} light={light} bundled={bundled} uncover={uncover} />}
      </div>
    </div>
  );
}
