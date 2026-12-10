import React from "react";
import { CE } from "../CeKit";

const FRAME_WIDTH = 1000;
const FRAME_HEIGHT = 1220;
const INNER_WIDTH = 450;
const LINTEL = 208;
const DARK_RIM = "#442618";
const POLISHED = "#FFE0BD";
const DRAWER = "#3A2921";
const READER_KEYS = [0, 1, 2, 3, 4, 5] as const;

export type PoseCaja = Readonly<{
  x: number;
  y: number;
  scale: number;
  yaw: number;
  opening: number;
  light: number;
  interior?: number;
}>;

export const CAJA_LATERAL: PoseCaja = { x: 726, y: 766, scale: .91, yaw: -12, opening: .72, light: .57 };
export const CAJA_FRONTAL: PoseCaja = { x: 540, y: 618, scale: 1.29, yaw: 0, opening: 1, light: .96, interior: 1 };

export function CajaLuz({ id, pose, style }: { id: string; pose: PoseCaja; style?: React.CSSProperties }) {
  const { x, y, scale, yaw, opening, light, interior = 0 } = pose;
  const metal = `${id}-metal`;
  const core = `${id}-core`;
  const shutters = `${id}-shutters`;
  const beams = `${id}-beams`;
  const clip = `${id}-frame`;
  const tunnel = `${id}-tunnel`;
  const separation = opening * INNER_WIDTH * .5;
  const glow = 38 + light * 50;
  return (
    <div style={{ position: "absolute", width: FRAME_WIDTH, height: FRAME_HEIGHT, top: y, left: x - FRAME_WIDTH / 2,
      transformOrigin: "50% 38%", transform: `perspective(1900px) rotateY(${yaw}deg) scale(${scale})`, ...style }}>
      <svg width={FRAME_WIDTH} height={FRAME_HEIGHT} viewBox={`0 0 ${FRAME_WIDTH} ${FRAME_HEIGHT}`} style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id={metal} x1="0" y1="0" x2=".84" y2="1">
            <stop stopColor="#B28360" /><stop offset=".1" stopColor="#FFF2E2" />
            <stop offset=".26" stopColor="#E0C9AC" /><stop offset=".44" stopColor="#9C6B45" />
            <stop offset=".71" stopColor="#493021" /><stop offset="1" stopColor="#150E0B" />
          </linearGradient>
          <linearGradient id={shutters} x1="0" x2="1" y1="0" y2=".72">
            <stop stopColor="#503326" /><stop offset=".17" stopColor="#BE9C80" />
            <stop offset=".44" stopColor="#F0DECB" /><stop offset=".58" stopColor="#AD7F5E" />
            <stop offset="1" stopColor="#715240" />
          </linearGradient>
          <radialGradient id={core} cx=".52" cy=".39" r=".79">
            <stop stopColor="#FFE5BC" /><stop offset=".35" stopColor="#FAB068" />
            <stop offset=".69" stopColor="#C75C27" /><stop offset="1" stopColor="#592E20" />
          </radialGradient>
          <linearGradient id={beams} x2="0" y2="1">
            <stop stopColor="#FFF3E2" stopOpacity={light} />
            <stop offset=".24" stopColor="#FFAA58" stopOpacity={light * .66} />
            <stop offset="1" stopColor={CE.orange} stopOpacity={light * .02} />
          </linearGradient>
          <clipPath id={clip}>
            <path d="M 148 111 Q 148 58 197 58 H 803 Q 852 58 852 111 V 974 H 148 Z" />
          </clipPath>
          <clipPath id={tunnel}>
            <path d="M 209 134 Q 209 116 228 116 H 772 Q 791 116 791 134 V 982 H 209 Z" />
          </clipPath>
        </defs>
        <path d="M 113 92 Q 113 28 175 28 H 825 Q 887 28 887 92 V 988 H 113 Z"
          fill="#251914" stroke="#482E20" strokeWidth="18" style={{ filter: "drop-shadow(0 48px 64px #070504)" }} />
        <path d="M 148 111 Q 148 58 197 58 H 803 Q 852 58 852 111 V 974 H 148 Z"
          fill={`url(#${metal})`} stroke={POLISHED} strokeWidth="4" />
        <path d="M 189 124 Q 189 94 218 94 H 782 Q 811 94 811 124 V 972 H 189 Z"
          fill="#281A14" stroke={DARK_RIM} strokeWidth="15" />
        <path d="M 209 134 Q 209 116 228 116 H 772 Q 791 116 791 134 V 971 H 209 Z"
          fill={`url(#${core})`} stroke={POLISHED} strokeWidth="3" style={{ filter: `drop-shadow(0 0 ${glow}px rgba(255,122,26,${light * opening * .89}))` }} />
        <g clipPath={`url(#${tunnel})`}>
          <path d="M 209 116 L 347 308 V 752 L 209 971 Z M 791 116 L 653 308 V 752 L 791 971 Z"
            fill="#5C2B1A" stroke="#EFA061" strokeWidth="4" fillOpacity={.22 + interior * .37} />
          <path d="M 347 308 H 653 M 347 752 H 653 M 397 290 V 752 M 596 290 V 752"
            fill="none" stroke="#FFE4C4" strokeWidth="3" opacity={.22 + interior * .31} />
          <path d="M 347 752 H 653 L 821 985 H 179 Z" fill={`url(#${beams})`} opacity={.37 + interior * .38} />
          <path d="M 417 752 L 286 981 M 601 752 L 713 981 M 375 831 H 625 M 286 907 H 713"
            fill="none" stroke="#FFD093" strokeWidth="3" opacity={.17 + interior * .44} />
          <path d="M 282 206 L 722 206" fill="none" stroke="#FFF1D8" strokeWidth="9" strokeLinecap="round"
            opacity={.37 + interior * .63} style={{ filter: `drop-shadow(0 0 ${12 + light * 19}px #FFE4A1)` }} />
          <Mostrador reveal={interior} />
        </g>
        <g clipPath={`url(#${clip})`}>
          <g transform={`translate(${-separation * 1.3} 0)`}>
            <path d={`M 190 ${LINTEL} L 500 150 V 985 H 190 Z`} fill={`url(#${shutters})`} />
            <path d="M 483 160 V 981 M 460 163 V 981 M 428 171 V 981" stroke={DARK_RIM} strokeWidth="2" opacity=".62" />
            <path d="M 497 153 V 979" stroke="white" strokeOpacity=".69" strokeWidth="5" />
          </g>
          <g transform={`translate(${separation * 1.3} 0)`}>
            <path d={`M 810 ${LINTEL} L 500 150 V 985 H 810 Z`} fill={`url(#${shutters})`} />
            <path d="M 517 160 V 981 M 540 163 V 981 M 572 171 V 981" stroke={DARK_RIM} strokeWidth="2" opacity=".62" />
            <path d="M 505 153 V 979" stroke={DARK_RIM} strokeWidth="5" />
          </g>
          <path d="M 189 171 H 811 L 790 119 H 209 Z" fill="#3A291E" opacity=".76" />
          <path d="M 196 164 H 804" stroke={POLISHED} strokeWidth="4" opacity={.26 + light * .53} />
        </g>
        <path d="M 113 985 H 887 L 961 1009 H 38 Z" fill={`url(#${metal})`} stroke={DARK_RIM} strokeWidth="4" />
        <path d={`M ${500 - separation} 985 H ${500 + separation} L ${500 + separation * 3.6} 1425 H ${500 - separation * 3.6} Z`}
          fill={`url(#${beams})`} opacity={opening * .88} />
        <path d={`M ${500 - separation} 988 H ${500 + separation}`}
          stroke="#FFF2DB" strokeWidth={4 + light * 12} opacity={opening} strokeLinecap="round" />
        <g fill={POLISHED} stroke={DARK_RIM} strokeWidth="2">
          <circle cx="168" cy="114" r="6" /><circle cx="831" cy="114" r="6" />
          <circle cx="168" cy="935" r="6" /><circle cx="831" cy="935" r="6" />
        </g>
      </svg>
    </div>
  );
}

