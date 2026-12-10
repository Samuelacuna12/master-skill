import type { Scene, Timeline } from "../../../src/engine/timeline";
import { LEAD } from "../../../src/engine/Stage";
import { ease, prog } from "../../../src/engine";
import type { SceneId } from "./beats";
import { impact, mixValue, toma } from "./ritmo";

export const CAMERA_DEPTH = 1280;

const HOME = { x: 537, y: 1012, width: 1133, scale: 1.05, tilt: 21, yaw: -12, roll: -8, peel: 0.045, clock: 0, press: 0.62 };
type Pose = typeof HOME;
type Reference = { scene: SceneId; word: string; nth?: number };
type Move = Reference & { travel: number; pose: Partial<Pose> };

const poses: readonly Move[] = [
  { scene: "hook", word: "tienda", travel: 15, pose: { x: 530, y: 1029, tilt: 4, yaw: 5, roll: -4, scale: 1.12, press: 0.97 } },
  { scene: "hook", word: "tiene", travel: 20, pose: { x: 507, y: 1097, tilt: 30, yaw: -21, roll: -13, scale: 1.15, press: 0.74 } },
  { scene: "hook", word: "este", travel: 15, pose: { x: 616, y: 1018, tilt: 48, yaw: 23, roll: 8, scale: 1.11, press: 0.24 } },
  { scene: "hook", word: "botón", travel: 16, pose: { x: 587, y: 1085, tilt: 33, yaw: 26, roll: 3, scale: 1.08, press: 0.27 } },
  { scene: "hook", word: "quítalo", travel: 22, pose: { x: 501, y: 1195, tilt: 13, yaw: -13, roll: -11, scale: 1.16, width: 1148, peel: 0.35, press: 0.08 } },
  { scene: "hook", word: "ya", travel: 20, pose: { x: 574, y: 1165, tilt: 23, yaw: 20, roll: 6, scale: 1.06, peel: 0.15, press: 0.64 } },
  { scene: "hook", word: "costaba", travel: 28, pose: { x: 480, y: 1440, tilt: 47, yaw: -9, roll: -9, scale: 1.03, peel: 0.12, press: 0.72 } },
  { scene: "hook", word: "trescientos", travel: 18, pose: { x: 530, y: 1580, tilt: 26, yaw: 9, roll: 4, scale: 1.01, peel: 0.075, press: 0.24 } },
  { scene: "hook", word: "millones", travel: 26, pose: { x: 635, y: 1510, tilt: 37, yaw: 24, roll: 10, scale: 1.11 } },
  { scene: "hook", word: "año", travel: 19, pose: { x: 485, y: 1450, tilt: 20, yaw: -19, roll: -8, peel: 0.19, press: 0.8 } },
  { scene: "hook", word: "enseñar", travel: 31, pose: { x: 481, y: 1110, tilt: 19, yaw: -12, roll: -6, scale: 1.12, peel: 0.095, press: 0.03 } },
  { scene: "hook", word: "cuál", travel: 21, pose: { x: 557, y: 1030, tilt: 23, yaw: 23, roll: 6, scale: 1.08, peel: 0.36 } },
  { scene: "hook", word: "sesenta", travel: 26, pose: { x: 542, y: 1038, tilt: 3, yaw: -6, roll: -6, scale: 0.93, peel: 0, clock: 0.72 } },
  { scene: "hook", word: "segundos", travel: 28, pose: { x: 540, y: 1000, tilt: 0, yaw: 0, roll: 0, clock: 1, scale: 1 } },
  { scene: "pantalla", word: "Mira", travel: 29, pose: { x: 552, y: 1060, tilt: 1, yaw: -2, roll: 4, scale: 1.3, clock: 0.93, peel: 0.055 } },
  { scene: "pantalla", word: "pasaba", travel: 17, pose: { x: 601, y: 1530, tilt: 32, yaw: -10, roll: 7, scale: 1.06, clock: 0.1, peel: 0.23 } },
  { scene: "pantalla", word: "carrito", travel: 26, pose: { x: 530, y: 1724, tilt: 17, yaw: -12, roll: -4, scale: 0.95, clock: 0, peel: 0.05 } },
  { scene: "pantalla", word: "pagar", travel: 30, pose: { x: 536, y: 1080, width: 892, tilt: 2, yaw: -1, roll: 0, scale: 0.95, peel: 0.05, press: 0.9 } },
  { scene: "pantalla", word: "pantalla", travel: 22, pose: { x: 572, y: 1598, width: 984, tilt: 13, yaw: 12, roll: 4, scale: 0.97, peel: 0.09, press: 0.34 } },
  { scene: "pantalla", word: "regístrate", travel: 24, pose: { x: 524, y: 1048, width: 1115, tilt: 5, yaw: -4, roll: -4, scale: 1.015, peel: 1.4, press: 0.16 } },
  { scene: "pantalla", word: "tres", travel: 49, pose: { x: 570, y: 1675, tilt: 37, yaw: -12, roll: 6, width: 1210, scale: 1.04, press: 0.02 } },
  { scene: "pantalla", word: "cuenta", travel: 25, pose: { x: 510, y: 1720, tilt: 25, yaw: 14, roll: -6, scale: 1.07 } },
  { scene: "tipos", word: "Uno", travel: 26, pose: { x: 493, y: 1750, tilt: 35, yaw: -19, roll: -11, scale: 1.06 } },
  { scene: "tipos", word: "cuenta", travel: 28, pose: { x: 526, y: 1748, tilt: 17, yaw: 14, roll: 5, scale: 0.98 } },
  { scene: "tipos", word: "producto", travel: 32, pose: { x: 595, y: 1720, tilt: 30, yaw: -18, roll: -4, scale: 1.06 } },
  { scene: "tipos", word: "Dos", travel: 23, pose: { x: 520, y: 1690, tilt: 44, yaw: 22, roll: 10, scale: 1.1 } },
  { scene: "tipos", word: "clave", travel: 25, pose: { x: 560, y: 1800, tilt: 16, yaw: -19, roll: -4, scale: 1.04, press: 0.58 } },
  { scene: "tercero", word: "tres", travel: 30, pose: { x: 505, y: 1690, tilt: 36, yaw: 16, roll: 6, press: 0.2 } },
  { scene: "tercero", word: "recuperar", travel: 31, pose: { x: 560, y: 1780, tilt: 17, yaw: -17, roll: -7, scale: 1.0 } },
  { scene: "tercero", word: "mil", travel: 27, pose: { x: 540, y: 1670, tilt: 39, yaw: 10, roll: 3, scale: 1.1, press: 0.4 } },
  { scene: "tercero", word: "cuatro", travel: 23, pose: { x: 508, y: 1760, tilt: 22, yaw: -13, roll: -12, scale: 1.06 } },
  { scene: "tercero", word: "compra", travel: 28, pose: { x: 585, y: 1625, tilt: 33, yaw: 14, roll: 6, scale: 1.12 } },
  { scene: "truco", word: "truco", travel: 31, pose: { x: 532, y: 1024, width: 1080, tilt: 15, yaw: -23, roll: -5, scale: 1.07, press: 0 } },
  { scene: "truco", word: "registrarse", travel: 36, pose: { x: 544, y: 1039, tilt: -3, yaw: 7, roll: 1, scale: 1.04, press: 0.65 } },
  { scene: "truco", word: "continuar", travel: 15, pose: { x: 540, y: 1031, tilt: 4, yaw: -1, roll: 0, scale: 1.08, press: 0.02 } },
  { scene: "truco", word: "compró", travel: 24, pose: { x: 563, y: 1585, tilt: 47, yaw: 12, roll: 4, scale: 1.04 } },
  { scene: "truco", word: "cinco", travel: 20, pose: { x: 525, y: 1703, tilt: 35, yaw: -14, roll: -5 } },
  { scene: "truco", word: "gente", travel: 32, pose: { x: 504, y: 1775, tilt: 27, yaw: 15, roll: -8, scale: 0.98 } },
  { scene: "remate", word: "pagaste", travel: 24, pose: { x: 530, y: 1720, tilt: 29, yaw: -15, roll: -5 } },
  { scene: "remate", word: "puerta", travel: 29, pose: { x: 579, y: 1670, tilt: 38, yaw: 14, roll: 7, press: 0.56 } },
  { scene: "remate", word: "caja", travel: 21, pose: { x: 506, y: 1770, tilt: 16, yaw: -9, roll: -3, press: 0.03 } },
  { scene: "cierre", word: "tienda", travel: 24, pose: { x: 600, y: 1760, tilt: 26, yaw: 10, roll: 8, scale: 1.01 } },
  { scene: "cierre", word: "registrarte", travel: 29, pose: { x: 526, y: 1608, tilt: 40, yaw: -12, roll: -9, scale: 1.11, press: 0.46 } },
  { scene: "cierre", word: "comprar", travel: 28, pose: { x: 612, y: 1590, tilt: 24, yaw: 16, roll: 8, scale: 1.03, press: 0.1, peel: 0.44 } },
  { scene: "cierre", word: "dile", travel: 25, pose: { x: 523, y: 1018, width: 1120, tilt: 23, yaw: -13, roll: -7, scale: 1.045, press: 0.82, peel: 0.054 } },
];

