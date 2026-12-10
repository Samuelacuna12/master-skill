import type { FC } from "react";
import { CE } from "../CeKit";

const screws = [6.2, 14, 86, 93.8];
const vents = Array.from({ length: 18 }, (_, index) => 14.2 + index * 4.2);
const ribs = "repeating-linear-gradient(0deg,#ffffff04 0 1px,#0a070659 1px 4px,transparent 4px 9px)";

type Props = { radius: number; press: number; light: number; focused: number; sweep: number };

export const Chasis: FC<Props> = ({ radius, press, light, focused, sweep }) => {
  const shine = 0.18 + light * (0.25 + focused * 0.19);
  const screwSize = 16 + focused * 12;
  return (
    <>
      <div style={{
        position: "absolute", inset: "59% -10% -91%", borderRadius: "8% 10% 25% 25%",
        transform: "translateZ(-158px) rotateX(-12deg)",
        background: `${ribs}, radial-gradient(ellipse at ${sweep}% 4%, #7b442a 0%, #3c241a 19%, #1d1512 50%, ${CE.bg} 80%)`,
        boxShadow: "inset 0 3px 0 #8b51336b",
        maskImage: "linear-gradient(#000 25%,#000b 55%,transparent 95%)",
      }} />
      <div style={{
        position: "absolute", inset: "4% -6% -23%", borderRadius: radius + 29,
        transform: "translateZ(-66px)",
        background: `${ribs}, linear-gradient(176deg, #674839 0%, #2e221e 11%, #201916 29%, #0e0c0b 65%, #291a14 82%, #17110e 98%)`,
        boxShadow: "0 40px 65px #070504cf, inset 0 3px #eb9f675e, inset 0 -4px #73482c88",
        border: "2px solid #8b665045",
      }}>
        <div style={{
          position: "absolute", inset: "57% 9% 9%", borderRadius: "0 0 36px 36px",
          border: "1px solid #b4795147", borderTop: 0,
          background: "linear-gradient(180deg,#1e171444,#0a0807b8 82%,#221912)",
        }}>
          {vents.map((left) => (
            <div key={left} style={{
              position: "absolute", left: `${left}%`, width: "2.25%", top: "38%", bottom: "13%",
              borderRadius: 3, transform: "skewX(-12deg)",
              background: "linear-gradient(116deg,#080605 24%,#17110c 64%,#9c66415e)",
              boxShadow: "0 -1px #0a0908, 0 1px #9665484d",
            }} />
          ))}
        </div>
        {screws.map((left) => (
          <div key={left} style={{
            position: "absolute", left: `${left}%`, bottom: "12%", width: screwSize, height: screwSize,
            borderRadius: "50%", border: "2px solid #21150f",
            background: "linear-gradient(136deg,#cea685,#725745 43%,#32241d 54%,#976348)",
            boxShadow: "0 1px 2px #ffe7bf63, inset 0 0 2px #221104",
          }}>
            <div style={{
              position: "absolute", inset: "42% 15%", transform: "rotate(-37deg)", background: "#2e190d", borderRadius: 1,
            }} />
          </div>
        ))}
      </div>
      <div style={{
        position: "absolute", inset: "3% -2% -12%", borderRadius: radius + 13, transform: "translateZ(-30px)",
        background: "linear-gradient(#29211c,#0d0a09 55%,#120e0c 75%,#5e4333 87%,#170e09)",
        boxShadow: "0 17px 29px #100906ab, inset 0 0 0 2px #d2a68759",
      }} />
      <div style={{
        position: "absolute", inset: "3% 0 -7%", borderRadius: radius + 7,
        transform: `translate3d(0,${press * 17}px,${42 - press * 54}px)`,
        background: `${ribs}, linear-gradient(180deg,#c39b7c,#524133 14%,#201815 50%,#29201d 78%,#684334 89%,#3c241c)`,
        boxShadow: `0 ${9 + press * 8}px 25px #140b08c9, 0 1px ${13 + 23 * light}px rgb(255 109 30 / ${shine * 0.58})`,
      }}>
        <div style={{
          position: "absolute", inset: "79% 2.5% auto", height: 4, borderRadius: 4,
          background: `radial-gradient(ellipse at ${sweep}% 50%, #ffe3b7 1%, #fb974d 21%, #62351f 57%, transparent 88%)`,
          opacity: shine, boxShadow: "0 0 9px #ef863359",
        }} />
      </div>
    </>
  );
};
