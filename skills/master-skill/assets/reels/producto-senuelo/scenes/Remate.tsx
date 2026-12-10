import { ease, prog, useScene } from "../../../src/engine";
import { COLUMNS, OFFSTAGE, type Direction } from "./direccion";
import { Editorial, EditorialText, type EditorialMoment } from "./editorial";
import { Comparacion, Contacto } from "./objetos/Comparacion";

const DUEL_Y = 1090;
const OPPOSING = { x: 773, y: DUEL_Y, z: 83, scale: 1.34, rx: 0, ry: 0, rz: 0, labelOpacity: 1, opacity: 1, light: 0.13 };
const STACK_OFFSET = { rz: -7, scale: 1.04, rx: 10, opacity: 1, labelOpacity: 0 };

export const remateDirection: Direction<"remate"> = {
  solo: {
    camera: { x: 114, y: 98, zoom: 1.36, roll: -12, tilt: 16 }, points: "gather",
    counter: { shop: 0.24, gap: 0, light: 0.72 }, fixture: { rails: 0.04, tags: 0 },
    cards: {
      digital: { ...STACK_OFFSET, x: 406, y: 1120, z: -73, ry: 38, rz: -15 },
      decoy: { ...STACK_OFFSET, x: 420, y: 1107, z: -62, ry: 22, peel: 0 },
      bundle: { x: 425, y: 1058, z: 156, scale: 1.63, rx: 7, ry: -17, rz: -2, labelOpacity: 0, light: 0.89, gift: 0 },
      competitor: { ...OPPOSING, x: 1395, z: -52, ry: 54, rz: 22, labelOpacity: 0 },
    },
    hit: 0.82,
  },
  precio: {
    camera: { x: 8, y: 42, zoom: 1.04, roll: 0, tilt: 0 }, points: "two",
    counter: { shop: 0, light: 0.54 }, fixture: { rails: 0.12, tags: 0 },
    cards: {
      digital: { ...STACK_OFFSET, x: 282, y: DUEL_Y + 12, z: -45, ry: 6 },
      decoy: { ...STACK_OFFSET, x: 284, y: DUEL_Y + 5, z: -33, ry: 3 },
      bundle: { x: 278, y: DUEL_Y, z: 76, scale: 1.36, rx: 0, ry: 8, rz: -6, labelOpacity: 0, light: 0.79 },
      competitor: { ...OPPOSING, x: 791, ry: -7, rz: 8 },
    },
    hit: 0.96,
  },
  duelo: {
    camera: { x: -89, y: 148, zoom: 1.36, roll: 8, tilt: 23 },
    counter: { light: 0.36 }, fixture: { rails: 0.05 },
    cards: {
      digital: { x: 256, y: DUEL_Y + 10, ry: 29, rz: -9 },
      decoy: { x: 270, y: DUEL_Y + 15, ry: 31, rz: -8 },
      bundle: { x: 267, y: DUEL_Y + 59, z: 89, scale: 1.53, rx: 58, ry: 33, rz: -17, light: 0.7 },
      competitor: { ...OPPOSING, x: 725, y: DUEL_Y - 23, z: 136, rx: -13, ry: -18, rz: -6, light: 0.08 },
    },
    hit: 0.63,
  },
  competencia: {
    camera: { x: -325, y: 141, zoom: 1.62, roll: -10, tilt: -7 }, points: "vacant",
    counter: { light: 0.32 }, fixture: { rails: 0 },
    cards: {
      digital: { x: 237, y: DUEL_Y + 216, z: -121, rx: 51, ry: 41, rz: -26 },
      decoy: { x: 292, y: DUEL_Y + 194, z: -98, rx: 46, ry: 36, rz: -24 },
      bundle: { x: 385, y: DUEL_Y + 165, z: -41, scale: 1.39, rx: 46, ry: 32, rz: -21, light: .36 },
      competitor: { ...OPPOSING, x: 729, y: DUEL_Y + 2, z: 157, scale: 1.67, rz: 11, light: 0.12 },
    },
    hit: 0.92,
  },
  empuje: {
    camera: { x: -154, y: 77, zoom: 1.17, roll: 7, tilt: -11 }, points: "surge",
    cards: {
      digital: { x: 427, y: DUEL_Y + 126, z: 14, scale: 1.26, rx: 36, ry: 29, rz: -24 },
      decoy: { x: 587, y: DUEL_Y + 64, z: 50, scale: 1.24, rx: 24, ry: 21, rz: -8, labelOpacity: 0 },
      bundle: { x: 928, y: DUEL_Y - 16, z: 177, scale: 1.59, rx: -10, ry: -17, rz: 14, light: 1 },
      competitor: { x: 1505, y: DUEL_Y + 67, z: 38, scale: .92, rx: 49, ry: -127, rz: 82, light: .05, labelOpacity: 0 },
    },
    counter: { light: .92 }, hit: 1,
  },
  tres: {
    camera: { x: 3, y: 39, zoom: 1.04, roll: -4, tilt: 7 }, points: "shop",
    counter: { light: 0.94 }, fixture: { rails: 0.12 },
    cards: {
      digital: { x: COLUMNS.left + 62, y: DUEL_Y + 55, z: 39, scale: 1.04, rx: 6, ry: 12, rz: -7, labelOpacity: 1, light: 0.51 },
      decoy: { x: COLUMNS.center - 7, y: DUEL_Y + 36, z: 109, scale: 1.08, rx: 1, ry: -2, rz: -4, labelOpacity: 1, light: 0.52 },
      bundle: { x: COLUMNS.right - 49, y: DUEL_Y - 38, z: 110, scale: 1.09, rx: -2, ry: -9, rz: 6, light: 1, labelOpacity: 1 },
      competitor: { y: 1205, x: OFFSTAGE.right, z: -13, scale: 1.08, ry: -156, rz: 94, labelOpacity: 0 },
    },
    hit: 1,
  },
  adentro: {
    camera: { x: -39, y: 129, zoom: 1.13, roll: -11, tilt: -17 }, points: "focus",
    counter: { light: 0.84 }, fixture: { rails: 0.03 },
    cards: {
      digital: { x: COLUMNS.left + 31, y: 1310, z: 35, scale: 1.23, rx: 41, ry: 55, rz: -32, labelOpacity: 0 },
      decoy: { x: COLUMNS.center - 28, y: 1121, z: 72, scale: 1.1, rx: 23, ry: 24, rz: -10, labelOpacity: .86 },
      bundle: { x: COLUMNS.right - 35, y: 966, z: 156, scale: 1.34, rx: -11, ry: -15, rz: 13, labelOpacity: 1 },
      competitor: { x: OFFSTAGE.right + 134, y: OFFSTAGE.low, opacity: 0 },
    },
    hit: 0.7,
  },
  mismo: {
    camera: { x: -53, y: 88, zoom: 1.23, roll: -4, tilt: -3 }, points: "focus",
    counter: { light: 1 }, fixture: { rails: 0 },
    cards: {
      digital: { x: 62, y: 1162, z: -42, scale: 1.21, rx: -5, ry: 47, rz: -21, light: 0.3, labelOpacity: 0 },
      decoy: { x: 1012, y: 1283, z: -73, scale: 1.33, rx: 8, ry: -40, rz: 24, light: 0.3, labelOpacity: 0 },
      bundle: { x: 575, y: 1147, z: 198, scale: 2.2, rx: 0, ry: 0, rz: 4, light: 1, labelOpacity: 1 },
    },
    hit: 0.97,
  },
};