function Mostrador({ reveal }: { reveal: number }) {
  const printed = 9 + reveal * 74;
  return (
    <g transform={`translate(${(1 - reveal) * 71} ${(1 - reveal) * 214})`} opacity={reveal} strokeLinejoin="round">
      <ellipse cx="501" cy="927" rx="203" ry="41" fill="#3D2113" opacity=".58" style={{ filter: "blur(15px)" }} />
      <path d="M 327 762 H 673 V 953 H 327 Z" fill="#6E4028" stroke="#D78F56" strokeWidth="4" />
      <path d="M 351 773 H 650 V 937 H 351 Z" fill="#E4BC94" stroke="#805137" strokeWidth="5" />
      <path d="M 367 792 H 633 M 367 918 H 633" fill="none" stroke="#FFEFDB" strokeWidth="3" opacity=".72" />
      <path d="M 314 725 H 686 L 727 760 L 700 791 H 300 L 271 760 Z" fill="#FFF0DD" stroke="#A3673D" strokeWidth="4" />
      <path d="M 297 775 H 702 L 700 791 H 300 Z" fill="#AE754E" />
      <g style={{ filter: "drop-shadow(0 16px 15px #4A240DAF)" }}>
        <path d="M 347 697 L 609 680 L 641 719 L 638 755 L 369 767 L 336 740 Z" fill={DRAWER} stroke="#B7855F" strokeWidth="4" />
        <path d="M 355 712 L 605 698 L 627 722 L 370 738 Z" fill="#8C644C" />
        <path d="M 387 741 L 610 730 M 467 729 L 534 726" stroke="#E7C5A7" strokeWidth="4" strokeLinecap="round" />
        <circle cx="510" cy="741" r="4" fill="#D6A77F" />
        <path d="M 454 623 H 546 L 564 704 L 436 711 Z" fill="#36271F" stroke="#94674B" strokeWidth="4" />
        <path d="M 388 462 L 592 452 L 637 625 L 355 638 Z" fill="#3A2922" stroke="#FFE5BF" strokeWidth="7" />
        <path d="M 399 479 L 580 470 L 615 609 L 374 619 Z" fill="#16110E" stroke="#86634E" strokeWidth="4" />
        <path d="M 434 516 L 546 512 L 563 574 L 424 580 Z" fill="#AE6538" />
        <path d="M 453 547 L 477 562 L 523 529" fill="none" stroke="#FFF4DF" strokeWidth="8" strokeLinecap="round" />
        <path d="M 396 601 L 604 592" stroke="#FFDBA5" strokeWidth="2" opacity=".42" />
        <path d="M 609 663 L 664 655 L 701 722 L 632 734Z" fill={DRAWER} stroke="#92684B" strokeWidth="4" />
        <path d="M 621 674 L 659 669 L 668 687 L 630 693 Z" fill="#E3A15F" />
        {READER_KEYS.map((index) => {
          const column = index % 3;
          const row = Math.floor(index / 3);
          return <rect key={index} x={634 + column * 12 + row * 6} y={699 + row * 9 - column} width="8" height="6" rx="1.5" fill={POLISHED} />;
        })}
        <path d="M 391 706 L 447 702" stroke="#110B09" strokeWidth="8" strokeLinecap="round" />
        <path d={`M 394 705 L 443 702 L 450 ${703 + printed} L 438 ${709 + printed} L 425 ${704 + printed}
          L 411 ${710 + printed} L 399 ${704 + printed} Z`} fill="#FFF5E7" stroke="#CA9B73" strokeWidth="2" />
        <path d={`M 403 ${702 + printed * .42} L 436 ${700 + printed * .42}
          M 407 ${702 + printed * .62} L 437 ${700 + printed * .62}`} stroke="#93705A" strokeWidth="2" opacity={reveal} />
      </g>
    </g>
  );
}