const fields = Object.keys(HOME) as (keyof Pose)[];
export function wordFrame(tl: Timeline, scene: SceneId, word: string, nth = 1): number {
  const match = tl.scenes.find((entry) => entry.id === scene);
  if (!match) throw new Error(`Falta la escena ${scene} para ${word}`);
  return tl.cue(word, nth, match.index);
}

function blendPose(from: Pose, to: Partial<Pose>, p: number): Pose {
  const pose = { ...from };
  fields.forEach((key) => {
    const target = to[key];
    if (target !== undefined) pose[key] = mixValue(from[key], target, p);
  });
  return pose;
}

export function cierreDeBucle(f: number, tl: Timeline): number {
  const last = wordFrame(tl, "cierre", "dile");
  return prog(f, last - 14, tl.frames - last + 13, ease.inOut);
}

function poseAt(f: number, tl: Timeline): Pose {
  let pose = HOME;
  for (const move of poses) {
    const at = wordFrame(tl, move.scene, move.word, move.nth);
    const progress = prog(f, at - move.travel, move.travel, ease.inOut);
    pose = blendPose(pose, move.pose, progress);
  }
  return pose;
}

function bridgeAt(f: number, tl: Timeline): { phase: number; coverage: number; track: number } {
  const handover = tl.scenes.slice(2, 5).find((scene) => Math.abs(scene.from - LEAD - f) <= 18);
  if (!handover) return { phase: 0, coverage: 0, track: 0 };
  const crossing = handover.from - LEAD;
  return {
    phase: prog(f, crossing - 18, 36, ease.inOut),
    coverage: prog(f, crossing - 18, 18, ease.in) * (1 - prog(f, crossing + 1, 17, ease.out)),
    track: handover.index,
  };
}

