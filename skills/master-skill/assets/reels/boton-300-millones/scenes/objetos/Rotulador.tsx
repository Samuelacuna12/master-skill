import type { FC } from "react";
import { CE } from "../CeKit";

const FROM = "Registrarme";
const TO = " Continuar ";
const FONT_SIZE = 148;
const indexes = Array.from({ length: FROM.length }, (_, index) => index);
const intervals = [0, .065, .13, .21, .29, .36, .42, .49, .57, .64, .70] as const;

type FlapProps = {
  character: string;
  upper: boolean;
  dark: boolean;
  angle?: number;
};

const Flap: FC<FlapProps> = ({ character, upper, dark, angle }) => {
  const hinged = angle !== undefined;
  return (
    <div style={{
      position: "absolute", inset: upper ? "0 0 50%" : "50% 0 0",
      borderRadius: upper ? "8px 8px 1px 1px" : "1px 1px 8px 8px",
      overflow: "hidden", transformOrigin: upper ? "center bottom" : "center top",
      transform: hinged ? `rotateX(${angle}deg) translateZ(2px)` : undefined,
      zIndex: hinged ? 2 : 1,
      color: dark ? CE.paper : "#21130c",
      background: dark
        ? "linear-gradient(166deg,#392a21 0%,#27201c 38%,#181310 96%)"
        : "linear-gradient(160deg,#ffd09c 0%,#ffa34f 47%,#ed6f23 100%)",
      boxShadow: dark ? "inset 0 1px #ecb08659" : "inset 0 1px #fff5cd",
    }}>
      <div style={{
        position: "absolute", left: 0, right: 0, top: upper ? 0 : "-100%",
        height: "200%",
        fontFamily: "Inter, sans-serif", fontSize: FONT_SIZE, fontWeight: 900, lineHeight: 1,
        textShadow: dark ? "0 2px #7c5a44" : "0 2px #ffc28a",
      }}>
        <span style={{
          position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,calc(-50% - 4px)) scaleX(.61)",
        }}>{character}</span>
      </div>
    </div>
  );
};

export const Rotulador: FC<{ amount: number; opacity: number; shine: number }> = ({ amount, opacity, shine }) => {
  if (opacity === 0) return null;
  return (
    <div aria-label={amount > .5 ? TO.trim() : FROM} style={{
      position: "absolute", inset: "10% 5.5%", display: "flex", alignItems: "stretch",
      justifyContent: "center", gap: 3, opacity,
      background: "#100c0a", padding: "9px 10px",
      borderRadius: 18, boxShadow: `0 0 0 2px #d6a17a84,inset 0 6px 18px #0d0a09,0 15px 27px #0d090780,0 0 ${9 + amount * shine * 24}px #ff7a1a77`,
    }}>
      {indexes.map((index) => {
        const delay = intervals[index];
        const p = Math.max(0, Math.min(1, (amount - delay) / (.42 - delay * .2)));
        return (
          <div key={index} style={{
            position: "relative", flex: "1 1 0", minWidth: 0,
            borderRadius: 8, perspective: 410, background: "#170f0b",
            boxShadow: "0 2px 3px #100705",
          }}>
            <Flap character={TO[index]} upper dark={false} />
            <Flap character={p === 1 ? TO[index] : FROM[index]} upper={false} dark={p !== 1} />
            {p < .5 && <Flap character={FROM[index]} upper dark angle={-p * 180} />}
            {p >= .5 && p < 1 && <Flap character={TO[index]} upper={false} dark={false} angle={(1 - p) * 180} />}
            <div style={{
              position: "absolute", zIndex: 3, height: 3, inset: "calc(50% - 1px) -1px auto",
              background: "#110b09c7", boxShadow: "0 1px #e9a46c44",
            }} />
          </div>
        );
      })}
    </div>
  );
};
