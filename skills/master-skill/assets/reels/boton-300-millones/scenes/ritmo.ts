import { ease, prog } from "../../../src/engine";
import { beats, type Plano, type SceneId } from "./beats";

export type Cue = (word: string, nth?: number) => number;

const LENSES = {
  full: { zoom: 1, y: 4, pitch: 2 },
  split: { zoom: 0.96, y: 25, pitch: -7 },
  primer: { zoom: 1.06, y: -14, pitch: 7 },
  macro: { zoom: 1.13, y: -28, pitch: -3 },
} satisfies Record<Plano, { zoom: number; y: number; pitch: number }>;

export const mixValue = (from: number, to: number, p: number): number =>
  from + (to - from) * p;

export function impact(f: number, at: number, frames = 28): number {
  return prog(f, at - 10, 10, ease.in) * (1 - prog(f, at, frames, ease.out));
}

export function toma(f: number, fps: number, id: SceneId, cue: Cue) {
  const shots = beats[id];
  const lead = Math.round(fps * 0.32);
  let beat = shots[0];
  let { zoom, y: offset, pitch } = LENSES[beat.plano];
  let lateral = 1;
  let avance = 0;
  let energia = 0;
  let desenfoque = 0;

  for (const [index, shot] of shots.entries()) {
    const at = cue(shot.cue, shot.nth);
    if (f < at - lead) break;
    const lens = LENSES[shot.plano];
    beat = shot;
    avance = prog(f, at - lead, lead, ease.inOut);
    zoom = mixValue(zoom, lens.zoom, avance);
    offset = mixValue(offset, lens.y, avance);
    pitch = mixValue(pitch, lens.pitch, avance);
    lateral = mixValue(lateral, index % 2 === 0 ? 1 : -1, avance);
    energia = Math.max(energia, impact(f, at));
    desenfoque = Math.max(desenfoque, Math.sin(avance * Math.PI) ** 2 * 4.5);
  }

  const t = f / fps;
  const x = lateral * 38 + Math.sin(t * 5.1) * 24;
  const y = offset + Math.sin(t * 4.3 + 1) * 27;
  const escala = zoom + Math.sin(t * 5.8) * 0.026 + energia * 0.036;
  const giro = lateral * 3.6 + Math.sin(t * 4.7) * 1.7;
  const inclinacion = pitch + Math.sin(t * 2.9) * 2.5;
  const luz = Math.min(1, 0.57 + Math.sin(t * 7.5) * 0.18 + energia * 0.25);
  return { beat, plano: beat.plano, avance, energia, x, y, escala, giro, inclinacion, desenfoque, luz };
}