function fingerAt(f: number, tl: Timeline) {
  const hold = 1 - prog(f, wordFrame(tl, "hook", "ya"), 22, ease.in);
  const release = impact(f, wordFrame(tl, "hook", "este"), 17);
  const firstPush = impact(f, wordFrame(tl, "hook", "tiene"), 14);
  const grab = impact(f, wordFrame(tl, "hook", "quítalo"), 29);
  const pay = wordFrame(tl, "pantalla", "pagar");
  const touch = prog(f, pay - 25, 25, ease.inOut);
  const finish = wordFrame(tl, "cierre", "dile");
  const returnHand = prog(f, finish - 19, 19, ease.inOut);
  const landing = impact(f, finish, 18);
  return {
    opacity: Math.max(hold, returnHand, touch * (1 - prog(f, pay + 9, 27, ease.inOut))),
    x: mixValue(812, 792, touch) + release * 55 + grab * 95 + Math.sin(returnHand * Math.PI) * 164,
    y: mixValue(861 + hold * firstPush * 44, 957, touch) + 57 * release - grab * 23 - returnHand * 96,
    scale: mixValue(1.01, 0.76, touch) - grab * 0.09 + returnHand * 0.25,
    rotate: -9 - grab * 13 + release * 19 + touch * (1 - returnHand) * 12,
    pressure: Math.max(landing, hold * (0.64 + Math.sin(f * 0.22) * 0.22), touch * (1 - prog(f, pay + 6, 28))),
    pinch: grab,
  };
}

function cameraAt(f: number, tl: Timeline) {
  const active = [...tl.scenes].reverse().find((scene) => f >= scene.from - LEAD) ?? tl.scenes[0];
  const shot = (scene: Scene) => toma(f, tl.fps, scene.id as SceneId,
    (word, nth) => tl.cue(word, nth, scene.index));
  const current = shot(active);
  if (active.index === 0) return current;
  const arrival = prog(f, active.from - LEAD, 21, ease.inOut);
  if (arrival === 1) return current;
  const last = shot(tl.scenes[active.index - 1]);
  return {
    ...current,
    x: mixValue(last.x, current.x, arrival),
    y: mixValue(last.y, current.y, arrival),
    escala: mixValue(last.escala, current.escala, arrival),
    giro: mixValue(last.giro, current.giro, arrival),
    inclinacion: mixValue(last.inclinacion, current.inclinacion, arrival),
    luz: mixValue(last.luz, current.luz, arrival),
    energia: mixValue(last.energia, current.energia, arrival),
    desenfoque: mixValue(last.desenfoque, current.desenfoque, arrival),
  };
}

