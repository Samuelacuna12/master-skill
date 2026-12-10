import { ease, prog, useScene } from "../../../src/engine";
import { LEAD } from "../../../src/engine/Stage";
import { bigNum, CE } from "./CeKit";
import { EditorialText } from "./editorial";
import { OFFSTAGE, type Direction } from "./direccion";

export const hookDirection: Direction<"hook"> = {
  impacto: { restore: true, hit: 1 },
  roce: {
    camera: { x: -86, y: 146, zoom: 1.26, roll: -1, tilt: -10 }, hit: 0.82,
    cards: {
      digital: { x: 133, y: 1199, z: 54, scale: 1.47, rx: -20, ry: -18, rz: -25, light: 0.2 },
      decoy: { x: 446, y: 861, z: -44, scale: 1.46, rx: 6, ry: -31, rz: -23 },
      bundle: { x: 760, y: 1154, z: 272, scale: 1.98, rx: 8, ry: -6, rz: 10, light: 1 },
    },
    counter: { light: 0.93 }, points: "focus",
  },
  abanico: {
    camera: { x: 2, y: 34, zoom: 1.02, roll: 16, tilt: -15 }, hit: 1,
    cards: {
      digital: { x: 156, y: 1005, z: 128, scale: 1.9, rx: -43, ry: -12, rz: 18, light: 0.28 },
      decoy: { x: 507, y: 1131, z: 48, scale: 2.02, rx: -52, ry: 0, rz: 51 },
      bundle: { x: 924, y: 1192, z: 144, scale: 1.92, rx: -46, ry: 12, rz: -14, light: 0.89 },
    },
    counter: { light: 1 }, points: "air",
  },
  vacia: {
    camera: { x: -3, y: -7, zoom: 1.12, roll: -7, tilt: 4 }, hit: 1,
    cards: {
      digital: { x: OFFSTAGE.left, y: 1255, z: -40, rz: -51 },
      decoy: { x: 547, y: 1155, z: 106, scale: 2.05, rx: -2, ry: 4, rz: 7, web: 1, light: 0.02 },
      bundle: { x: OFFSTAGE.right, y: 1260, z: -70, rz: 43 },
    },
    counter: { light: 0.48 }, points: "vacant",
  },
  choque: {
    camera: { x: 27, y: 14, zoom: 1.16, roll: 7, tilt: -3 }, hit: 0.72,
    cards: {
      decoy: { x: 492, y: 1175, z: 122, scale: 2.14, rx: -3, ry: 12, rz: -17 },
      bundle: { x: 1380, y: 1382, z: 71, rz: 34 },
    },
  },
  fulcro: {
    camera: { x: 4, y: 27, zoom: 1.04, roll: -9, tilt: -8 }, hit: 0.84,
    cards: {
      digital: { x: 54, y: 1295, z: 14, rx: -25, ry: -21, rz: -28, scale: 1.41 },
      decoy: { x: 438, y: 1355, z: 150, scale: 1.61, rx: -4, ry: -14, rz: 60, web: 0 },
      bundle: { x: 816, y: 1166, z: 140, scale: 1.52, rx: 11, ry: -13, rz: 18, light: 0.5 },
    },
    points: "fan",
  },
  palanca: {
    camera: { x: -49, y: 135, zoom: 1.07, roll: 1, tilt: 8 }, hit: 1,
    cards: {
      decoy: { x: 488, y: 1390, z: 144, rx: 9, ry: -10, rz: 19 },
      bundle: { x: 758, y: 815, z: 212, scale: 1.75, rx: -7, ry: 12, rz: -10, light: 0.99 },
    },
    counter: { light: 1 }, points: "focus",
  },
  cara: {
    camera: { x: -145, y: 107, zoom: 1.39, roll: 8, tilt: -7 }, hit: 1,
    cards: {
      digital: { x: 15, y: 1410, z: 3 },
      decoy: { x: 289, y: 1460, z: 27, rz: -43 },
      bundle: { x: 653, y: 1124, z: 257, scale: 2.08, rx: 11, ry: -16, rz: 12, light: 1 },
    },
    points: "surge",
  },
  aro: {
    camera: { x: 0, y: 20, zoom: 1, roll: -6, tilt: 5 }, hit: 0.88,
    cards: {
      digital: { x: 61, y: 1436, z: -98, scale: 1.12, rx: -38, rz: 29 },
      decoy: { x: 538, y: 1422, z: -105, scale: 1.08, rx: -53, ry: 8, rz: -22 },
      bundle: { x: 949, y: 1364, z: -88, scale: 1.19, rx: -36, rz: 57, light: 0.52 },
    },
    clock: { aperture: 0, opacity: 1, scale: 0.89, angle: -13 }, counter: { light: 0.64 }, points: "ring",
  },
  reloj: {
    camera: { x: 5, y: 37, zoom: 1.08, roll: 0, tilt: -2 }, hit: 0.86,
    cards: {
      digital: { x: 69, y: 1270, z: -26, scale: 1.2, rx: -34, ry: 8, rz: -38 },
      decoy: { x: 546, y: 1319, z: -68, scale: 1.1, rx: -48, ry: -16, rz: 52 },
      bundle: { x: 965, y: 1213, z: -13, scale: 1.23, rx: -19, ry: 15, rz: 40 },
    },
    clock: { aperture: 1, opacity: 1, scale: 0.99, angle: 0 }, points: "ring",
  },
};

