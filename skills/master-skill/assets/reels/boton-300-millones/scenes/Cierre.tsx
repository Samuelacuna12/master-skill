import React from "react";
import { AbsoluteFill } from "remotion";
import { ease, prog, useReel, useScene } from "../../../src/engine";
import { LEAD } from "../../../src/engine/Stage";
import { CAJA_FRONTAL, CajaLuz } from "./objetos/CajaLuz";
import { CheckoutWall } from "./objetos/CheckoutWall";
import { AvionPlegado, BordesDePapel, CintaEnviada, FormularioPartido, Mensaje } from "./objetos/Mensaje";
import { Reflejos } from "./objetos/ViaCompra";
import { cierreDeBucle } from "./mundo";
import { impact, mixValue, toma } from "./ritmo";

const BREAK_TRAVEL = 46;
const SEND_TOP = 608;
const APERTURE_Y = 1046;
const CAPTION_GAP = 520;
const PLANE_WIDTH = 342;

export const Cierre: React.FC & { keep?: boolean } = () => {
  const { f, fps, scene, cue, cueEnd, endsOn } = useScene();
  const { tl } = useReel();
  const lens = toma(f, fps, "cierre", cue);
  const t = f / fps;
  const seam = scene.from - LEAD;
  const sendAt = cue("tienda");
  const breakAt = cue("registrarte");
  const formAt = cueEnd("tienda") - 3;
  const foldAt = sendAt + 9;
  const fromDoor = prog(f, seam, endsOn("tienda", 16) - seam, ease.out);
  const tap = impact(f, sendAt, 24);
  const approach = prog(f, sendAt + 2, breakAt - sendAt - 2, ease.inOut);
  const folding = prog(f, foldAt, breakAt - foldAt, ease.inOut);
  const wallContact = prog(f, formAt, breakAt - formAt, ease.out);
  const wallYield = prog(f, endsOn("registrarte", 4), BREAK_TRAVEL, ease.out);
  const wallExit = prog(f, endsOn("comprar", 16), 39, ease.inOut);
  const rupture = prog(f, breakAt - 2, cue("para") - breakAt + 12, ease.inOut);
  const paperHit = impact(f, breakAt, 25);
  const tape = prog(f, endsOn("comprar", 30), 30, ease.inOut);
  const tuck = prog(f, endsOn("dile", 25), 25, ease.in);
  const clearLocal = prog(f, endsOn("dile", 4), 19, ease.inOut);
  const finalSet = cierreDeBucle(f, tl);
  if (clearLocal === 1 || finalSet === 1) return null;

  const flightX = mixValue(875, 535, approach) + rupture * 27 + tape * 36 - tuck * 42;
  const flightY = mixValue(1381, APERTURE_Y, approach) + rupture * 133 - tape * 78 - tuck * 95;
  const arrowSize = .25 + approach * .76 + rupture * 1.95;
  const reflection = Math.max(tap * .52, paperHit * .91);
  const handoffShift = (1 - fromDoor) * 1300;

  return (
    <AbsoluteFill style={{ perspective: 1400, clipPath: `inset(${finalSet * 100}% 0 0)`, opacity: 1 - clearLocal }}>
      <AbsoluteFill style={{ clipPath: `inset(${CAPTION_GAP}px 0 0)` }}>
        <CajaLuz id="enlace-caja" pose={{
          x: CAJA_FRONTAL.x + fromDoor * 640,
          y: CAJA_FRONTAL.y + fromDoor * 340,
          scale: CAJA_FRONTAL.scale + fromDoor * .18,
          yaw: CAJA_FRONTAL.yaw - fromDoor * 63,
          opening: CAJA_FRONTAL.opening - fromDoor * .84,
          light: CAJA_FRONTAL.light * (1 - fromDoor * .87),
          interior: 1 - fromDoor,
        }} style={{ clipPath: fromDoor > 0 ? `inset(0 0 0 ${fromDoor * 100}%)` : undefined }} />

        <CheckoutWall closed={wallContact} open={wallYield * .66} phase={lens.luz} style={{
          transformOrigin: "540px 496px", transform: `translate(${(1 - wallContact) * 700 + wallYield * 93}px, ${(1 - wallContact) * 1450 + wallExit * 1550 + 76}px)
            perspective(1600px) rotateY(${22 - wallYield * 37}deg) rotateX(${wallYield * -18}deg)`,
          filter: `blur(${paperHit * 2.5 + lens.desenfoque * wallContact * .34}px)`,
          opacity: (1 - wallExit) ** 2,
        }} />
        <FormularioPartido split={wallYield} emphasis={paperHit} style={{ top: 634,
          transform: `translate(${(1 - wallContact) * 680 - wallExit * 249}px, ${(1 - wallContact) * 1360 + wallExit * 1480}px)
            perspective(1500px) rotateY(${17 - wallYield * 22 - wallExit * 42}deg) rotateZ(${lens.giro * wallContact * .67 - wallExit * 24}deg)`,
          filter: `drop-shadow(0 28px 43px #160B06) blur(${paperHit * 2.1}px)`,
          opacity: (1 - wallExit) ** 2,
        }} />

        <Mensaje fold={folding} tap={tap} playhead={prog(f, seam, sendAt - seam, ease.linear)} style={{
          top: SEND_TOP + handoffShift - folding * 256 + lens.y * fromDoor * .24,
          transform: `translateX(${(1 - fromDoor) * 426 - folding * 43 + lens.x * fromDoor * .26}px)
            rotate(${(1 - fromDoor) * 18 + lens.giro * .35 + folding * 28}deg) rotateY(${(1 - fromDoor) * -54 + folding * 61}deg) scale(${.98 + fromDoor * .04 - folding * .57})`,
          clipPath: `inset(0 0 ${folding * 100}% 0)`,
          filter: `blur(${Math.sin(folding * Math.PI) * 3 + lens.desenfoque * .15}px)`,
        }} />

        <BordesDePapel x={flightX} y={flightY} spread={rupture} light={reflection} remaining={1 - tape} />
        <AvionPlegado width={PLANE_WIDTH} light={reflection} style={{ position: "absolute", left: flightX - PLANE_WIDTH / 2, top: flightY - 151,
          transform: `translateY(${Math.sin(t * 13) * 18 * (1 - tuck)}px) rotate(${-10 - approach * 13 + rupture * 50 - tape * 54}deg)
            rotateY(${-12 + approach * 42 - rupture * 49}deg) rotateX(${approach * 17 - rupture * 26}deg) scale(${arrowSize * (1 - tape * .67)})`,
          clipPath: `inset(${(1 - prog(f, sendAt + 2, 12)) * 100}% 0 ${tape * 100}% 0)`,
          filter: `drop-shadow(0 35px 36px #3E190EB8) blur(${Math.sin(approach * Math.PI) * 2.5}px)`,
        }} />

        <CintaEnviada fold={1 - tape * .89} light={lens.luz} style={{ left: flightX - 655, top: flightY - 180,
          transformOrigin: "center center",
          transform: `perspective(1400px) rotate(${-28 + tape * 19 + tuck * 4}deg) rotateX(${40 - tape * 36}deg) scale(${.46 + tape * .48 + tuck * .21})`,
          clipPath: `inset(${(1 - tape) * 49}% ${tuck * 49}% ${(1 - tape) * 47}% ${tuck * 49}%)`,
          opacity: (1 - prog(f, cue("dile"), 13, ease.inOut)) * Math.min(1, tape * 1.6),
          filter: `drop-shadow(0 26px 69px rgba(255,112,35,${.29 + reflection * .35}))`,
        }} />
      </AbsoluteFill>

      <Reflejos centerX={flightX} centerY={flightY} energy={reflection} progress={paperHit > 0 ? rupture : 1 - tap} />
    </AbsoluteFill>
  );
};
Cierre.keep = true;