function sample(f: number, tl: Timeline) {
  const lens = cameraAt(f, tl);
  const pose = poseAt(f, tl);
  const t = f / tl.fps;
  const leadStrike = impact(f, wordFrame(tl, "hook", "tiene"), 14);
  const recoil = impact(f, wordFrame(tl, "hook", "este"), 17);
  const tugHit = impact(f, wordFrame(tl, "hook", "quítalo"), 22);
  const trick = wordFrame(tl, "truco", "truco");
  const hinge = impact(f, trick, 21);
  const sting = 0.25 * impact(f, wordFrame(tl, "hook", "año")) + 0.21 * hinge;
  const letterStart = wordFrame(tl, "truco", "registrarse");
  const letterEnd = wordFrame(tl, "truco", "continuar");
  const keyClick = impact(f, letterEnd, 23);
  const payStart = wordFrame(tl, "pantalla", "pagar");
  const register = wordFrame(tl, "pantalla", "regístrate");
  const chase = wordFrame(tl, "hook", "segundos");
  const tunnel = prog(f, chase + 3, Math.max(12, tl.scenes[1].from - chase + 12), ease.inOut);
  const rush = impact(f, wordFrame(tl, "cierre", "dile"), 17);
  const squish = sting * Math.sin(t * 42);
  const etiqueta = prog(f, payStart - 10, 10) * (1 - prog(f, payStart + 20, 15));
  return {
    ...pose,
    x: pose.x + lens.x * 0.54 + Math.sin(t * 7.1) * 18,
    y: pose.y + lens.y * 0.7 + Math.sin(t * 6.7) * (20 + rush * 60) + 31 * leadStrike - 25 * recoil - hinge * 38 + keyClick * 13,
    scale: pose.scale * (1 + (lens.escala - 1) * 0.26 + rush * 0.12 + recoil * 0.11 + hinge * .03 + keyClick * .04),
    tilt: pose.tilt + lens.inclinacion * 0.55 + squish * 30,
    yaw: pose.yaw + Math.sin(t * 4.7) * 7 - hinge * 12,
    roll: pose.roll + lens.giro * 0.65 + squish * 12 - tugHit * 4,
    press: Math.min(1.1, pose.press + sting + leadStrike * 0.23 + keyClick * .67),
    fill: 0.48 + Math.sin(t * 4.4) * 0.18 + lens.energia * 0.18,
    glow: lens.luz + sting + leadStrike * 0.21 + tugHit * 0.24 + keyClick * .42,
    blur: lens.desenfoque * 0.57 + sting * 4 + rush * 4,
    spin: t * 2.4,
    clockHand: 44 + (f - chase) * 5.5,
    tunnel: tunnel * (1 - prog(f, tl.scenes[1].from + 8, 12, ease.inOut)),
    registerLabel: prog(f, register - 5, 5) * (1 - prog(f, register + 47, 15)),
    continueLabel: prog(f, trick - 19, 19) * (1 - prog(f, letterEnd + 34, 17)),
    flip: prog(f, letterStart, letterEnd - letterStart, ease.inOut),
    payLabel: etiqueta,
    finger: fingerAt(f, tl),
    caseLabel: prog(f, wordFrame(tl, "hook", "trescientos") - 15, 15) * (1 - prog(f, wordFrame(tl, "hook", "enseñar") - 16, 18)),
  };
}

export type Mundo = ReturnType<typeof sample> & { bridge: ReturnType<typeof bridgeAt>; loop: number };

export function mundo(f: number, tl: Timeline): Mundo {
  const loop = cierreDeBucle(f, tl);
  const first = tl.scenes[0].from;
  if (loop === 1) return { ...sample(first, tl), bridge: bridgeAt(first, tl), loop };
  const current = sample(f, tl);
  if (loop === 0) return { ...current, bridge: bridgeAt(f, tl), loop };
  const home = sample(first + f - (tl.frames - 1), tl);
  type Scalar = Exclude<keyof typeof current, "finger">;
  const shift = (key: Scalar): number => mixValue(current[key], home[key], loop);
  return {
    ...current,
    x: shift("x"), y: shift("y"), width: shift("width"), scale: shift("scale"),
    tilt: shift("tilt"), yaw: shift("yaw"), roll: shift("roll"), press: shift("press"),
    fill: shift("fill"), glow: shift("glow"), blur: shift("blur"), spin: shift("spin"), peel: shift("peel"),
    finger: {
      x: mixValue(current.finger.x, home.finger.x, loop),
      y: mixValue(current.finger.y, home.finger.y, loop),
      opacity: mixValue(current.finger.opacity, home.finger.opacity, loop),
      pressure: mixValue(current.finger.pressure, home.finger.pressure, loop),
      pinch: mixValue(current.finger.pinch, home.finger.pinch, loop),
      rotate: mixValue(current.finger.rotate, home.finger.rotate, loop),
      scale: mixValue(current.finger.scale, home.finger.scale, loop),
    },
    bridge: bridgeAt(f, tl),
    loop,
  };
}
