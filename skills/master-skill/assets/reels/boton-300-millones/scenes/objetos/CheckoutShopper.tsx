import type { CSSProperties } from "react";
import { CE } from "../CeKit";

type Vestuario = "camisa" | "chaqueta" | "buzo";

type ShopperProps = {
  id: string;
  light: number;
  step?: number;
  gesture?: number;
  stance?: number;
  phone?: number;
  pose?: Vestuario;
  mirrored?: boolean;
  style?: CSSProperties;
};

const WIDTH = 370;
const HEIGHT = 670;
const SHOES = "#191513";
const CLOTH = {
  camisa: { upper: "#514542", fold: "#71645c", seam: "#5d4940" },
  chaqueta: { upper: "#302b29", fold: "#574842", seam: "#423731" },
  buzo: { upper: "#554b43", fold: "#746452", seam: "#504738" },
} satisfies Record<Vestuario, { upper: string; fold: string; seam: string }>;
const HAIRLINE: Record<Vestuario, string> = {
  camisa: "M121 95c-9-13-8-32-5-45 5-21 21-39 43-46 24-8 49-5 67 6 12 8 18 23 18 38l-18-7-13 6-34 1-20 13-10 25-14 12-4 15Z",
  chaqueta: "M119 99C105 62 121 24 148 12c27-14 64-12 82 8 12 12 16 25 15 37-8-3-15-7-22-14-15 14-36 12-58 24l-6 27-12 10-9 23Z",
  buzo: "M119 111c-14-13-9-29-10-40-10-15-3-28 6-34 1-14 6-24 24-28 10-11 21-14 36-8 12-5 23-1 32 4 17 1 28 8 31 19 12 6 18 18 11 31l-20-8-18 8-28 6-17 27-15 7-12 29Z",
};

