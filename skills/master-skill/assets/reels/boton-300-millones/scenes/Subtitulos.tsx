// Subtítulos arriba, de ancho estable: cada palabra ocupa su lugar final desde que entra la frase, así la línea no se mueve.
// Palabra clave (*así* en caption.txt): caja naranja con puntos en las esquinas que se dibuja al decirla.
import React from "react";
import { useCurrentFrame } from "remotion";
import { useReel, prog } from "../../../src/engine";

export const Subtitulos: React.FC = () => {
  const { theme, tl } = useReel();
  const f = useCurrentFrame();
  const b = tl.blocks.find((x) => f >= x.from && f < x.to);
  if (!b) return null;
  return (
    <div style={{ position: "absolute", left: 90, top: 300, width: 900, textAlign: "center", fontFamily: theme.font.caption, fontSize: 72, fontWeight: 700, lineHeight: 1.16, letterSpacing: "-0.03em", color: "#FFF5E7", textShadow: "0 2px 10px #160D08" }}>
      {b.words.map((i, k) => {
        const w = tl.words[i];
        const ve = prog(f, w.f, 7);
        const caja = w.key ? prog(f, w.f + 3, 10) : 0;
        return (
          <React.Fragment key={i}>
            {k > 0 && (b.br === i ? <br /> : " ")}
            <span style={{ position: "relative", display: "inline-block", opacity: ve, transform: `translateY(${(1 - ve) * 10}px)` }}>
              {caja > 0 && (
                <span style={{ position: "absolute", inset: "2px -10px -2px -10px", border: "3px solid #FF7A1A", background: "rgba(255,122,26,0.16)", clipPath: `inset(-8px ${(1 - caja) * 100}% -8px -8px)` }}>
                  {[[-7, -7, 0, 0], [0, -7, -7, 0], [-7, 0, 0, -7], [0, 0, -7, -7]].map(([l, t, r, bt], n) => (
                    <i key={n} style={{ position: "absolute", width: 11, height: 11, borderRadius: 6, background: "#FFDBB3", ...(l ? { left: l } : { right: r }), ...(t ? { top: t } : { bottom: bt }) }} />
                  ))}
                </span>
              )}
              <span style={{ position: "relative" }}>{w.w}</span>
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );
};
