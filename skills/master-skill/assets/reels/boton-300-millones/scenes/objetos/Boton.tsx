import type { CSSProperties, FC } from "react";
import { ease, prog } from "../../../../src/engine";
import { CE } from "../CeKit";
import { CAMERA_DEPTH, type Mundo } from "../mundo";
import { mixValue } from "../ritmo";
import { Chasis } from "./Chasis";
import { Cinta } from "./Cinta";
import { Cronometro } from "./Cronometro";
import { Rotulador } from "./Rotulador";

type Props = Pick<Mundo,
  "x" | "y" | "width" | "scale" | "tilt" | "yaw" | "roll" | "peel" | "clock" | "press" | "fill" |
  "glow" | "blur" | "clockHand" | "tunnel" | "registerLabel" | "continueLabel" | "flip" | "payLabel">;

const brushed = "repeating-linear-gradient(178deg,#fff8de0a 0 1px,#0e09070d 1px 3px,transparent 3px 6px)";
const FACE = { position: "absolute", inset: 0 } as const;

export const Boton: FC<Props> = (props) => {
  const { x, y, width, scale, tilt, yaw, roll, peel, clock, press, fill, glow, blur,
    clockHand, tunnel, registerLabel, continueLabel, flip, payLabel } = props;
  const profile = prog(y, 1280, 275, ease.inOut) * (1 - clock);
  const dock = prog(y, 1320, 222, ease.inOut) * (1 - prog(clock, .12, .54, ease.inOut));
  const focused = 1 - profile;
  const capDepth = 63 - press * 54;
  const faceHeight = mixValue(393 - payLabel * 96, 189, profile);
  const radius = 55 + clock * 103 - profile * 14;
  const sweep = 28 + fill * 53;
  const paper = Math.max(payLabel, registerLabel) * (1 - continueLabel);
  const hardware = (1 - clock) ** 1.6;
  const readable = 1 - prog(y, 1265, 119, ease.inOut);
  const enamel = (0.2 + glow * 0.61) * focused;
  const vertical = y + profile * 34 + dock * 620;
  const span = width * mixValue(1, 0.72, profile);
  const drift = profile * (Math.sin(fill * Math.PI * 2) * 122 + yaw * 2.05);
  const pitch = tilt + profile * (10 + fill * 10);
  if (dock === 1) return null;
  const pose: CSSProperties = {
    position: "absolute", left: x + drift, top: vertical, width: span, height: faceHeight,
    transform: `perspective(${CAMERA_DEPTH}px) translate(-50%,-50%) rotateZ(${roll}deg) rotateX(${pitch}deg) rotateY(${yaw}deg) scale(${scale})`,
    transformStyle: "preserve-3d",
  };
  const focus = blur > 0.1 ? `blur(${blur}px)` : undefined;
  const aperture = prog(tunnel, .02, .14, ease.inOut);
  return (
    <div style={{ ...FACE, pointerEvents: "none" }}>
      <div style={{ ...FACE, filter: focus }}>
        <div style={pose}>
          <div style={{ ...FACE, transformStyle: "preserve-3d", opacity: hardware }}>
            <Chasis radius={radius} press={press} light={glow} focused={focused} sweep={sweep} />
            <div style={{
              ...FACE, borderRadius: radius, transform: `translate3d(0,${press * 17}px,${capDepth}px)`, overflow: "hidden",
              background: `${brushed}, radial-gradient(ellipse at ${sweep}% -3%,#4c3930 0%,#2d221e 37%,#191513 70%,#110e0d)`,
              border: "2px solid #82604d",
              boxShadow: "inset 0 5px 7px #e3b28c48,inset 0 -13px 21px #0f0a08ad,inset 0 0 0 10px #100b0899",
            }}>
              <div style={{
                ...FACE, opacity: enamel,
                background: `${brushed},radial-gradient(ellipse at ${sweep}% 4%,#f5b278,#c45521 44%,#542e1b 86%)`,
              }} />
              <div style={{
                ...FACE, opacity: paper,
                background: `${brushed},linear-gradient(169deg,#fff8e7,#f3e6d3 57%,#c8a381)`,
                boxShadow: "inset 0 0 0 9px #a84f1a27,inset 0 8px #fff5e7",
              }} />
              <div style={{
                position: "absolute", inset: "7.5% 3.25%", borderRadius: radius - 12,
                border: "2px solid #f3c4a653", boxShadow: "0 0 0 1px #100a084d",
              }} />
              <div style={{
                position: "absolute", top: "6%", left: "9%", right: "9%", height: 5,
                background: `radial-gradient(ellipse at ${sweep}% 50%,#fff0c5,#ff994b 21%,#8d4f31 39%,transparent 67%)`,
                opacity: 0.27 + glow * 0.64,
              }} />
              <div style={{
                position: "absolute", inset: "26% 16%", display: "grid", placeItems: "center",
                color: "#271b15", fontFamily: "Inter, sans-serif", fontWeight: 850,
                fontSize: 76, letterSpacing: "-0.05em", opacity: paper, whiteSpace: "nowrap",
              }}>{payLabel > registerLabel ? "Pagar" : "Registrarme"}</div>
              <Rotulador amount={flip} opacity={continueLabel} shine={glow} />
              <div style={{
                ...FACE,
                background: `linear-gradient(112deg, transparent ${sweep - 20}%, #fff2ca46 ${sweep}%, transparent ${sweep + 17}%)`,
                opacity: glow * (0.23 + focused * 0.40), pointerEvents: "none",
              }} />
            </div>
          </div>
          <Cinta peel={peel} opacity={(1 - clock) ** 0.82 * (1 - payLabel) * (1 - profile * 0.94)}
            gloss={fill} textOpacity={readable} form={clock} press={press} />
        </div>
      </div>
      {clock > 0 && (
        <div style={{
          ...FACE, filter: focus,
          maskImage: `linear-gradient(rgb(0 0 0 / ${1 - aperture}) 496px,#000 564px)`,
        }}>
          <div style={pose}><Cronometro form={clock} advance={tunnel} angle={clockHand} light={glow} /></div>
        </div>
      )}
    </div>
  );
};
