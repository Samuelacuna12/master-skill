import { ease, prog, useScene } from "../../../src/engine";
import { OPENING, SCREEN, type Direction, type Pose } from "./direccion";
import { lerp } from "./geometria";
import { Rastro } from "./objetos/Rastro";

const PACK = { labelOpacity: 0, back: 0, fold: 0, gift: 0, web: 0, peel: 0, opacity: 1 };
const PIVOT = { x: SCREEN.width / 2, y: 1202 };
const TURN = Math.PI * 2;
const TRIO = ["digital", "decoy", "bundle"] as const;
const start = OPENING.cards;

/** Interpolar el ángulo y el radio mantiene una órbita real entre poses y conserva los extremos. */
export function applyCierreOrbit(pose: Pose, from: Pose, to: Pose, progress: number) {
  if (progress <= 0 || progress >= 1) return;
  const bank = Math.sin(Math.PI * progress);
  for (const id of TRIO) {
    const a = from.cards[id];
    const b = to.cards[id];
    const aAngle = Math.atan2(a.y - PIVOT.y, a.x - PIVOT.x);
    const bAngle = Math.atan2(b.y - PIVOT.y, b.x - PIVOT.x);
    const sweep = (bAngle - aAngle + TURN) % TURN;
    const angle = aAngle + sweep * progress;
    const radius = lerp(Math.hypot(a.x - PIVOT.x, a.y - PIVOT.y), Math.hypot(b.x - PIVOT.x, b.y - PIVOT.y), progress);
    const card = pose.cards[id];
    card.x = PIVOT.x + Math.cos(angle) * radius;
    card.y = PIVOT.y + Math.sin(angle) * radius;
    card.z += Math.sin(angle) * bank * 74;
    card.ry += Math.cos(angle) * bank * 23;
  }
}

export const cierreDirection: Direction<"cierre"> = {
  alcance: {
    camera: { x: -20, y: 101, zoom: 1.14, roll: -6, tilt: 7 }, points: "focus",
    cards: {
      digital: { ...PACK, x: 169, y: 1053, z: 52, scale: 1.52, rx: -15, ry: -18, rz: -43, light: 0.38 },
      decoy: { ...PACK, x: 541, y: 963, z: 136, scale: 1.49, rx: 19, ry: 27, rz: -7, light: 0.16 },
      bundle: { ...PACK, x: 790, y: 1257, z: 188, scale: 1.69, rx: -8, ry: -15, rz: 24, light: 0.94 },
    },
    counter: { light: 0.91 }, fixture: { rails: 0, tags: 0 }, hit: 0.72,
  },
  agarre: {
    camera: { x: -38, y: 96, zoom: 1.22, roll: 13, tilt: -14 }, skin: "hook", points: "ring",
    cards: {
      digital: { ...PACK, x: 633, y: 1042, z: 151, scale: 1.57, rx: 16, ry: 26, rz: 31, light: 0.67 },
      decoy: { ...PACK, x: 705, y: 1285, z: 72, scale: 1.52, rx: 26, ry: -27, rz: 69, light: 0.37 },
      bundle: { ...PACK, x: 461, y: 1366, z: 221, scale: 1.75, rx: 13, ry: -17, rz: 98, light: 1 },
    },
    counter: { light: 1 }, hit: 0.97, orbit: true,
  },
  carga: {
    camera: { x: 15, y: 166, zoom: 1.34, roll: -8, tilt: 18 }, points: "ring",
    cards: {
      digital: { x: 617, y: 1297, z: 23, scale: 1.48, rx: 39, ry: -26, rz: 121, light: 0.54 },
      decoy: { x: 448, y: 1290, z: 117, scale: 1.55, rx: 34, ry: 16, rz: 154, light: 0.25 },
      bundle: { x: 450, y: 1122, z: 173, scale: 1.72, rx: 15, ry: 24, rz: 183, light: 1 },
    },
    counter: { light: 0.91 }, hit: 0.84, orbit: true,
  },
  lanza: {
    camera: { ...OPENING.camera, x: OPENING.camera.x + 9, y: OPENING.camera.y + 48, zoom: 1.22, roll: OPENING.camera.roll - 8 },
    points: "fan",
    cards: {
      digital: { ...start.digital, x: 186, y: 1132, z: 333, rx: 29, ry: -25, rz: -31, light: 0.68 },
      decoy: { ...start.decoy, x: 558, y: 894, z: 132, rx: -18, ry: 9, rz: 12, light: 0.21 },
      bundle: { ...start.bundle, x: 835, y: 1227, z: 350, rx: 5, ry: 27, rz: 30, light: 1 },
      competitor: start.competitor,
    },
    counter: OPENING.counter, clock: OPENING.clock, hit: 1,
  },
};

export function Cierre() {
  const { f, fps, cue, scene } = useScene();
  const start = cue("quieres");
  const coil = cue("hoy");
  const impact = cue("Entonces");
  const rise = Math.round(fps * 0.22);
  const finalFrame = scene.to - 1;
  const turn = prog(f, start, coil - start, ease.inOut);
  const gather = prog(f, start, rise, ease.out) * (1 - prog(f, coil, impact - coil, ease.in));
  const burst = prog(f, impact - 5, 5, ease.in) * (1 - prog(f, impact, finalFrame - impact, ease.out));
  const spill = prog(f, impact - 5, finalFrame - impact + 5, ease.out);
  return <Rastro turn={turn} gather={gather} burst={burst} spill={spill} />;
}
Cierre.keep = true;
