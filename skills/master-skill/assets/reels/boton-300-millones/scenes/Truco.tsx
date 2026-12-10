import React from "react";
import { AbsoluteFill } from "remotion";
import { countTo, ease, prog, stagger, useReel, useScene } from "../../../src/engine";
import { LEAD } from "../../../src/engine/Stage";
import { bigNum, CE } from "./CeKit";
import { Anuncio } from "./objetos/Anuncio";
import { CAJA_LATERAL, CajaLuz } from "./objetos/CajaLuz";
import { CompraFinal } from "./objetos/CarrilesCompra";
import { ProductBox } from "./objetos/CheckoutCart";
import { CheckoutHall, CheckoutLens, Shopper } from "./objetos/CheckoutScenery";
import { CheckoutWall } from "./objetos/CheckoutWall";
import { Estampida, PistaCompra, Reflejos, type CarPose } from "./objetos/ViaCompra";
import { wordFrame } from "./mundo";
import { anuncioEnPaso, pistaEnPaso } from "./pasoCaja";
import { impact, toma } from "./ritmo";

const STAMPEDE_LANES = [0, -1, 1.1, -.68, .56, 1.32, -1.26, .19, -.2, 1.04];
const BUYER_WARDROBE = ["chaqueta", "buzo", "camisa"] as const;
const CLIENT_QUEUE = [
  { x: 852, y: 859, scale: .27 },
  { x: 807, y: 879, scale: .30 },
  { x: 758, y: 901, scale: .34 },
  { x: 705, y: 934, scale: .37 },
  { x: 639, y: 967, scale: .43 },
  { x: 555, y: 1010, scale: .50 },
  { x: 458, y: 1065, scale: .60 },
  { x: 338, y: 1113, scale: .71 },
  { x: 194, y: 1161, scale: .84 },
  { x: 15, y: 1202, scale: 1.01 },
] as const;
const PERCENT_MAX = 45;
const COUNT_LENGTH = 38;
const WALL_FALL = 41;

