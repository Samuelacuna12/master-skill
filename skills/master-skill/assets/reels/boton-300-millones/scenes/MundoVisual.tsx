import type { FC } from "react";
import { useCurrentFrame } from "remotion";
import { ease, prog, useReel } from "../../../src/engine";
import { CE } from "./CeKit";
import { mundo } from "./mundo";
import { Boton } from "./objetos/Boton";
import { Cruce, Luces } from "./objetos/Luces";
import { Mano } from "./objetos/Mano";
import { Subtitulos } from "./Subtitulos";

export const MundoVisual: FC = () => {
  const { tl } = useReel();
  const f = useCurrentFrame();
  const world = mundo(f, tl);
  return (
    <>
      <Cruce {...world.bridge} />
      <Luces {...world} />
      <Boton {...world} />
      <Mano {...world.finger} />
      <div style={{
        position: "absolute", top: 706, left: 96, width: 696,
        fontFamily: "Inter, sans-serif", fontWeight: 650, fontSize: 30, letterSpacing: "0.025em",
        color: CE.paper, opacity: world.caseLabel, textShadow: "0 4px 16px #170a07",
      }}>
        <span style={{
          display: "inline-block", verticalAlign: "middle", width: 10, height: 10,
          marginRight: 15, borderRadius: "50%", background: CE.orange, boxShadow: "0 0 17px #ff7a1ab0",
        }} />
        Caso contado por Jared Spool
      </div>
    </>
  );
};

export const SubtitulosEnBucle: FC = () => {
  const { tl } = useReel();
  const f = useCurrentFrame();
  const last = tl.scenes[tl.scenes.length - 1];
  const spoken = tl.cueEnd("dile", 1, last.index);
  const opacity = 1 - prog(f, spoken, tl.frames - 1 - spoken, ease.inOut);
  return <div style={{ position: "absolute", inset: 0, zIndex: 10, opacity }}><Subtitulos /></div>;
};
