import type { FC } from "react";
import { countTo, ease, prog, useScene } from "../../../src/engine";
import { bigNum, CE } from "./CeKit";
import { MarcadorPerdida } from "./objetos/MarcadorPerdida";
import { impact, toma } from "./ritmo";

const TOTAL_LOST = 300_000_000;
const ROLL_FRAMES = 29;
const HEADLINE_IN = 17;

export const Hook: FC & { keep?: boolean } = () => {
  const { f, fps, cue, endsOn } = useScene();
  const camera = toma(f, fps, "hook", cue);
  const tug = prog(f, endsOn("quítalo", HEADLINE_IN), HEADLINE_IN, ease.back);
  const letGo = prog(f, cue("ya") + 9, 23, ease.inOut);
  const step = impact(f, cue("este"), 20);
  const yank = impact(f, cue("quítalo"), 21);
  const headline = Math.min(1, tug) * (1 - letGo);
  const countBegins = endsOn("trescientos", ROLL_FRAMES);
  const bodyArrives = prog(f, endsOn("costaba", 23), 23, ease.inOut);
  const count = prog(f, countBegins, ROLL_FRAMES, ease.out);
  const countOut = prog(f, endsOn("enseñar", 25), 25, ease.inOut);
  const yearHit = impact(f, cue("año"), 28);
  const swing = prog(f, endsOn("millones", 29), 29, ease.inOut);
  const inspect = prog(f, endsOn("dólares", 25), 25, ease.inOut);
  const reset = prog(f, endsOn("año", 15), 15, ease.inOut);
  const orbit = swing * (1 - inspect) - inspect * (1 - reset);
  const amount = countTo(f, countBegins, ROLL_FRAMES, 0, TOTAL_LOST);
  const year = prog(f, endsOn("año", 15), 15, ease.back);
  const sweep = Math.sin(f / fps * 6.1);
  return (
    <>
      <div style={{
        position: "absolute", left: -100, right: -100, top: 579, height: 759,
        opacity: Math.max(bodyArrives * (1 - countOut), (step + yank) * .31) * 0.62,
        background: `radial-gradient(ellipse at ${50 + sweep * 22}% 52%, ${CE.lossSoft}, transparent 66%)`,
        transform: `translateY(${camera.y * 2}px) rotate(${camera.giro * 1.7}deg)`,
      }} />
      <div style={{
        ...bigNum(132, "#FFAC57"), position: "absolute", zIndex: 3, left: 57, right: 115, top: 550,
        opacity: headline, textAlign: "center", whiteSpace: "nowrap", letterSpacing: "-0.065em",
        textShadow: "0 3px #ffcf98aa, 0 8px #843a19, 0 22px 41px #50200fba",
        transform: `translate3d(${-14 + camera.x * .21 - letGo * 13}px,${27 * (1 - tug) + yank * 4}px,0)
          skewX(${-9 + 6 * tug}deg) scale(${.78 + tug * .22})`,
        filter: `blur(${(1 - headline) * 6}px)`,
      }}>QUÍTALO YA</div>
      <MarcadorPerdida amount={amount} cradle={bodyArrives} count={count} depart={countOut}
        year={year} settle={yearHit} x={camera.x * .75 - orbit * 50} y={camera.y + inspect * 42 - reset * 42}
        roll={camera.giro + orbit * 9} pitch={camera.inclinacion + swing * 20 - inspect * 19}
        yaw={orbit * 25} zoom={1 + inspect * .13 * (1 - reset)}
        blur={camera.desenfoque * .42} sweep={sweep} />
    </>
  );
};
Hook.keep = true;
