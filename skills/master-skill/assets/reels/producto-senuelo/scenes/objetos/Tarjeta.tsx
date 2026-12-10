import React from "react";
import { CE, bigNum, cardShadow } from "../CeKit";
import { clampUnit, lerp } from "../geometria";
import { Caballete, Filamentos, Fragmento, Moño, PAPER_CUT } from "./DetallesTarjeta";
import { Revista, type MagazineOffer } from "./Revista";
import { Paquete } from "./Paquete";

export type CardKind = MagazineOffer | "competitor";
export type CardSkin = "hook" | "experiment" | "store" | "plain";

export const CARD_WIDTH = 312;
export const CARD_HEIGHT = 476;
const TYPE_LEFT = 25;
const TITLE_TOP = 39;
const PRICE_TOP = 372;
const FACE_LABELS = {
  title: { x: TYPE_LEFT - CARD_WIDTH / 2, y: TITLE_TOP - CARD_HEIGHT / 2, width: 255, height: 35 },
  price: { x: TYPE_LEFT - CARD_WIDTH / 2, y: PRICE_TOP - CARD_HEIGHT / 2, width: 226, height: 64 },
} as const;
export { FACE_LABELS };

const CARD_RADIUS = 16;
const REGISTRATION = "repeating-linear-gradient(90deg,#73534165 0 1px,transparent 1px 4px,#73534158 4px 6px,transparent 6px 8px)";
const PAPER_GRAIN = "repeating-linear-gradient(99deg,#47271009 0 1px,transparent 1px 4px)";
const CORE_PAPER = "linear-gradient(153deg,#fffdf3 0%,#f1e9d9 56%,#d7c3a9 100%)";
const CORE_CHARCOAL = "linear-gradient(144deg,#4d443b,#2f2821 48%,#1b1713 92%)";
const CORE_CERAMIC = "linear-gradient(155deg,#fffdfa 0%,#f1ede3 58%,#dbd0bf 100%)";
const RULE = "#79593453";
const INK = "#241710";
const CARD_TYPE: React.CSSProperties = {
  fontFamily: "Inter, Arial, sans-serif",
  fontSize: 32,
  fontWeight: 760,
  letterSpacing: "-.055em",
  lineHeight: 1.01,
  color: INK,
};

const EXPERIMENT: Record<MagazineOffer, { label: string; price: string }> = {
  digital: { label: "Digital", price: "US$59" },
  decoy: { label: "Solo impresa", price: "US$125" },
  bundle: { label: "Impresa + digital", price: "US$125" },
};

const STORE: Record<CardKind, string> = {
  digital: "Sencillo",
  decoy: "Señuelo",
  bundle: "Completo",
  competitor: "Competencia",
};

type Props = {
  kind: CardKind;
  skin: CardSkin;
  light: number;
  fold: number;
  back: number;
  gift: number;
  web: number;
  peel: number;
  labelOpacity: number;
  priceOpacity: number;
  storeMix: number;
};

function Labels({ kind, skin, opacity, priceOpacity }: { kind: CardKind; skin: CardSkin; opacity: number; priceOpacity: number }) {
  const offer = skin === "experiment" && kind !== "competitor" ? EXPERIMENT[kind] : undefined;
  const label = offer?.label ?? (skin === "store" || kind === "competitor" ? STORE[kind] : "");
  const titleStyle: React.CSSProperties = { ...CARD_TYPE, position: "absolute", top: TITLE_TOP, left: TYPE_LEFT, right: TYPE_LEFT, opacity, whiteSpace: "nowrap" };
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {label && <div style={titleStyle}>{label}</div>}
      {!offer && skin === "store" && kind !== "competitor" && (
        <div style={{ ...CARD_TYPE, position: "absolute", left: TYPE_LEFT, top: PRICE_TOP, opacity: priceOpacity }}>
          Tu producto
        </div>
      )}
      {offer && (
        <div style={{ position: "absolute", left: TYPE_LEFT, right: TYPE_LEFT, top: PRICE_TOP - 12, opacity: priceOpacity, paddingTop: 12, borderTop: `1px solid ${RULE}`, ...bigNum(63, INK) }}>
          {offer.price}
        </div>
      )}
    </div>
  );
}

function Registro({ kind, store, metal }: { kind: CardKind; store: boolean; metal: boolean }) {
  const emphasized = kind === "bundle";
  const strips = metal ? "#E8A471A3" : CE.orangeDeep;
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 9, borderRadius: 10, pointerEvents: "none", border: `1px solid ${metal ? "#F7DAC040" : "#FFF9EEA3"}` }}>
      <div style={{ position: "absolute", top: 12, left: 14, height: 3, width: emphasized ? 66 : 35, background: strips, boxShadow: "0 1px 0 #fff4" }} />
      {store ? (
        <svg viewBox="0 0 26 26" width="26" height="26" style={{ position: "absolute", top: 22, right: 18 }}>
          <path d="M6 10h14l-1.3 10H7.3ZM10 10V9a3 3 0 016 0v1" fill="none" stroke="#6D5240" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <div style={{
          position: "absolute", bottom: 11, right: 14, width: emphasized ? 56 : 37, height: 5,
          background: REGISTRATION, opacity: metal ? .42 : 1,
        }} />
      )}
    </div>
  );
}