export function Shopper({
  id, light, step = 0, gesture = 0, stance = 0, phone = 0, pose = "chaqueta", mirrored = false, style,
}: ShopperProps) {
  const coat = `${id}-coat`;
  const trousers = `${id}-trousers`;
  const skin = `${id}-skin`;
  const trim = `${id}-trim`;
  const hair = `${id}-hair`;
  const fabric = `${id}-fabric`;
  const cloth = CLOTH[pose];
  const cycle = Math.sin(step * Math.PI * 2);
  const bounce = Math.cos(step * Math.PI * 4) * 3.2;
  const stride = cycle * (1 - gesture * .52) + stance * .55;
  const reach = gesture * (63 + cycle * 4);
  const rim = 1.1 + 2.4 * light;
  const page = `url(#${coat})`;
  const outline = `url(#${trim})`;
  const complexion = `url(#${skin})`;
  const pantLeg = `url(#${trousers})`;
  return (
    <svg aria-hidden viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      style={{ display: "block", width: WIDTH, height: HEIGHT, overflow: "visible", ...style }}>
      <defs>
        <linearGradient id={coat} x1="0" y1=".1" x2=".86" y2=".84">
          <stop stopColor="#b0866b" />
          <stop offset=".14" stopColor={cloth.fold} />
          <stop offset=".49" stopColor={cloth.upper} />
          <stop offset=".74" stopColor="#251e1b" />
          <stop offset="1" stopColor={CE.bg} />
        </linearGradient>
        <linearGradient id={trousers} x1=".1" x2=".94" y2=".7">
          <stop stopColor="#927766" />
          <stop offset=".29" stopColor="#50443d" />
          <stop offset=".73" stopColor="#2b211e" />
          <stop offset="1" stopColor="#151010" />
        </linearGradient>
        <radialGradient id={skin} cx=".16" cy=".2" r=".87">
          <stop stopColor="#d5a37e" />
          <stop offset=".32" stopColor="#95654d" />
          <stop offset=".73" stopColor="#55382e" />
          <stop offset="1" stopColor="#2d201a" />
        </radialGradient>
        <linearGradient id={trim} x1="0" y1=".18" x2="1" y2=".61">
          <stop stopColor="#ffd5a4" stopOpacity={.29 + .71 * light} />
          <stop offset=".39" stopColor="#ba835c" stopOpacity={.22 + light * .58} />
          <stop offset=".69" stopColor="#9a6a52" stopOpacity={.22 + light * .48} />
          <stop offset="1" stopColor="#ef9f69" stopOpacity={.22 + light * .62} />
        </linearGradient>
        <linearGradient id={hair} x1=".06" x2=".93" y1=".1" y2="1">
          <stop stopColor="#695044" />
          <stop offset=".28" stopColor="#433229" />
          <stop offset="1" stopColor="#191416" />
        </linearGradient>
        <pattern id={fabric} width="6" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 1 6 4m-6 0 6-3" stroke="#c7a890" strokeWidth=".53" opacity=".21" />
        </pattern>
      </defs>
      <ellipse cx="181" cy="619" rx={108 + 11 * Math.abs(stride)} ry="27" fill={CE.bg} opacity=".8" />
      <ellipse cx="184" cy="624" rx="126" ry="29" fill={CE.orange} opacity={.115 * light} />
      <g transform={mirrored ? `translate(${WIDTH} 0) scale(-1 1)` : undefined}>
        <g transform={`translate(0 ${bounce}) rotate(${stance * 9} 175 575)`}>
          <g transform={`rotate(${-stride * 10 + gesture * 4} 202 418)`}>
            <path d="M182 399c18-10 52-5 69 9l-1 78-19 105-45 3-3-101-13-63Z"
              fill={pantLeg} stroke={outline} strokeWidth={rim} />
            <path d="M194 450c15 25 12 66 3 108l2 26m38-97-15 14"
              fill="none" stroke="#c2987b" strokeWidth="3" opacity=".19" />
            <path d="M185 585c11 6 28 5 42 2l13 12 32 3c8 4 15 12 10 18h-98l-4-16Z"
              fill={SHOES} stroke={outline} strokeWidth={rim} />
            <path d="M183 614h99m-55-21 15 9m-25-5 12 8" stroke="#9d7862" strokeWidth="2" opacity=".59" />
          </g>
          <g transform={`rotate(${stride * 12 - gesture * 3} 151 415)`}>
            <path d="M114 407c18-12 43-11 77-10l-17 88-18 43-10 69-49-6 4-92c-5-27 4-60 13-92Z"
              fill={pantLeg} stroke={outline} strokeWidth={rim} />
            <path d="M122 428c-9 48-16 101-14 145m46-103-22 27m41-8-27 25m6 51-27 5"
              fill="none" stroke="#ceab90" strokeWidth="2.8" opacity=".31" />
            <path d="M99 580c12 7 26 8 44 3l11 16 24 6c14 2 22 10 19 17H92l-4-19Z"
              fill={SHOES} stroke={outline} strokeWidth={rim} />
            <path d="M92 615h103m-39-18 11 8m-24-9 10 8m-50-14-6 11" stroke="#a38373" strokeWidth="2" opacity=".67" />
          </g>
          <g transform={`rotate(${stride * 8 - gesture * 14} 228 209)`}>
            <path d="M216 197c27 3 41 15 45 36l8 80-7 74-22 4-12-58-18-77Z"
              fill={page} stroke={outline} strokeWidth={rim} />
            <path d="M239 379c10 4 18 3 26 0l4 26-6 26-13 4-9-7-8-18Z"
              fill={complexion} stroke={outline} strokeWidth={rim * .66} />
          </g>
          <path d="M141 182c18-9 30-14 38-13l38 10 39 20c22 13 18 31 10 50l-15 44 3 57 4 44
            c-20 17-45 26-68 23-36 1-65-11-85-19l8-54-5-73-22-49c10-13 28-26 55-40Z"
            fill={page} stroke={outline} strokeWidth={rim} strokeLinejoin="round" />
          <path d="M142 182c18-9 30-14 38-13l38 10 39 20c22 13 18 31 9 50l-14 44 6 101
            c-22 17-45 26-68 23-36 1-65-11-85-19l8-54-5-73-22-49c10-13 28-26 56-40Z"
            fill={`url(#${fabric})`} opacity=".64" />
          <path d="M155 148c10 8 30 10 44 0l2 37 14 13-28 34-37-29 10-18Z"
            fill={complexion} stroke={outline} strokeWidth={rim * .74} />
          <path d="M152 182 134 197l13 37 19-19 19 10m20-45 17 18-15 30-14-6-7 182"
            fill="none" stroke="#c2a38a" strokeWidth="3" opacity=".54" strokeLinejoin="round" />
          <path d="M111 260q21 19 29 67m-25 50q34 13 53 13m34-10 50-22m-26-80 29-12m-57 45 23-7"
            fill="none" stroke="#b58d73" strokeWidth="2.7" opacity=".33" strokeLinecap="round" />
          {pose === "chaqueta" && <path d="M177 232 178 392m17-138-15 1m25 93 42-13m-115 11 36 13"
            stroke={cloth.seam} strokeWidth="5" fill="none" />}
          {pose === "camisa" && <path d="M139 402c27 11 67 12 106 0m-63-180 1 132m26-108 26-4-3 33-23 4Z"
            fill="none" stroke={cloth.seam} strokeWidth="5" />}
          {pose === "buzo" && <path d="M124 190c22-17 37-18 59-8 23-9 38-3 61 12l-24 29-38 14-37-18-5-20m27 28-7 58m44-62 9 46m-71 93 21-19h39l22 23"
            fill="none" stroke={cloth.seam} strokeWidth="5" strokeLinejoin="round" />}
          {pose === "buzo" && <path d="M131 192c12-6 23-4 36 12l15 20 20-18c17-14 31-12 43-7-8 17-27 36-58 47-26-10-47-27-56-54Z"
            fill="#57483d" stroke={outline} strokeWidth={rim * .72} />}
          <path d="M139 135c-15-15-27-42-24-67 2-27 17-50 47-60 33-10 67 0 80 29
            c4 10 3 21 6 31l8 17 13 11-7 8-13 3-1 12 3 5-7 6-1 18c-6 16-31 22-53 15-18-5-31-10-51-28Z"
            fill={complexion} stroke={outline} strokeWidth={rim} strokeLinejoin="round" />
          <path d={HAIRLINE[pose]} fill={`url(#${hair})`} stroke={outline} strokeWidth={rim * .78} />
          <path d="M130 51c18-26 46-33 81-20m-58 16c18-12 33-14 62-10m-79 28c12-17 28-23 39-24"
            stroke="#c3a187" strokeWidth="2.1" fill="none" opacity=".28" strokeLinecap="round" />
          <path d="M159 97c-6-12-15-6-17 5 2 12 8 18 18 18m2-15-9-5-1 9m62-26 21-1m-12 6 9 2m10 9 10 2m-18 25 11 1m-65 24 17 5"
            stroke="#39241d" strokeWidth="3" fill="none" opacity=".83" strokeLinecap="round" />
          <path d="M172 75c16-17 35-19 50-18m-14 56 18-9m-37 43 29 5" stroke="#f6bc95"
            strokeWidth="2.1" fill="none" opacity={.19 + .25 * light} strokeLinecap="round" />
          <g transform={`rotate(${-stride * 12 - reach} 116 218)`}>
            <path d="M109 202c18-2 30 14 29 34-1 35-17 55-22 74-2 28 1 51-4 78l-29 4
              c-12-25-11-60-9-91l8-61c2-16 10-34 27-38Z"
              fill={page} stroke={outline} strokeWidth={rim} />
            <path d="M97 222c-12 33-14 60-13 83m14 11-19 10m21 7-16 8m17 33-16 5"
              fill="none" stroke="#dfab86" strokeWidth="2.6" opacity=".41" strokeLinecap="round" />
            <g transform={`rotate(${gesture * -11 + stride * 5} 101 383)`}>
              {phone > 0 ? (
                <g opacity={phone} transform={`rotate(${-22 + phone * 14} 101 398)`}>
                  <rect x="86" y="374" width="35" height="62" rx="7" fill="#080706" stroke="#947258" strokeWidth="2" />
                  <rect x="90" y="379" width="27" height="52" rx="4" fill="#d3a17f" opacity=".76" />
                  <path d="M97 385h12m-14 37h16" stroke="#6b4d3b" strokeWidth="2" strokeLinecap="round" />
                  <path d="M95 391 104 395l8-6" stroke="#ffe4b7" strokeWidth="1.5" fill="none" />
                </g>
              ) : null}
              <path d="M83 376c9 5 20 6 31 4l-1 20 7 14-2 14-5 3-7-14-2 8 6 14-5 5-7-8-4-13 2 19-6 3-8-14-7-21Z"
                fill={complexion} stroke={outline} strokeWidth={rim * .6} strokeLinejoin="round" />
              <path d="m85 406 8 19m-10-8 5 14m12-34 6 12" fill="none" stroke="#d79d71" strokeWidth="2" opacity=".45" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
