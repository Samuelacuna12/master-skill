import React from "react";
import { CE } from "../CeKit";

const DIAMETRO = 150;
const ESPESOR = 15;
const estrias = Array.from({ length: ESPESOR }, (_, index) => index - (ESPESOR - 1) / 2);

const Grabado: React.FC = () => (
  <svg aria-hidden="true" width={DIAMETRO} height={DIAMETRO} viewBox="0 0 150 150" style={{ position: "absolute", left: 0, top: 0 }}>
    <circle cx="75" cy="75" r="67" fill="none" stroke="#FFF0CD" strokeOpacity=".75" />
    <circle cx="75" cy="75" r="58" fill="none" stroke="#713D20" strokeWidth="2" />
    <circle cx="75" cy="75" r="62" fill="none" stroke="#864421" strokeWidth="2.5" strokeDasharray="2 3.65" />
    <path d="M75 35c9 17 23 31 40 40-17 9-31 23-40 40-9-17-23-31-40-40 17-9 31-23 40-40Zm0 20c5 9 11 15 20 20-9 5-15 11-20 20-5-9-11-15-20-20 9-5 15-11 20-20Z"
      fill="#B56B3B" fillRule="evenodd" stroke="#884927" strokeWidth="3" />
    <path d="M75 39c9 16 22 29 38 37M39 76c16 9 29 22 36 36m-18-37c8 5 14 11 18 18m1-37c4 7 10 14 18 18"
      fill="none" stroke="#FBE0B3" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const Moneda: React.FC<{ giro?: number }> = ({ giro = 0 }) => (
  <div style={{ width: DIAMETRO, height: DIAMETRO, position: "relative", perspective: 550 }}>
    <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateZ(${-16 + 38 * giro}deg) rotateY(${360 * giro + 15}deg)` }}>
      {estrias.map((z, index) => (
        <div key={z} style={{
          position: "absolute", inset: 1, borderRadius: "50%", border: `1px solid ${index % 3 === 0 ? "#DD9A60" : "#70391D"}`,
          background: "#8C4E2A", transform: `translateZ(${z}px)`,
        }} />
      ))}
      {[1, -1].map((cara) => (
        <div key={cara} style={{
          position: "absolute", inset: 0, borderRadius: "50%", transform: `rotateY(${cara === 1 ? 0 : 180}deg) translateZ(${ESPESOR / 2}px)`,
          backfaceVisibility: "hidden", background: "radial-gradient(ellipse at 34% 26%, #FFE0AB, #CB8F55 45%, #905022 75%, #DC965B)",
          boxShadow: `inset 0 0 0 2px #D9A575, inset 0 0 24px #AC633C, 0 0 34px ${CE.orangeSoft}`,
        }}><Grabado /></div>
      ))}
    </div>
  </div>
);
