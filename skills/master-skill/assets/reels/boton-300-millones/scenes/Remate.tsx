import React from "react";
import { AbsoluteFill } from "remotion";
import { ease, prog, useReel, useScene } from "../../../src/engine";
import { LEAD } from "../../../src/engine/Stage";
import { Anuncio, Moneda } from "./objetos/Anuncio";
import { CAJA_FRONTAL, CAJA_LATERAL, CajaLuz } from "./objetos/CajaLuz";
import { Shopper } from "./objetos/CheckoutScenery";
import { PistaCompra, Reflejos } from "./objetos/ViaCompra";
import { anuncioEnPaso, pistaEnPaso } from "./pasoCaja";
import { impact, mixValue, toma } from "./ritmo";

const COIN_LENGTH = 34;
const DOOR_RELEASE = 19;
const BUYER_REVEAL = 38;

export const Remate: React.FC & { keep?: boolean } = () => {
  const { f, fps, scene, cue, cueEnd, endsOn } = useScene();
  const { tl } = useReel();
  const lens = toma(f, fps, "remate", cue);
  const time = f / fps;
  const handoffIn = scene.from - LEAD;
  const handoffOut = scene.to - LEAD;
  const adBase = anuncioEnPaso(f, tl);
  const transferRail = pistaEnPaso(f, tl);
  const adToRail = prog(f, endsOn("traer", 20), cueEnd("traer") - endsOn("traer", 20), ease.inOut);
  const adToDoor = prog(f, endsOn("puerta", 20), 27, ease.in);
  const coinStart = Math.max(handoffIn, endsOn("pagaste", COIN_LENGTH));
  const injection = prog(f, coinStart, cue("pagaste") - coinStart, ease.inOut);
  const sink = prog(f, cue("pagaste"), 15, ease.in);
  const springBack = impact(f, cue("pagaste"), 22);
  const emergence = prog(f, cue("pagaste") - 1, BUYER_REVEAL, ease.out);
  const walk = prog(f, endsOn("cliente", 30), cue("puerta") - endsOn("cliente", 30), ease.inOut);
  const anticipation = prog(f, endsOn("cierres", 24), cue("puerta") - endsOn("cierres", 24), ease.inOut);
  const doorOpens = prog(f, endsOn("caja", DOOR_RELEASE), DOOR_RELEASE, ease.in);
  const aperture = prog(f, cue("caja"), handoffOut - cue("caja"), ease.out);
  const passes = prog(f, cue("caja"), handoffOut - cue("caja"), ease.inOut);
  const flash = impact(f, cue("caja"), 28);
  const doorLight = mixValue(CAJA_LATERAL.light * (1 - anticipation * .52), CAJA_FRONTAL.light, doorOpens);
  const afterTransfer = prog(f, handoffIn, cue("pagaste") - handoffIn, ease.inOut);
  const seam = afterTransfer * (1 - passes);
  const light = Math.max(lens.luz * .54, doorLight);
  const clientClose = prog(f, endsOn("cliente", 22), 29, ease.inOut) * (1 - prog(f, cue("cierres"), 19));
  const adScale = adBase.scale - adToRail * .50 - adToDoor * .19 + springBack * .021 + clientClose * .07;
  const adX = adBase.x - adToRail * 246 - adToDoor * 719 + lens.x * seam * .31 - clientClose * 69;
  const adY = adBase.y + lens.y * seam * .23 + adToRail * 48 + adToDoor * 385 + springBack * 14 - clientClose * 52;
  const slotX = adX - 22;
  const slotY = adY + 367 + 195 * adScale;
  const coinX = mixValue(-249, slotX, injection);
  const coinY = mixValue(706, slotY - 184, injection) + sink * 132 - Math.sin(injection * Math.PI) * 86;
  const coinScale = 1.19 - injection * .55 - sink * .2;
  const approach = prog(f, endsOn("cierres", 22), cue("puerta") - endsOn("cierres", 22), ease.inOut);
  const rebound = impact(f, cue("puerta"), 23);
  const gait = time * 1.78 + 1.62 * walk;
  const buyerX = 425 + 53 * emergence + 194 * walk + lens.x * .37 - 41 * rebound - passes * 179 - clientClose * 74;
  const buyerY = 925 + 156 * emergence - 46 * walk - 148 * passes - clientClose * 87 - Math.abs(Math.sin(gait * Math.PI * 2)) * 12;
  const buyerScale = (.45 + .47 * emergence + .12 * approach + clientClose * .31) * (1 - passes * .69);
  const hand = Math.min(1, .24 + approach * .74 * (1 - passes) - rebound * .15 + clientClose * .28);

  return (
    <AbsoluteFill style={{ perspective: 1400, clipPath: "inset(520px 0 0)" }}>
      <PistaCompra id="enlace-via" progress={transferRail.progress} light={mixValue(transferRail.light, light, seam)}
        style={{ transform: `translate(${lens.x * seam * .4}px, ${transferRail.y + passes * 1100 + lens.y * seam * .43}px) rotate(${lens.giro * seam * .55}deg)`,
          transformOrigin: "center top" }} />

      <CajaLuz id="enlace-caja" pose={{
        x: mixValue(CAJA_LATERAL.x, CAJA_FRONTAL.x, aperture) + anticipation * (1 - aperture) * 63 + lens.x * seam * .49,
        y: mixValue(CAJA_LATERAL.y, CAJA_FRONTAL.y, aperture) - (adToRail * 73 + anticipation * 51) * (1 - aperture) + lens.y * seam * .48,
        scale: mixValue(CAJA_LATERAL.scale, CAJA_FRONTAL.scale, aperture) + anticipation * (1 - aperture) * .15,
        yaw: mixValue(CAJA_LATERAL.yaw, CAJA_FRONTAL.yaw, aperture) - anticipation * (1 - aperture) * 18,
        opening: mixValue(CAJA_LATERAL.opening - anticipation * .68, CAJA_FRONTAL.opening, doorOpens),
        light: doorLight,
        interior: aperture,
      }} />

      <Anuncio {...adBase} x={adX} y={adY} yaw={adBase.yaw + adToRail * 23 + adToDoor * 31} glow={springBack} scale={adScale} />

      <Shopper id="remate-cliente" step={gait} pose="chaqueta" gesture={hand} light={Math.min(1, .23 + light + flash * .21)} style={{
        position: "absolute", left: buyerX, top: buyerY, width: 370 * buyerScale, height: 670 * buyerScale,
        transformOrigin: "45% 85%", transform: `perspective(960px) rotateY(${-22 + walk * 30}deg) rotate(${-4 + hand * 8 - rebound * 6}deg)`,
        clipPath: `inset(${(1 - emergence) * 100}% 0 ${passes * 100}% 0)`,
        filter: `drop-shadow(0 0 ${17 + doorOpens * 14}px rgba(255,142,68,.32)) drop-shadow(10px 17px 11px #170C08)`,
      }} />

      <Moneda id="moneda-anuncio" turn={-128 + 295 * injection + 62 * sink} roll={11 - injection * 25} scale={coinScale} style={{
        position: "absolute", left: coinX - 150, top: coinY,
        filter: `drop-shadow(0 25px 28px #1D0B0580) blur(${Math.sin(injection * Math.PI) * 4.2}px)`,
        clipPath: `inset(0 0 ${sink * 100}% 0)`,
      }} />

      <Reflejos centerX={slotX} centerY={slotY} energy={.79 * springBack} progress={1 - springBack} />
      <Reflejos centerX={556} centerY={1161} energy={Math.min(1, flash * 1.06)} progress={prog(f, cue("caja"), 26)} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, bottom: 0,
        opacity: flash * .43, pointerEvents: "none",
        background: "radial-gradient(ellipse at 52% 58%,#FFE0AE 2%,#FF861970 34%,#FF7A1A00 67%)" }} />
    </AbsoluteFill>
  );
};
Remate.keep = true;
