import type { Timeline } from "../../../src/engine/timeline";
import { ease, prog } from "../../../src/engine/moves";
import { beats, type Beat, type Plano, type SceneId } from "./beats";
import { lerp } from "./geometria";
import { CARD_IDS, CENTER_CAMERA, OPENING, type Camera, type Pose, type Recoil, type Shot } from "./direccion";
import { hookDirection } from "./Hook";
import { juegoDirection } from "./Juego";
import { terceraDirection } from "./Tercera";
import { trucoDirection } from "./Truco";
import { tiendaDirection } from "./Tienda";
import { remateDirection } from "./Remate";
import { applyCierreOrbit, cierreDirection } from "./Cierre";

type Directions = Readonly<Record<SceneId, Readonly<Partial<Record<string, Shot>>>>>;
const directions: Directions = {
  hook: hookDirection, juego: juegoDirection, tercera: terceraDirection,
  truco: trucoDirection, tienda: tiendaDirection, remate: remateDirection, cierre: cierreDirection,
};

const lenses: Record<Plano, Camera> = {
  macro: { ...CENTER_CAMERA, zoom: 1.24, tilt: 5 },
  primer: { ...CENTER_CAMERA, zoom: 1.11, tilt: -2 },
  split: { ...CENTER_CAMERA, zoom: 0.98, tilt: 2 },
  full: CENTER_CAMERA,
};

export type KeyPose = { frame: number; pose: Pose; hit: number; recoil?: Recoil; orbit?: true };
export type WorldState = {
  pose: Pose;
  from: Pose;
  to: Pose;
  amount: number;
  phase: number;
  hit: number;
  blur: number;
  frame: number;
};

const isSceneId = (id: string): id is SceneId => Object.prototype.hasOwnProperty.call(directions, id);
const clamp = (value: number) => Math.min(1, Math.max(0, value));

function patch(previous: Pose, shot: Shot, plano: Plano): Pose {
  if (shot.restore) return OPENING;
  return {
    camera: { ...lenses[plano], ...shot.camera },
    cards: {
      digital: { ...previous.cards.digital, ...shot.cards?.digital },
      decoy: { ...previous.cards.decoy, ...shot.cards?.decoy },
      bundle: { ...previous.cards.bundle, ...shot.cards?.bundle },
      competitor: { ...previous.cards.competitor, ...shot.cards?.competitor },
    },
    skin: shot.skin ?? previous.skin,
    points: shot.points ?? previous.points,
    counter: { ...previous.counter, ...shot.counter },
    clock: { ...previous.clock, ...shot.clock },
    fixture: { ...previous.fixture, ...shot.fixture },
  };
}

export function buildWorld(tl: Timeline): KeyPose[] {
  let pose = OPENING;
  const keys: KeyPose[] = [];
  for (const scene of tl.scenes) {
    if (!isSceneId(scene.id)) continue;
    const plan: readonly Beat[] = beats[scene.id];
    for (const beat of plan) {
      const shot = directions[scene.id][beat.id];
      if (!shot) throw new Error(`Falta coreografía en ${scene.id}/${beat.id}`);
      pose = patch(pose, shot, beat.plano);
      keys.push({
        frame: tl.cue(beat.cue, beat.nth, scene.index), pose, hit: shot.hit ?? 0.32, recoil: shot.recoil, orbit: shot.orbit,
      });
    }
  }
  return [...keys, { frame: tl.frames - 1, pose: OPENING, hit: 0 }];
}

function mixNumbers<T extends { [K in keyof T]: number }>(from: T, to: T, progress: number): T {
  const result = { ...from };
  for (const key in result) {
    result[key] = (from[key] + (to[key] - from[key]) * progress) as T[typeof key];
  }
  return result;
}

function mixPose(from: Pose, to: Pose, amount: number): Pose {
  const cards = { ...from.cards };
  for (const id of CARD_IDS) cards[id] = mixNumbers(from.cards[id], to.cards[id], amount);
  return {
    camera: mixNumbers(from.camera, to.camera, amount),
    cards,
    skin: amount < 0.5 ? from.skin : to.skin,
    points: amount < 0.5 ? from.points : to.points,
    counter: mixNumbers(from.counter, to.counter, amount),
    clock: mixNumbers(from.clock, to.clock, amount),
    fixture: mixNumbers(from.fixture, to.fixture, amount),
  };
}

function travel(f: number, start: number, duration: number, hit: number) {
  const accent = prog(f, start + duration * 0.24, duration * 0.76, ease.inOut);
  const lead = prog(f, start, duration, ease.inOut);
  return lerp(lead, accent, clamp(hit));
}

export function sampleWorld(f: number, tl: Timeline, keys: readonly KeyPose[]): WorldState {
  const last = tl.frames - 1;
  const phase = f === last ? 0 : Math.PI * 2 * f / Math.max(1, last);
  if (f === last || f === 0) {
    return { pose: OPENING, from: OPENING, to: OPENING, amount: 0, phase, hit: 0, blur: 0, frame: 0 };
  }

  const next = keys.findIndex(({ frame }) => frame > f);
  const from = keys[Math.max(0, next - 1)];
  const to = keys[next];
  const span = Math.max(1, to.frame - from.frame);
  const amount = travel(f, from.frame, span, to.hit);
  const previous = travel(f - 1, from.frame, span, to.hit);
  const pose = mixPose(from.pose, to.pose, amount);
  if (to.orbit) applyCierreOrbit(pose, from.pose, to.pose, amount);

  const recovery = Math.max(1, Math.min(tl.fps * 0.34, span * 0.74));
  const kick = Math.sin(prog(f, from.frame, recovery, ease.out) * Math.PI * 2);
  const accent = from.hit * kick;
  const speed = Math.max(0, amount - previous);
  const envelope = Math.min(1, (1 - f / last) * 16);
  pose.camera.zoom += (Math.sin(phase * 21) * 0.021 + accent * 0.036) * envelope;
  pose.camera.roll += (Math.sin(phase * 17) * 1.3 + accent * 1.9) * envelope;
  pose.camera.x += Math.sin(phase * 33) * 13 * envelope;
  pose.camera.y += (Math.sin(phase * 25) * 14 - accent * 22) * envelope;
  for (const [index, id] of CARD_IDS.entries()) {
    const sign = index % 2 === 0 ? 1 : -1;
    const card = pose.cards[id];
    card.z += Math.sin(phase * (12 + index)) * 17 * envelope;
    card.rz += (Math.sin(phase * (14 + index)) * 2 + sign * accent * 3) * envelope;
    card.y += (Math.sin(phase * (22 + index)) * (5 + index) + sign * accent * 11) * envelope;
  }
  if (from.recoil) {
    const { card, rise, pitch } = from.recoil;
    const settle = prog(f, from.frame, Math.min(tl.fps * 0.23, span), ease.inOut);
    const lift = Math.sin(Math.PI * settle);
    pose.cards[card].y -= rise * lift;
    pose.cards[card].rx += pitch * lift;
  }
  return { pose, from: from.pose, to: to.pose, amount, phase, hit: Math.abs(accent), blur: speed * Math.min(42, 18 + to.hit * 22), frame: f };
}
