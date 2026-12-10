import React, { useId } from "react";

const SILUETA = "M0 179c39-19 70-45 101-73 21-19 39-37 65-45 13-4 26-6 38-3l93 15 112-7c19-1 30 5 32 14 2 11-9 20-28 23l-122 16-24 14 35 5c18 3 25 10 22 20-4 10-18 14-34 12l-45-2-24 5 44 10c17 4 23 13 18 22-4 8-17 12-34 8l-75-15-27 2c-12 1-18-1-27-3l-30-7C60 204 43 221 0 250Z";
const GUANTE = "M0 176c30-8 49-20 79-43 14 14 25 35 30 56-20 18-33 29-51 48L0 276Z";

interface ManoProps {
  lado?: "izquierda" | "derecha";
  alcance?: number;
}

export const Mano: React.FC<ManoProps> = ({ lado = "izquierda", alcance = 0 }) => {
  const id = useId();
  const skinId = `${id}-piel`;
  const sleeveId = `${id}-manga`;
  const creaseId = `${id}-pliegue`;
  return (
    <svg aria-hidden="true" width={464} height={280} viewBox="0 0 464 280" style={{
      display: "block", overflow: "visible", transform: `scaleX(${lado === "izquierda" ? 1 : -1})`,
      filter: "drop-shadow(0px 20px 14px rgba(15,8,4,0.58))",
    }}>
      <defs>
        <linearGradient id={skinId} x1=".32" x2=".64" y1="0" y2="1">
          <stop offset="0" stopColor="#F5D5AC" />
          <stop offset=".18" stopColor="#BA8966" />
          <stop offset=".42" stopColor="#8E5C43" />
          <stop offset=".7" stopColor="#69402E" />
          <stop offset="1" stopColor="#321E19" />
        </linearGradient>
        <linearGradient id={sleeveId} x1=".2" x2=".83" y1="0" y2=".9">
          <stop offset="0" stopColor="#574536" />
          <stop offset=".24" stopColor="#32251F" />
          <stop offset=".77" stopColor="#181311" />
          <stop offset="1" stopColor="#0D0A09" />
        </linearGradient>
        <linearGradient id={creaseId} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FBE2C6" stopOpacity="0" />
          <stop offset=".46" stopColor="#FBE2C6" stopOpacity=".74" />
          <stop offset="1" stopColor="#B06A45" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform={`translate(${30 * alcance} ${9 * (1 - alcance)}) rotate(${(1 - alcance) * -8} 95 151)`}>
        <path d={SILUETA} fill={`url(#${skinId})`} stroke="#927059" strokeWidth="1.6" />
        <path d="M99 140c29-28 60-49 88-59 16-5 33-2 54 3m19 24c12-10 24-14 39-16l100-7m-132 38c-11 4-26 9-36 9m-9 37c-15 1-28-4-40-10m-23 21c19 0 35-1 55-7m66-20c8 1 18 1 28-2m-49 42c5 1 10 0 16-2"
          fill="none" stroke={`url(#${creaseId})`} strokeWidth="2.3" strokeLinecap="round" />
        <path d="M124 167c12-23 32-40 53-48 24-9 47-9 66-3 12 4 15 13 10 19-6 8-29 9-49 13-19 4-25 17-39 28-12 10-24 10-36 11"
          fill="#89553C" stroke="#6A422E" strokeWidth="2" strokeLinecap="round" />
        <path d="M141 166c13-22 33-36 57-41 17-4 32-5 47-2m-95 47c15-4 18-15 25-21m123-66 11-1m-14 6 9-1m51-7 11-1m-8 7 13-1"
          fill="none" stroke={`url(#${creaseId})`} strokeWidth="1.7" strokeLinecap="round" />
        <path d="M405 77c13-2 26-1 31 2 3 2 1 8-3 10-8 3-16 4-28 4-3-4-3-11 0-16Zm-159 46c4 2 5 6 3 8-4 3-10 4-18 4-1-3-1-7 1-10Z"
          fill="#D7AB89" fillOpacity=".65" stroke="#F8D6B2" strokeOpacity=".46" />
        <path d={GUANTE} fill={`url(#${sleeveId})`} stroke="#615044" strokeWidth="2" />
        <path d="M69 147c11 9 24 29 30 48M64 151c12 10 24 29 30 48M56 157c12 10 24 28 30 45M51 161c11 11 22 26 29 44M44 165c12 13 23 27 29 44"
          fill="none" stroke="#C09A7D" strokeOpacity=".17" strokeWidth="2" />
        <path d="M0 202c29-14 37-22 53-34m-53 65c22-10 38-24 47-33m-47 52c23-14 44-32 58-45"
          fill="none" stroke="#97765E" strokeOpacity=".17" strokeWidth="2" />
      </g>
    </svg>
  );
};