const MOMENTS: readonly EditorialMoment<"remate">[] = [
  { beat: "tres", until: "adentro", text: "3", y: 547, size: 257, style: "number", tone: "paper" },
];

export function Remate() {
  const { cue, cueEnd, f, fps } = useScene();
  const settle = Math.round(fps * 0.25);
  const duel = cue("comparan");
  const group = cue("comparan", 2);
  const external = prog(f, duel - settle, settle, ease.out);
  const internal = prog(f, group - settle, settle, ease.inOut);
  const externalOpacity = external * (1 - prog(f, cue("competencia") - settle, settle, ease.in));
  const internalOpacity = internal * (1 - prog(f, cue("mismo") - settle, settle, ease.in));
  const impact = cueEnd("competencia") - Math.round(fps * .11);
  const exposure = Math.round(fps * .08);
  const sweep = prog(f, impact, Math.round(fps * .39), ease.out);
  const contact = prog(f, impact - exposure, exposure, ease.in) * (1 - sweep);
  const productLabel = prog(f, cue("precio") - settle, settle, ease.out)
    * (1 - prog(f, duel - settle * 0.5, settle * 0.5, ease.in));
  return <>
    <Comparacion external={external} internal={internal}
      externalOpacity={externalOpacity} internalOpacity={internalOpacity} />
    <Contacto amount={sweep} opacity={contact} />
    {productLabel > 0 && <EditorialText x={-245} y={622} size={55} variant="headline" opacity={productLabel}>Tu producto</EditorialText>}
    <Editorial scene="remate" moments={MOMENTS} />
  </>;
}

Remate.keep = true;
