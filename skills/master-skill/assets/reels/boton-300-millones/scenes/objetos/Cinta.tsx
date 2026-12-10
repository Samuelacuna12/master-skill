import type { FC } from "react";
import { CE } from "../CeKit";
import { mixValue } from "../ritmo";

type Props = { peel: number; opacity: number; gloss: number; textOpacity: number; form: number; press: number };

const tapeNoise = "repeating-linear-gradient(113deg, transparent 0 2px, #4d1c0d1f 3px 4px, transparent 5px 8px)";
const warningEdge = "repeating-linear-gradient(132deg,#2a140d 0 12px,transparent 13px 26px)";
const tornEdge = "polygon(0 4%, 89% 0, 91% 4%, 93% 0, 94% 6%, 96% 2%, 98% 6%, 100% 3%, 98% 27%, 100% 41%, 98% 65%, 100% 78%, 98% 95%, 78% 100%, 0 95%, 1% 74%, 0 55%, 1% 30%)";

export const Cinta: FC<Props> = ({ peel, opacity, gloss, textOpacity, form, press }) => {
  const lift = Math.min(1, peel * 1.3);
  const release = Math.max(0, peel - 0.66);
  const weave = 1 - form;
  const radius = 12 + form * 450;
  const tilt = (-5 - lift * 5) * weave - release * 36;
  const curl = Math.min(0.63, lift);
  const attached = Math.max(0, 1 - release * 1.64);
  const strain = press * 0.048 * weave;
  return (
    <div style={{
      position: "absolute", inset: `${10 - form * 66}% ${-5 + form * 21}%`,
      opacity: opacity * attached,
      transform: `translate3d(${-release * 1210}px,${press * 17 - release * 163}px,${66 - press * 55 + release * 123}px) rotateZ(${tilt}deg) scale(${1 + lift * 0.16 + strain},${1 - strain})`,
      transformStyle: "preserve-3d",
    }}>
      <div style={{
        position: "absolute", inset: "17% 0 9%", transform: `translate(${lift * 18}px,${18 + lift * 52}px)`,
        background: "#24110b", borderRadius: 12, filter: `blur(${12 + lift * 19}px)`, opacity: 0.64,
      }} />
      <div style={{
        position: "absolute", inset: 0, clipPath: tornEdge, borderRadius: radius, overflow: "hidden",
        background: `${tapeNoise}, radial-gradient(ellipse at ${mixValue(20, 86, gloss)}% 8%, #fff0bd 0%, #ff9b43 25%, ${CE.orange} 54%, #d74a0b 100%)`,
        boxShadow: "inset 0 4px 0 #ffe3a6, inset 0 -9px 0 #84250899, inset 0 -24px 38px #73330c75",
      }}>
        <div style={{ position: "absolute", inset: "9% 0 auto", height: 21, background: warningEdge, opacity: 0.79 * weave }} />
        <div style={{ position: "absolute", inset: "auto 0 9%", height: 21, background: warningEdge, opacity: 0.79 * weave }} />
        <div style={{
          position: "absolute", inset: "17% 10% 18%", display: "grid", placeItems: "center",
          opacity: textOpacity * weave, color: "#20110c", fontFamily: "Inter, sans-serif", fontSize: 132, fontWeight: 900,
          fontStyle: "italic", letterSpacing: "-0.085em", textShadow: "0 2px #ffdd8d", whiteSpace: "nowrap",
        }}>¿CUÁL?</div>
        <div style={{
          position: "absolute", inset: "0 0 0 auto", width: `${14 + lift * 37}%`,
          background: "linear-gradient(77deg,transparent 5%,#6c250b77 41%,#f9a05100 46%,#ffcf8288 70%,#7c2b10 100%)",
          opacity: (0.22 + lift * 0.44) * weave,
        }} />
      </div>
      <div style={{
        position: "absolute", right: "-1%", top: "17%", bottom: "15%", width: `${11 + 23 * curl}%`,
        clipPath: "polygon(3% 12%,96% 0,81% 36%,100% 84%,73% 100%,0 89%,11% 55%)",
        background: "linear-gradient(112deg,#7f2a0f 0%,#fd9855 26%,#ffd19b 48%,#f47527 58%,#823315 100%)",
        transformOrigin: "left center", transform: `translate3d(${curl * 40}px,${-curl * 29}px,${curl * 70}px) rotateY(${-curl * 86}deg) rotateZ(${-curl * 20}deg)`,
        opacity: curl * weave,
      }} />
    </div>
  );
};