export const Truco: React.FC & { keep?: boolean } = () => {
  const { f, fps, scene, cue, cueEnd, endsOn } = useScene();
  const { tl } = useReel();
  const lens = toma(f, fps, "truco", cue);
  const time = f / fps;
  const stopAt = cue("truco");
  const previous = tl.scenes[scene.index - 1];
  const stoppedFrame = Math.min(f, stopAt);
  const previousLens = toma(stoppedFrame, fps, "tercero", (word, nth) => tl.cue(word, nth, previous.index));
  const oldFloor = (Math.sin((stoppedFrame - previous.from) / fps * 2.58 + .7) + 1) / 2;
  const sweep = .46 * prog(f, endsOn("truco", 33), 33, ease.inOut)
    + .54 * prog(f, endsOn("Cambiaron", 14), 27, ease.inOut);
  const orbit = prog(f, endsOn("Cambiaron", 25), cueEnd("registrarse") - endsOn("Cambiaron", 25), ease.inOut);
  const gateUp = prog(f, endsOn("truco", 26), 26, ease.out);
  const unlock = prog(f, endsOn("continuar", 14), 14, ease.in);
  const drop = prog(f, cue("continuar"), WALL_FALL, ease.inOut);
  const burst = prog(f, cue("continuar"), 32, ease.out);
  const gateHit = impact(f, cue("continuar"), 29);
  const gainHit = impact(f, cue("cinco"), 25);
  const crowd = prog(f, endsOn("gente", 39), 39, ease.out);
  const formDoor = prog(f, cue("gente") - 7, scene.to - LEAD - cue("gente") + 7, ease.inOut);
  const crowdExit = Math.min(cueEnd("gente"), scene.to - LEAD - 12);
  const wrap = prog(f, crowdExit, scene.to - LEAD - crowdExit, ease.inOut);
  const light = Math.min(1, lens.luz + gateHit * .46 + gainHit * .24);
  const runway = prog(f, endsOn("continuar", 23), 28, ease.inOut);
  const revealNumber = prog(f, endsOn("cuarenta", 28), 28, ease.back);
  const slideFigure = prog(f, endsOn("más", 15), cueEnd("gente") - endsOn("más", 15), ease.inOut);
  const gain = Math.round(countTo(f, endsOn("cinco", COUNT_LENGTH), COUNT_LENGTH, 0, PERCENT_MAX, ease.linear));
  const transferRail = pistaEnPaso(f, tl);

  const carts: readonly CarPose[] = STAMPEDE_LANES.map((lane, index) => {
    const start = stagger(endsOn("compró", 47), index, 10);
    const distance = prog(f, start, 92 + (index % 3) * 4, ease.in);
    const vibration = Math.sin(distance * 16 + index * .9) * distance;
    return {
      x: 540 + lane * (65 + distance * 680) + vibration * 18,
      y: 881 + distance * 1900 + wrap * 900 - (1 - runway) * 1100,
      size: .21 + distance * .9,
      angle: (lane * 7 + vibration * 2.7) * (distance + .35),
      turn: -lane * (12 + distance * 16),
      wheel: distance * 6.5,
    };
  });

  return (
    <AbsoluteFill style={{ perspective: 1400, clipPath: "inset(520px 0 0)" }}>
      <CheckoutHall sweep={oldFloor} gate={1} energy={.35 + previousLens.luz * .42} style={{
        transform: `translateY(${sweep * 610}px)`, clipPath: `inset(${sweep * 100}% 0 0)`,
      }} />
      <CheckoutLens x={previousLens.x * .71 + 17} y={previousLens.y * .72 - 70} scale={previousLens.escala + .075}
        roll={previousLens.giro * .71 + 1.5} yaw={previousLens.inclinacion * .75 + 4 - orbit * 18} blur={previousLens.desenfoque * .65}>
        <CheckoutWall closed={1} open={.99} phase={oldFloor} style={{
          opacity: .12 * (1 - sweep), transform: `translate3d(-155px,${840 + sweep * 490}px,-32px)`,
        }} />
        <CompraFinal f={stoppedFrame} dropAt={wordFrame(tl, "tercero", "cuatro")} isolateAt={wordFrame(tl, "tercero", "compra")} departure={sweep} />
      </CheckoutLens>

      <PistaCompra id="enlace-via" progress={transferRail.progress} light={transferRail.light}
        style={{ transform: `translateY(${transferRail.y}px)`, transformOrigin: "center top" }} />
      <CajaLuz id="enlace-caja" pose={{ ...CAJA_LATERAL, x: CAJA_LATERAL.x + (1 - formDoor) * 1480,
        y: CAJA_LATERAL.y + (1 - formDoor) * 220, scale: CAJA_LATERAL.scale * (.76 + formDoor * .24),
        light: CAJA_LATERAL.light * formDoor }} />

      <AbsoluteFill style={{ transformOrigin: "540px 1050px", transformStyle: "preserve-3d",
        transform: `translate(${lens.x * .8 + orbit * 38 - wrap * 200}px, ${lens.y * .57 + wrap * 900}px) rotate(${lens.giro * .46}deg) scale(${1 + (lens.escala - 1) * .54 - crowd * .14})`,
        clipPath: `inset(0 0 ${wrap * 100}% 0)` }}>
        <PistaCompra id="truco-via" progress={((time * (1.1 + drop * .13)) % 1 + 1) % 1} light={light}
          style={{ transform: `translateY(${(1 - runway) * 1045}px) rotateX(${(1 - runway) * -20}deg)` }} />
        <CheckoutWall closed={gateUp} open={drop} phase={lens.luz} style={{
          transformOrigin: "50% 100%", transform: `translateY(${-(1 - gateUp) * 1810 + drop * 1370 - gateHit * 41}px) rotateX(${drop * -78 + unlock * 7}deg) rotateY(${-12 + orbit * 21}deg)`,
          filter: `blur(${lens.desenfoque * .52 + Math.sin(drop * Math.PI) * 5}px)`,
        }} />

        <Estampida cars={carts} />
        {CLIENT_QUEUE.map(({ x, y, scale }, index) => {
          const emergence = prog(f, stagger(endsOn("gente", 44), index, 2), 26, ease.out);
          const step = time * (.83 + index * .07) + index * .71;
          const lift = Math.sin(step * Math.PI * 2) * scale * 13;
          const streetX = x - (1 - emergence) * (194 + (index % 3) * 26) + lens.x * .26;
          const streetY = y + (1 - emergence) * 970 + lift;
          const carrying = index > 5 && index % 2 === 1;
          const reach = carrying ? .62 + Math.sin(step * 3) * .15 : .22 + index % 4 * .14;
          return (
            <React.Fragment key={x}>
              <Shopper id={`fila-compra-${index}`} step={step} light={Math.min(1, .25 + light * .63 + index * .02)}
                pose={BUYER_WARDROBE[index % BUYER_WARDROBE.length]} gesture={reach}
                style={{ position: "absolute", left: streetX, top: streetY, width: 370 * scale, height: 670 * scale,
                  transformOrigin: "45% 92%", transform: `perspective(1200px) rotateY(${-14 + Math.sin(step * 3) * 8}deg)`,
                  filter: `drop-shadow(0 0 ${12 + index}px rgba(255,135,60,.22))` }} />
              {carrying && <ProductBox label={false} style={{ position: "absolute", left: streetX + 228 * scale,
                top: streetY + 262 * scale + lift * .5, width: 135 * scale, height: 108 * scale,
                transform: `rotate(${2 + Math.sin(step * 3) * 6}deg)`, filter: "drop-shadow(0 12px 21px #1B0E07)" }} />}
            </React.Fragment>
          );
        })}
      </AbsoluteFill>

      <Anuncio {...anuncioEnPaso(f, tl)} />
      <div style={{ ...bigNum(278, CE.orange), position: "absolute", left: 0, right: 0, top: 584,
        textAlign: "center", whiteSpace: "nowrap", transformOrigin: "540px 30px",
        transform: `translate(${lens.x * .38 + slideFigure * 28}px, ${lens.y * .24 + (1 - revealNumber) * 258 - slideFigure * 19}px) scale(${.76 + revealNumber * .24 - slideFigure * .39 + gainHit * .045}) rotate(${lens.giro * .4}deg)`,
        clipPath: `inset(${(1 - Math.min(1, revealNumber)) * 100}% 0 ${wrap * 100}% 0)`,
        WebkitTextStroke: "1.5px #FFC18D", textShadow: `0 12px 3px #A14618, 0 30px 85px rgba(255,105,25,${.3 + gainHit * .5})`,
      }}>{`+${gain} %`}</div>
      <Reflejos centerX={548} centerY={1245} energy={Math.min(1, .82 * gateHit + .76 * gainHit)} progress={gateHit > 0 ? burst : 1 - gainHit} />
    </AbsoluteFill>
  );
};
Truco.keep = true;
