import type { Timeline } from "../../../src/engine/timeline";
import { beats, type Beat, type BeatId, type SceneId } from "./beats";

export type Marca = Beat & { escena: SceneId; frame: number };

const cache = new WeakMap<Timeline, readonly Marca[]>();

export function marcas(tl: Timeline): readonly Marca[] {
  const saved = cache.get(tl);
  if (saved) return saved;
  const resolved = tl.scenes.flatMap((scene) => {
    if (!Object.prototype.hasOwnProperty.call(beats, scene.id)) throw new Error(`Escena sin contrato: ${scene.id}`);
    const id = scene.id as SceneId;
    const plan: readonly Beat[] = beats[id];
    return plan.map((beat) => ({
      ...beat,
      escena: id,
      frame: tl.cue(beat.cue, beat.nth, scene.index),
    }));
  });
  cache.set(tl, resolved);
  return resolved;
}

export function cuadroDe<Id extends SceneId>(tl: Timeline, escena: Id, id: BeatId<Id>): number {
  const mark = marcas(tl).find((beat) => beat.escena === escena && beat.id === id);
  if (mark) return mark.frame;
  throw new Error(`Falta el plano "${id}" en ${escena}`);
}
