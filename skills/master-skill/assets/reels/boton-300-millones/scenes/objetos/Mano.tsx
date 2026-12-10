import type { FC } from "react";

type Props = {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  pressure: number;
  pinch: number;
  opacity: number;
};

export const Mano: FC<Props> = ({ x, y, scale, rotate, pressure, pinch, opacity }) => (
  <svg viewBox="0 0 448 358" width={535} height={428} style={{
    position: "absolute", left: x, top: y + pressure * 19, opacity, overflow: "visible",
    transformOrigin: "96px 241px",
    transform: `translate(-96px,-241px) rotate(${rotate}deg) scale(${scale},${scale * (1 - pressure * 0.07)})`,
    filter: "drop-shadow(-19px 26px 20px #160805b3)",
  }}>
    <defs>
      <linearGradient id="dedo-material" x1=".28" x2=".63" y1=".20" y2=".96" gradientUnits="objectBoundingBox">
        <stop offset="0" stopColor="#a55332" />
        <stop offset=".30" stopColor="#e09765" />
        <stop offset=".47" stopColor="#ffc391" />
        <stop offset=".72" stopColor="#b56543" />
        <stop offset="1" stopColor="#60301f" />
      </linearGradient>
      <linearGradient id="dedo-uña" x1="0" x2=".6" y1="0" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor="#fff3d5" />
        <stop offset=".61" stopColor="#eaa982" />
        <stop offset="1" stopColor="#a96453" />
      </linearGradient>
      <linearGradient id="dedo-luz">
        <stop stopColor="#ffc59b" />
        <stop offset="1" stopColor="#852e14" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="dedo-reflejo">
        <stop stopColor="#ffa346" stopOpacity=".8" />
        <stop offset="1" stopColor="#ff6b11" stopOpacity="0" />
      </radialGradient>
      <clipPath id="dedo-silueta">
        <path d="M456 -8 C382 -11 337 10 291 41 C252 68 230 70 185 82 C154 91 132 109 113 127 C82 158 57 166 45 200 C35 229 49 258 75 265 C113 274 133 254 164 227 L239 180 C255 174 268 180 283 197 C316 230 378 216 457 178Z" />
      </clipPath>
    </defs>
    <g opacity={pinch} transform={`translate(${(1 - pinch) * 42} ${(1 - pinch) * 54})`}>
      <path d="M261 150C220 184 187 219 145 259C114 289 78 299 68 280C57 256 90 233 118 226C155 218 174 190 213 169Z"
        fill="url(#dedo-material)" stroke="#6d351e" strokeWidth={3} />
      <path d="M76 265Q86 247 107 242Q120 241 124 254Q104 279 83 280Z" fill="url(#dedo-uña)" stroke="#a56645" strokeWidth={2} />
    </g>
    <g clipPath="url(#dedo-silueta)">
      <path fill="url(#dedo-material)" d="M0 0H448V358H0Z" />
      <ellipse cx="102" cy="274" rx="105" ry="72" fill="url(#dedo-reflejo)" />
      <path d="M40 211 Q97 224 141 173 T246 105 M164 227 Q233 155 278 175 T429 176 M185 93 Q220 110 226 131" fill="none" stroke="#673920" strokeWidth={4} opacity={0.23} />
      <path d="M54 192 Q65 173 85 166 Q109 166 127 188 Q141 211 124 227 Q97 251 67 243 C52 236 42 211 54 192Z" fill="url(#dedo-uña)" stroke="#925239" strokeWidth={3} />
      <path d="M60 192 Q75 180 89 182 M74 244 Q98 252 115 235" fill="none" stroke="#ffe4bb" strokeWidth={3} strokeLinecap="round" opacity={0.69} />
      <path d="M142 164 Q153 168 171 184 M149 151 Q165 157 177 172 M251 101 Q269 113 263 130 M260 92 Q281 107 273 123" fill="none" stroke="#61361f" opacity={0.44} strokeWidth={2} />
      <path d="M105 142 Q157 112 184 101 Q222 90 255 82 T371 24" fill="none" stroke="url(#dedo-luz)" strokeWidth={6} strokeLinecap="round" />
    </g>
  </svg>
);
