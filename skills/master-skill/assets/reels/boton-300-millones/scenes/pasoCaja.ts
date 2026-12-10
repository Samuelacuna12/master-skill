import { ease, prog } from "../../../src/engine";
import type { Timeline } from "../../../src/engine/timeline";
import { wordFrame } from "./mundo";
import type { PoseAnuncio } from "./objetos/Anuncio";

export function anuncioEnPaso(f: number, tl: Timeline): PoseAnuncio {
  const leaveQueue = wordFrame(tl, "truco", "gente") + 6;
  const pagaste = wordFrame(tl, "remate", "pagaste");
  const settle = prog(f, leaveQueue, pagaste - leaveQueue, ease.inOut);
  const rise = prog(f, leaveQueue - 6, pagaste - leaveQueue + 6, ease.out);
  return {
    x: 534 - (1 - settle) * 1006,
    y: 662 + (1 - rise) * 240,
    scale: .73 + settle * .55,
    yaw: -9 - (1 - settle) * 39,
    glow: 0,
    pulse: ((f / tl.fps) * 1.3) % 1,
  };
}

export function pistaEnPaso(f: number, tl: Timeline) {
  const queue = wordFrame(tl, "truco", "gente");
  const checkout = wordFrame(tl, "remate", "pagaste");
  const arrive = prog(f, queue, checkout - queue, ease.inOut);
  return {
    progress: f / tl.fps * .83 % 1,
    light: .26 + arrive * .27,
    y: (1 - arrive) * 995,
  };
}