export function Hook() {
  const { cue, cueEnd, f, fps, scene } = useScene();
  const noSales = cue("nadie");
  const lead = fps * 0.19;
  const zeroIn = prog(f, noSales - lead, lead, ease.out);
  const zeroOut = prog(f, cue("comprar") + fps * 0.25, lead, ease.in);
  const seconds = cue("segundos");
  const sixty = cue("sesenta");
  const faceIn = prog(f, sixty, seconds - sixty, ease.out);
  const fly = cueEnd("segundos") - fps * 0.16;
  const faceOut = prog(f, fly, scene.to - LEAD - fly, ease.in);
  const sell = cue("vender");
  const titleIn = prog(f, sell - lead, lead, ease.out);
  const moreIn = prog(f, sell - lead * 0.42, lead, ease.out);
  const titleOut = prog(f, cue("caro") - lead * 0.48, lead * 0.48, ease.in);

  return <>
    <EditorialText y={548} size={166} variant="number"
      opacity={zeroIn * (1 - zeroOut)} scale={0.81 + zeroIn * 0.19 + zeroOut * 0.17}
      angle={-2 * (1 - zeroIn)} dy={(1 - zeroIn) * 34 - zeroOut * 44}>
      <span style={{ ...bigNum(231, CE.ink), verticalAlign: "baseline" }}>0</span>
      <span style={{ color: CE.paper, marginLeft: 28, fontSize: "0.64em", verticalAlign: "baseline" }}>VENTAS</span>
    </EditorialText>
    <EditorialText y={533} size={179} variant="number" tone="orange"
      x={-117 - (1 - titleIn) * 42} dy={(1 - titleIn) * 18}
      opacity={titleIn * (1 - titleOut)}>VENDES</EditorialText>
    <EditorialText y={701} size={228} variant="number" tone="orange"
      x={-156 + (1 - moreIn) * 31} dy={(1 - moreIn) * 56 - titleOut * 31}
      scale={0.84 + moreIn * 0.16} opacity={moreIn * (1 - titleOut)}>MÁS</EditorialText>
    <EditorialText y={822} size={286} variant="number" opacity={faceIn * (1 - faceOut)}
      scale={0.80 + faceIn * 0.20 + faceOut * 0.21} dy={30 * (1 - faceIn) - faceOut * 12}>
      <span style={{ color: "#FFF7E9" }}>60<span style={{ fontSize: "0.74em", marginLeft: "0.14em" }}>s</span></span>
    </EditorialText>
  </>;
}
Hook.keep = true;
