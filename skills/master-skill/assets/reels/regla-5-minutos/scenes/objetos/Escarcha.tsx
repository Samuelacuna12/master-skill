const FISURAS = [
  "M98 65l29-19 19 3 25-23m-44 20-4-15-17-8m40 26 6 15m-46-41-4-12",
  "M209 43l32-23 22 11 18-22m-40 11-3-16m25 27 23 4 20-18m-20 18-2 11",
  "M446 51l22-22 27 5 21-17m-48 12-9-18m36 23 16 21m5-38 22-4",
  "M586 76l28-29 21 11 25-29m-46 18-2-19-17-9m40 39 16 18 26-8m-26 8-5 18",
  "M588 190l25 23 23-4 32 22m-55-18 4 14-15 20m34-38 6-19 24-15",
  "M418 225l26 18 25-11 22 18m-47-7-9 21m34-32 7-23m15 41 28-1",
  "M197 222l30 21 19-13 31 18m-50-5-4 11 9 16m14-40 12-19",
  "M92 178l-29 26 13 25-18 17m5-42-17-2-22-13m52 40 28 1 17 16",
] as const;

export function Escarcha({ cristaliza }: { cristaliza: number }) {
  return (
    <svg width="720" height="274" viewBox="0 0 720 274" style={{ display: "block", overflow: "visible" }} aria-hidden="true">
      <defs>
        <linearGradient id="escarcha-grano" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop stopColor="#FFFDF7" stopOpacity=".84" />
          <stop offset=".37" stopColor="#DCDBD8" stopOpacity=".61" />
          <stop offset=".49" stopColor="#CECBC7" stopOpacity=".13" />
          <stop offset=".77" stopColor="#E9E7E4" stopOpacity=".5" />
          <stop offset="1" stopColor="#FFFDF7" stopOpacity=".87" />
        </linearGradient>
      </defs>
      {FISURAS.map((d, i) => {
        const revela = Math.max(0, Math.min(1, (cristaliza - .034 * i) * 1.55));
        return <path key={d} d={d} fill="none" strokeWidth={i % 2 ? 1.8 : 2.6}
          stroke="url(#escarcha-grano)" strokeLinecap="round" opacity={.54 + revela * .4}
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - revela}
          style={{ filter: "drop-shadow(0 0 4px rgba(237,233,225,.36))" }} />;
      })}
    </svg>
  );
}
