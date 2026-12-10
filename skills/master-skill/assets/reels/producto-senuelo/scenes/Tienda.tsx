import { COLUMNS, DISPLAY_Y, OFFSTAGE, type Direction } from "./direccion";
import { Editorial } from "./editorial";

const SLOT_Y = DISPLAY_Y + 112;
const SEATED = { y: SLOT_Y, z: 22, scale: 0.96, rx: 0, ry: 0, rz: 0, fold: 0, gift: 0 } as const;

export const tiendaDirection: Direction<"tienda"> = {
  superficie: {
    camera: { x: -86, y: 127, zoom: 1.64, roll: -14, tilt: 20 },
    cards: {
      digital: { x: 66, y: 1284, z: 47, rx: -14, ry: -29, rz: 28, light: 0.42 },
      decoy: { x: COLUMNS.center + 45, y: 1792, z: -85, rx: 33, ry: 16, rz: -27, light: 0.26 },
      bundle: { x: 749, y: 1274, z: 61, scale: 1.37, rx: 39, ry: -18, rz: 22, light: 0.87, gift: 0.36 },
    },
    counter: { shop: 0.24, gap: 0, light: 0.95 },
    points: "focus",
    hit: 0.79,
  },
  tienda: {
    camera: { x: 44, y: 64, zoom: 1.09, roll: 6, tilt: -13 },
    skin: "store",
    cards: {
      digital: { x: -96, y: 667, z: 115, scale: 1.17, rx: 29, ry: 59, rz: -21, light: 0.34, labelOpacity: 0 },
      decoy: { ...SEATED, x: COLUMNS.center, y: OFFSTAGE.low, z: 12, rx: -12, rz: -10, labelOpacity: 0 },
      bundle: { x: 1092, y: 1414, z: 95, scale: 1.2, rx: 11, ry: -42, rz: 24, light: 0.76, gift: 0, labelOpacity: 0 },
    },
    counter: { shop: 1, gap: 0, light: 0.87 },
    fixture: { rails: 0.22 },
    points: "shop",
    hit: 0.94,
  },
  sencillo: {
    camera: { x: 362, y: 157, zoom: 1.48, roll: 11, tilt: 19 },
    cards: {
      digital: { ...SEATED, x: COLUMNS.left + 92, y: SLOT_Y - 37, z: 157, scale: 1.48, rx: -13, ry: -14, rz: -16, light: 0.47, labelOpacity: 1 },
      bundle: { x: 1040, y: 1343, z: -33, ry: 44, rz: 26 },
    },
    counter: { gap: 0, light: 0.63 },
    fixture: { rails: 0.32 },
    hit: 0.91, recoil: { card: "digital", rise: 43, pitch: -10 },
  },
  completo: {
    camera: { x: -334, y: 184, zoom: 1.55, roll: -12, tilt: 8 },
    cards: {
      digital: { ...SEATED, x: COLUMNS.left - 83, y: SLOT_Y + 111, z: 0, ry: 49, rz: -19, light: 0.28, labelOpacity: 0 },
      bundle: { ...SEATED, x: COLUMNS.right - 88, y: SLOT_Y - 10, z: 170, scale: 1.51, rx: -6, ry: 11, rz: 18, light: 0.99, labelOpacity: 1 },
    },
    counter: { gap: 0, light: 0.97 },
    fixture: { rails: 0.42 },
    hit: 0.98,
  },
  mitad: {
    camera: { x: 81, y: 415, zoom: 1.86, roll: 2, tilt: -25 },
    cards: {
      digital: { ...SEATED, x: COLUMNS.left - 55, y: SLOT_Y + 116, scale: 0.92, rx: 18, ry: -29, rz: -22, light: 0.22, labelOpacity: 0 },
      bundle: { ...SEATED, x: COLUMNS.right + 71, y: SLOT_Y + 25, scale: 0.95, rx: 16, ry: 23, rz: -7, light: 0.47, labelOpacity: 0 },
    },
    counter: { gap: 1, light: 1 },
    fixture: { rails: 0.06 },
    points: "vacant",
    hit: 0.96,
  },
  etiquetas: {
    camera: { x: -156, y: 176, zoom: 1.38, roll: -6, tilt: 10 },
    cards: {
      decoy: { x: COLUMNS.center - 82, y: 1852, z: 75, rx: -24, ry: -27, rz: -31, light: 0.46 },
      bundle: { ...SEATED, x: COLUMNS.right - 27, y: SLOT_Y + 110, ry: -8, rz: 6, light: 0.76, labelOpacity: 0.76 },
    },
    counter: { gap: 0.9, light: 0.83 },
    fixture: { tags: 0.34, tagExit: 0, rails: 0.05 },
    hit: 0.72,
  },
  casi: {
    camera: { x: -156, y: 152, zoom: 1.37, roll: 0, tilt: 5 },
    cards: {
      decoy: { x: COLUMNS.center - 11, y: 1651, z: 38, scale: 1.03, rx: -14, ry: -17, rz: -7, light: 0.46, labelOpacity: 0 },
      bundle: { x: COLUMNS.right - 23, y: SLOT_Y + 35, labelOpacity: 1, light: 0.84, ry: 0, rz: 0 },
    },
    counter: { gap: 0.78, light: 0.74 },
    fixture: { tags: 1, tagExit: 0, rails: 0.27 },
    points: "shop",
    hit: 0.8,
  },
  referencia: {
    camera: { x: -191, y: 176, zoom: 1.49, roll: 5, tilt: 8 },
    cards: {
      decoy: { x: COLUMNS.center - 5, y: 1480, z: 33, rx: 10, ry: 14, rz: -9, labelOpacity: 0 },
      bundle: { x: COLUMNS.right - 52, y: SLOT_Y + 44, z: 41, scale: 1.12, ry: 6, rz: -9, light: 0.96, labelOpacity: 1 },
    },
    fixture: { tags: 1, tagExit: 0.33, rails: 0.12 },
    counter: { gap: 0.72, light: 0.92 },
    hit: 0.61,
  },
  encaja: {
    camera: { x: 47, y: 124, zoom: 1.39, roll: -3, tilt: 4 },
    cards: {
      digital: { ...SEATED, x: COLUMNS.left + 13, labelOpacity: 0.38 },
      decoy: { x: COLUMNS.center + 19, y: 945, z: 132, scale: 1.21, rx: -19, ry: 17, rz: 10, light: 0.75, labelOpacity: 0.79 },
      bundle: { ...SEATED, x: COLUMNS.right, light: 0.76, labelOpacity: 0.48 },
    },
    fixture: { tags: 1, tagExit: 1, rails: 0.77 },
    counter: { gap: 0.5, light: 1 },
    points: "focus",
    hit: 0.78,
  },
  menos: {
    camera: { x: -32, y: 104, zoom: 1.1, roll: -4, tilt: 5 },
    cards: {
      digital: { ...SEATED, x: COLUMNS.left + 63, y: SLOT_Y + 62, scale: 0.89, ry: -17, rz: -6, light: 0.5, labelOpacity: 1 },
      decoy: { ...SEATED, x: COLUMNS.center, y: 1125, z: 88, scale: 1.05, rx: 9, rz: 0, light: 0.73, labelOpacity: 1, back: 0 },
      bundle: { ...SEATED, x: COLUMNS.right + 69, y: 1013, z: 166, scale: 1.92, ry: -8, rz: -6, light: 1, labelOpacity: 1 },
    },
    fixture: { tags: 0, tagExit: 1, rails: 0.58 },
    counter: { gap: 0, light: 0.93 },
    points: "shop",
    hit: 0.97, recoil: { card: "decoy", rise: 27, pitch: 6 },
  },
};

export function Tienda() {
  return <Editorial scene="tienda" moments={[
    { beat: "tienda", until: "sencillo", text: "Tu tienda", y: 612, size: 103, tone: "paper", style: "headline" },
  ]} />;
}

Tienda.keep = true;