export function Tarjeta({ kind, skin, light, fold, back, gift, web, peel, labelOpacity, priceOpacity, storeMix }: Props) {
  const uncaptioned = skin === "hook" || skin === "plain";
  const store = skin === "store" || kind === "competitor";
  const product = kind === "competitor" ? 1 : storeMix;
  const split = kind === "decoy" && peel > 0;
  const metal = kind === "decoy" && uncaptioned;
  const accent = kind === "bundle" ? light : light * .37;
  const spread = fold * (1 - product);
  const unseat = clampUnit((spread - .5) / .5);
  const uncover = unseat * unseat * (3 - 2 * unseat);
  const plateOpacity = 1 - .86 * uncover;
  const imageTop = lerp(uncaptioned ? 39 : 92, 93, product);
  const imageBottom = lerp(uncaptioned ? 33 : 128, 109, product);
  const artInsets = `${imageTop}px ${lerp(15, 20, product)}px ${imageBottom}px`;
  const finish = metal ? CORE_CHARCOAL : store ? CORE_CERAMIC : CORE_PAPER;
  const orangeLight = `linear-gradient(149deg,rgba(255,203,156,${.28 * accent}) 7%,transparent 46%,rgba(255,117,37,${.53 * accent}) 100%)`;
  const backing = store
    ? "radial-gradient(ellipse at 42% 28%,#FFFFFF,#EEE7DA 65%,#D5C8B5)"
    : metal
      ? "radial-gradient(ellipse at 53% 38%,#7B6555,#4C3F35 66%,#2E251F)"
      : "radial-gradient(ellipse at 44% 33%,#FFF6E5,#DBCBB3 65%,#BFA98C)";

  return (
    <div style={{ position: "relative", width: CARD_WIDTH, height: CARD_HEIGHT, transformStyle: "preserve-3d" }}>
      <div style={{
        position: "absolute", inset: 0, borderRadius: CARD_RADIUS, transform: "translateZ(-2px)",
        clipPath: split ? PAPER_CUT : undefined, opacity: plateOpacity,
        background: "repeating-linear-gradient(92deg,#b88b62 0 2px,#f0c592 2px 4px)", boxShadow: cardShadow,
      }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: CARD_RADIUS, transformStyle: "preserve-3d", transform: "rotateY(180deg) translateZ(5px)", backfaceVisibility: "hidden" }}>
        <Caballete amount={back} />
      </div>
      <div style={{ position: "absolute", inset: 0, transform: "translateZ(6px)", backfaceVisibility: "hidden", transformStyle: "preserve-3d" }}>
        <div style={{ position: "absolute", inset: 0, clipPath: split ? PAPER_CUT : undefined }}>
          <div style={{
            position: "absolute", inset: 0, boxSizing: "border-box", borderRadius: CARD_RADIUS, opacity: plateOpacity,
            border: `2px solid ${metal ? "#9e9286" : "#fff7e7"}`, background: `${PAPER_GRAIN},${orangeLight},${finish}`,
            boxShadow: `inset 0 0 ${16 + 12 * light}px rgba(103,67,45,${.22 + .08 * light}), 0 0 ${18 + 34 * accent}px rgba(255,122,26,${.56 * accent}), ${cardShadow}`,
          }}>
            <Registro kind={kind} store={store} metal={metal} />
          </div>
          <div style={{ position: "absolute", inset: artInsets }}>
            <div style={{
              position: "absolute", inset: 0, borderRadius: 10, opacity: plateOpacity,
              border: `1px solid ${metal ? "#EAD3B948" : RULE}`, background: backing,
              boxShadow: "0 1px 0 #FFF8E7A1 inset,0 -2px 5px #4D362624 inset",
            }} />
            {kind !== "competitor" && product < 1 && (
              <div style={{
                position: "absolute", inset: 0, opacity: 1 - product,
                transformOrigin: "48% 55%",
                transform: `translate(${spread * -12}px,${spread * 12}px) scale(${1 + spread * 0.27})`,
              }}>
                <Revista kind={kind} fold={fold} light={light} uncover={uncover} />
              </div>
            )}
            {product > 0 && <div style={{ position: "absolute", inset: 0, opacity: product }}><Paquete kind={kind} light={light} /></div>}
          </div>
          {!uncaptioned && <Labels kind={kind} skin={skin} opacity={labelOpacity} priceOpacity={priceOpacity} />}
        </div>
        {kind === "decoy" && web > 0 && <Filamentos amount={web} />}
        {split && <Fragmento peel={peel} />}
        {kind === "bundle" && gift > 0 && <Moño gift={gift} />}
      </div>
    </div>
  );
}
