import { useId } from "react";

const ANCHO = 478;
const ALTO = 316;
const MANGA = "M0 218C34 205 57 188 88 165Q116 187 124 230C90 245 64 271 42 303L0 315Z";
const PALMA = "M0 219c44-20 68-45 102-76 24-23 39-35 60-46 22-11 38-16 62-15l57 8c21 2 31 24 32 43l-19 45c-7 15-16 24-31 32-33 17-81 19-124 15-38-5-80 34-139 63Z";
const INDICE = "M207 90c26-18 51-35 85-43l66-13c23-6 47 5 52 20 4 13-9 22-24 24l-69 11-55 32-43 9Z";
const MEDIO = "M242 112c31-21 56-32 79-34l88-7c15-1 28 6 28 17 0 10-10 17-23 19l-77 13-56 30-31 5Z";
const ANULAR = "M254 139c38-19 57-24 78-24l77 2c13 0 24 7 24 16s-8 16-19 18l-74 3-51 24-38-5Z";
const MENIQUE = "M248 165c39-13 60-16 78-13l68 16c11 2 18 10 16 18-2 9-12 14-23 13l-61-8-56 13-26-13Z";
const PULGAR = "M123 182c14-26 35-45 69-56 34-11 75-9 103 2 13 5 25 14 25 26 0 9-8 16-20 16l-43-5c-23-2-36 13-52 29-18 19-47 27-65 15-13-8-24-17-17-27Z";
const DOBLEZ = "#6D4431";
const LUZ = "#F5CAA4";

export function Agarre({ cierre, parte = "dorso" }: {
  cierre: number; parte?: "dorso" | "pulgar";
}) {
  const id = useId();
  const piel = `${id}-piel`;
  const antebrazo = `${id}-manga`;
  const brillo = `${id}-brillo`;

  return (
    <svg aria-hidden="true" width={ANCHO} height={ALTO} viewBox={`0 0 ${ANCHO} ${ALTO}`}
      style={{ display: "block", overflow: "visible", filter: "drop-shadow(0 16px 16px #140705A0)" }}>
      <defs>
        <linearGradient id={piel} x1=".27" y1="0" x2=".77" y2="1">
          <stop stopColor="#F4CBA8" /><stop offset=".28" stopColor="#CB9575" />
          <stop offset=".6" stopColor="#9F6C52" /><stop offset="1" stopColor="#603A2A" />
        </linearGradient>
        <linearGradient id={antebrazo} x1=".1" y1=".15" x2=".9" y2=".92">
          <stop stopColor="#61534A" />
          <stop offset=".36" stopColor="#372C27" /><stop offset="1" stopColor="#151110" />
        </linearGradient>
        <linearGradient id={brillo}>
          <stop stopColor={LUZ} stopOpacity=".24" /><stop offset=".56" stopColor={LUZ} stopOpacity=".73" />
          <stop offset="1" stopColor={LUZ} stopOpacity=".08" />
        </linearGradient>
      </defs>
      {parte === "dorso" ? (
        <>
          <g transform={`translate(${11 * cierre} 0) rotate(${1.5 * cierre} 210 137)`}>
            <g transform={`rotate(${9 * cierre} 239 101)`}>
              <path d={INDICE} fill={`url(#${piel})`} stroke={DOBLEZ} strokeWidth="1.2" />
              <path d="M280 72c18-8 39-15 61-16m23-14c12-2 25-1 32 4 4 3 4 8 0 11l-29 4Z"
                fill="none" stroke={`url(#${brillo})`} strokeWidth="2" />
            </g>
            <g transform={`rotate(${19 * cierre} 261 124)`}>
              <path d={MEDIO} fill={`url(#${piel})`} stroke={DOBLEZ} strokeWidth="1.5" />
              <path d="M289 109l25-10m33-9 21-2m18 1c12-3 24-3 35 0"
                fill="none" stroke={`url(#${brillo})`} strokeWidth="2.4" strokeLinecap="round" />
            </g>
            <g transform={`rotate(${24 * cierre} 268 148)`}>
              <path d={ANULAR} fill={`url(#${piel})`} stroke={DOBLEZ} strokeWidth="1.5" />
              <path d="M350 127h19m12 2 35 3" stroke={`url(#${brillo})`} strokeWidth="2" strokeLinecap="round" />
            </g>
            <g transform={`rotate(${27 * cierre} 265 175)`}>
              <path d={MENIQUE} fill={`url(#${piel})`} stroke={DOBLEZ} strokeWidth="1.5" />
              <path d="m350 170 14 4m9 1 23 6" stroke={`url(#${brillo})`} strokeWidth="1.8" strokeLinecap="round" />
            </g>
          </g>
          <path d={PALMA} fill={`url(#${piel})`} stroke={DOBLEZ} strokeWidth="1.5" />
          <path d="M104 173c32-37 73-58 104-61m-74 66c30-13 58-15 88-21m-46-72 13 2m53 102c-21 14-40 19-57 20"
            fill="none" stroke={`url(#${brillo})`} strokeWidth="2.3" strokeLinecap="round" />
          <path d={MANGA} fill={`url(#${antebrazo})`} stroke="#7D695B" strokeWidth="1.4" />
          <path d="M77 173c13 10 27 30 35 58m-40-53c15 14 26 34 34 58m-39-52c14 15 25 34 31 56m-39-48c14 15 25 35 32 53"
            fill="none" stroke="#BB9B83" strokeWidth="2.25" opacity=".24" />
        </>
      ) : (
        <g transform={`translate(${38 * cierre} ${-17 * cierre}) rotate(${-22 * cierre} 148 180)`}>
          <path d={PULGAR} stroke={DOBLEZ} strokeWidth="1.5" fill={`url(#${piel})`} />
          <path d="M137 183c23-33 63-43 94-44 18 0 31 2 49 9m9 1c8-5 18-2 22 4 5 7-2 12-9 12l-15-1Z"
            stroke={`url(#${brillo})`} strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M161 192c8-9 18-15 34-18m21-10 12-4" stroke={DOBLEZ} strokeWidth="1.5"
            fill="none" opacity=".75" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
