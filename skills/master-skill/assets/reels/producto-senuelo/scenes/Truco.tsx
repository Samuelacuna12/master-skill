import { COLUMNS, DISPLAY_Y, type Direction } from "./direccion";
import { Editorial } from "./editorial";

export const trucoDirection: Direction<"truco"> = {
  vuelco: {
    camera: { x: -49, y: 126, zoom: 1.35, roll: -17, tilt: 15 },
    cards: {
      digital: { x: COLUMNS.left - 125, y: 1122, z: -123, ry: -31, light: .05, labelOpacity: 0 },
      decoy: { x: COLUMNS.center + 69, y: DISPLAY_Y + 88, z: 164, scale: 1.64, rx: -9, ry: 81, rz: -15, back: .12, peel: 0, labelOpacity: 0 },
      bundle: { x: COLUMNS.right + 121, y: 1199, z: -136, ry: 33, light: .44, labelOpacity: 0 },
    },
    fixture: { rails: 0 },
    counter: { light: .68 }, points: "vacant", hit: .78,
  },
  reverso: {
    camera: { x: -43, y: 130, zoom: 2.06, roll: 5, tilt: 3 },
    skin: "plain",
    cards: {
      digital: { x: -328, ry: -39, rz: -17 },
      decoy: { x: 544, y: 1124, z: 123, scale: 2.27, rx: -2, ry: 178, rz: -6, back: .29, light: 1, fold: .07 },
      bundle: { x: 1365, ry: 36, rz: 14, light: .28 },
    },
    counter: { light: 1 },
    hit: 1,
  },
  soporte: {
    camera: { x: 12, y: 61, zoom: 1.33, roll: -13, tilt: -8 },
    cards: {
      decoy: { x: 526, y: 1070, z: 45, scale: 1.79, rx: 11, ry: 127, rz: 12, back: .96, light: .92 },
      bundle: { x: COLUMNS.right + 114, z: -144, light: 0.39 },
    },
    counter: { light: .62 }, hit: .74,
  },
  palo: {
    camera: { x: 135, y: 19, zoom: 1.47, roll: 12, tilt: -14 },
    cards: {
      decoy: { x: 488, y: 965, z: 58, scale: 1.59, rx: 18, ry: 158, rz: 20, back: 1, light: .76 },
      bundle: { x: COLUMNS.right + 125, z: -117, ry: 21 },
    },
    counter: { light: .74 }, hit: .65,
  },
  cartel: {
    camera: { x: -20, y: 98, zoom: 1.23, roll: -4, tilt: 9 },
    cards: {
      decoy: { x: 552, y: 1231, z: 108, scale: 1.9, rx: 12, ry: -4, rz: -7, back: 0, light: .9 },
      digital: { x: 69, y: 1428, scale: .9, rx: 44, ry: -38, rz: 25, light: .27 },
      bundle: { x: 1041, y: 1336, z: -102, rx: 34, ry: 33, rz: 17, light: .44 },
    },
    points: "focus", counter: { light: .74 }, hit: .8,
  },
  lazo: {
    camera: { x: -89, y: 121, zoom: 1.22, roll: -14, tilt: -22 },
    cards: {
      decoy: { x: 283, y: 1306, z: -78, scale: 1.2, rx: 52, ry: -32, rz: -19, light: .28 },
      bundle: { x: 744, y: 1137, z: 111, scale: 1.49, rx: 31, ry: 33, rz: 17, light: .91, fold: .38, gift: .37 },
    },
    points: "fan",
    counter: { light: 0.82 },
    hit: 0.44,
  },
  "moño-alza": {
    camera: { x: -196, y: 123, zoom: 1.86, roll: 11, tilt: 10 },
    cards: {
      decoy: { x: 284, y: 1324, z: -121, scale: .88, rx: 58, ry: -39, rz: -27 },
      bundle: { x: 642, y: 1132, z: 87, scale: 1.88, rx: -20, ry: -21, rz: -16, light: 1, fold: .19, gift: .76 },
    },
    counter: { light: 0.94 },
    hit: 0.64,
  },
  regalo: {
    camera: { x: -81, y: 113, zoom: 1.13, roll: -5, tilt: -12 },
    cards: {
      digital: { x: 57, y: 1394, z: -96, scale: 1.03, rx: 47, ry: -36, rz: -30, light: .27 },
      decoy: { x: 424, y: 1251, z: -91, scale: 1.04, rx: 43, ry: -41, rz: -10, light: .43 },
      bundle: { x: 741, y: 1086, z: 137, scale: 2.16, rx: 16, ry: 16, rz: 13, light: 1, fold: .08, gift: 1 },
    },
    counter: { light: 1 },
    hit: 0.75,
  },
};

export function Truco() {
  return <Editorial scene="truco" moments={[
    { beat: "cartel", until: "lazo", text: "SEÑUELO", y: 540, size: 218, tone: "paper", style: "number" },
  ]} />;
}

Truco.keep = true;
