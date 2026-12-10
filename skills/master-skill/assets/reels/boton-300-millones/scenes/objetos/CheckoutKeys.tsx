import { CE } from "../CeKit";

type KeysProps = {
  visibility: number;
  macro: number;
  phase: number;
  typing: number;
  error: number;
};

const ROWS = [
  { length: 10, x: 0 },
  { length: 9, x: 37 },
  { length: 8, x: 77 },
] as const;

export function CheckoutKeys({ visibility, macro, phase, typing, error }: KeysProps) {
  const index = Math.floor(typing * 23);
  const contact = (.5 + Math.sin(phase * 12) * .5) * typing;
  return (
    <div aria-hidden style={{
      position: "absolute", left: 39, top: 1161, width: 998, height: 483,
      borderRadius: 39, padding: "37px 49px 56px", boxSizing: "border-box",
      border: "3px solid #866751", opacity: visibility, transformOrigin: "center 54%",
      transform: `perspective(1280px) translate3d(${136 - macro * 156}px,${(1 - visibility) * 231 + macro * 28}px,${macro * 65}px) rotateX(${57 - macro * 9}deg) rotateY(${-24 + macro * 24}deg) rotateZ(${-9 + macro * 6}deg) scale(${.96 + macro * .19})`,
      background: "linear-gradient(163deg,#7d6250 0%,#27211c 9%,#121110 34%,#070707 83%,#3d3129)",
      boxShadow: "0 29px 0 #060605, 0 31px 0 #a1704b, 0 59px 120px #000e, inset 0 5px 17px #ffdfbc32",
    }}>
      {ROWS.map(({ length, x }, row) => (
        <div key={row} style={{ display: "flex", margin: `0 0 15px ${x}px`, gap: 15 }}>
          {Array.from({ length }, (_, column) => {
            const isHit = (column * 7 + row * 3) % 23 === index;
            const compression = isHit ? contact : 0;
            return (
              <div key={column} style={{
                width: 77, height: 79, flexShrink: 0, borderRadius: 13,
                border: `2px solid ${isHit && error > .25 ? CE.loss : "#6f5c4f"}`,
                transform: `translateY(${compression * 8}px)`,
                background: isHit ? "linear-gradient(166deg,#cfac89,#866045 52%,#392c24)" :
                  "linear-gradient(166deg,#5e4d42,#322b27 52%,#1f1b18)",
                boxShadow: `0 ${7 - compression * 6}px 0 #100c0a, inset 0 3px 3px #eabf9549`,
              }}>
                <div style={{
                  width: 14, height: 3, margin: "25px auto", borderRadius: 2,
                  background: isHit ? CE.paper : "#a28772", opacity: .47 + compression * .4,
                }} />
              </div>
            );
          })}
        </div>
      ))}
      <div style={{
        width: 385, height: 55, margin: "21px auto 0", borderRadius: 14,
        border: "2px solid #6e5646", background: "linear-gradient(166deg,#40332a,#211c18)",
        boxShadow: "0 9px 0 #0c0807, inset 0 3px 3px #eab48f40",
      }} />
      <div style={{
        position: "absolute", bottom: 22, left: 31, right: 31, height: 3,
        background: error > .2 ? CE.loss : CE.orange,
        opacity: error > .2 ? error : .23 + macro * .17, boxShadow: "0 0 30px currentColor",
      }} />
    </div>
  );
}
