import { ease, prog, useScene } from "../../../src/engine";
import { DISPLAY_Y, OFFSTAGE, type Direction } from "./direccion";
import { Editorial, EditorialText } from "./editorial";
import { AnilloEleccion } from "./objetos/AnilloEleccion";
import { Resultados } from "./objetos/Resultados";

export const juegoDirection: Direction<"juego"> = {
  baraja: {
    clock: { aperture: 1, opacity: 0, scale: 4.65, angle: 22 }, skin: "plain",
    camera: { x: -14, y: 187, zoom: 1.15, roll: 15, tilt: -23 }, hit: 0.86,
    cards: {
      digital: { x: 360, y: 1048, z: 104, scale: 1.63, rx: 37, ry: 32, rz: -41, light: 0.28 },
      decoy: { x: 541, y: 980, z: -132, scale: 1.28, rx: 10, ry: -18, rz: 20 },
      bundle: { x: 664, y: 1164, z: 178, scale: 1.54, rx: -14, ry: -24, rz: 31, light: 0.79 },
    },
    points: "fan",
  },
  lomo: {
    camera: { x: -118, y: 192, zoom: 1.36, roll: -16, tilt: 19 },
    cards: {
      digital: { x: 455, y: 1019, z: 45, rx: 19, ry: -57, rz: -21 },
      decoy: { x: 540, y: 983, z: -123, ry: 16, rz: 23 },
      bundle: { x: 638, y: 1017, z: 135, rx: -18, ry: -32, rz: 20, scale: 1.88, fold: 0.32 },
    },
    points: "ring",
  },
  revista: {
    camera: { x: -126, y: 136, zoom: 1.37, roll: 7, tilt: 10 }, hit: 0.97,
    cards: {
      digital: { x: -36, y: 1423, z: -195, scale: 1.2, rx: 26, ry: 36, rz: -29 },
      decoy: { x: OFFSTAGE.left, y: OFFSTAGE.low, scale: 1.06, z: -110, rz: -37 },
      bundle: { x: 641, y: 1088, z: 154, scale: 2.16, rx: -17, ry: 4, rz: -10, light: 0.82, fold: 1 },
    },
  },
  digital: {
    camera: { x: 38, y: 71, zoom: 1.39, roll: -10, tilt: -12 }, skin: "experiment",
    cards: {
      digital: { x: 454, y: 1121, z: 211, scale: 2.22, rx: 6, ry: 8, rz: 6, light: 0.72, fold: 0.36 },
      bundle: { x: 1062, y: 1390, z: -81, scale: 1.27, rx: 23, ry: -29, rz: 23, fold: 0.41 },
    },
    points: "air",
  },
  pantalla: {
    camera: { x: 114, y: 49, zoom: 1.02, roll: 7, tilt: 6 },
    cards: {
      digital: { x: 374, y: 978, z: 104, scale: 1.73, ry: 29, rz: -2, fold: 0.12, labelOpacity: 0.25 },
      bundle: { x: 927, y: 1301, z: -62, ry: -22, rz: 26 },
    },
    points: "ring", hit: 0.49,
  },
  primera: {
    camera: { x: 103, y: 30, zoom: 1.12, roll: 3, tilt: 0 }, hit: 0.92,
    cards: {
      digital: { x: 356, y: 946, z: 108, scale: 1.66, rx: 0, ry: -8, rz: -6, fold: 0, labelOpacity: 1 },
      bundle: { x: 966, y: 1404, z: -135, scale: 1.31, ry: -17, rz: 23, fold: 0.2 },
    },
  },
  "segunda-alza": {
    camera: { x: -4, y: 71, zoom: 1, roll: -2, tilt: 6 },
    cards: {
      digital: { x: 244, y: 944, z: 36, scale: 1.3, ry: -5, rz: -9 },
      bundle: { x: 756, y: 1228, z: 78, scale: 1.57, rx: -18, ry: -21, rz: 17, fold: 0.83 },
    },
  },
  doble: {
    camera: { x: -186, y: 98, zoom: 1.37, roll: -6, tilt: 2 },
    cards: {
      digital: { x: 208, y: 1018, z: -25, ry: 14, rz: -13 },
      bundle: { x: 703, y: 1068, z: 152, scale: 1.8, rx: 13, ry: -12, rz: -9, fold: 0.62 },
    },
    points: "focus", hit: 0.68,
  },
  empareja: {
    camera: { x: -92, y: 30, zoom: 1.13, roll: 6, tilt: -6 },
    cards: {
      digital: { x: 249, y: 1015, z: -8, scale: 1.28, rx: 0, rz: -12 },
      bundle: { x: 708, y: 929, z: 71, scale: 1.55, rx: 10, ry: 14, rz: -8, fold: 0.31 },
    },
  },
  segunda: {
    camera: { x: -4, y: 49, zoom: 1.02, roll: 0, tilt: 0 }, hit: 0.91,
    cards: {
      digital: { x: 271, y: DISPLAY_Y, z: 24, scale: 1.32, ry: 0, rz: -2 },
      bundle: { x: 767, y: DISPLAY_Y, z: 27, scale: 1.36, rx: 0, ry: 0, rz: 3, light: 0.76, fold: 0, labelOpacity: 1 },
    },
    points: "two",
  },
  elige: {
    camera: { x: 1, y: 45, zoom: 1.02, roll: 0, tilt: 0 }, hit: 0.82,
    cards: {
      digital: { x: 265, y: 953, z: 22, scale: 1.27, rx: 0, ry: 4, rz: -4, labelOpacity: 1 },
      bundle: { x: 788, y: 956, z: 22, scale: 1.27, rx: 0, ry: -4, rz: 4, labelOpacity: 1 },
    },
    points: "doubt",
  },
  caida: {
    camera: { x: -3, y: -24, zoom: 1.07, roll: -1.5, tilt: 6 }, hit: 0.77,
    cards: {
      digital: { x: 276, y: 964, z: 39, scale: 1.28, rx: -6, ry: -4, rz: 3 },
      bundle: { x: 761, y: 894, z: 12, scale: 1.17, rx: 6, ry: 3, rz: -3 },
    },
    points: "two",
  },
  barata: {
    camera: { x: 19, y: 11, zoom: 1.05, roll: 3, tilt: -5 }, hit: 0.86,
    cards: {
      digital: { x: 268, y: 885, z: 96, rx: 4, ry: 0, light: 0.95, scale: 1.44, rz: -3 },
      bundle: { x: 779, y: 887, z: -35, rx: -10, ry: -8, light: 0.30, scale: 1.18, rz: 3 },
    },
    points: "crowd",
  },
  apila: {
    points: "gather", camera: { x: 23, y: -4, zoom: 1.10, roll: 3, tilt: 1 },
    cards: { digital: { y: 860, z: 21, scale: 1.29, rz: 3 }, bundle: { y: 887, z: -9, rz: -4 } },
  },
  antes: {
    camera: { x: 0, y: 0, zoom: 1.02, roll: 0, tilt: 0 }, hit: 0.78,
    cards: {
      digital: { x: 245, y: 850, z: 8, scale: 1.22, rx: 0, ry: 0, rz: 0 },
      bundle: { x: 752, y: 850, z: 8, scale: 1.22, rx: 0, ry: 0, rz: 0 },
    },
    points: "before",
  },
  separa: {
    camera: { x: 5, y: 17, zoom: 1.01, roll: -3, tilt: -2 },
    cards: { digital: { x: 235, y: 907, rz: -6 }, bundle: { x: 790, y: 901, rz: 6 } },
  },
};

function Eleccion() {
  const { f, fps, cue, cueEnd, endsOn } = useScene();
  const launch = Math.round(fps * 0.17);
  const release = Math.round(fps * 0.12);
  const three = endsOn("Cuál", launch + release);
  const two = endsOn("escoges", Math.round(fps * 0.075));
  const one = endsOn("Si", launch);
  const steps = [
    { n: 3, start: three, land: cue("Cuál") - 3, exit: two, x: 4, y: -69, angle: -7, zoom: 0.73 },
    { n: 2, start: two, land: cue("escoges"), exit: one, x: 93, y: 8, angle: 13, zoom: 0.79 },
    { n: 1, start: one, land: cue("Si"), exit: cueEnd("Si") + release, x: -14, y: 103, angle: -4, zoom: 1.32 },
  ];
  const exit = steps[steps.length - 1].exit;
  const ins = prog(f, three, launch, ease.out);
  const outs = prog(f, exit - release, release, ease.in);
  const sweep = prog(f, three, exit - three, ease.linear);
  return <>
    <AnilloEleccion progress={sweep} opacity={ins * (1 - outs)} />
    {steps.map((step) => {
      const duration = step.land - step.start;
      const p = prog(f, step.start, duration, ease.back);
      const away = prog(f, step.exit - release, release, ease.in);
      const alpha = prog(f, step.start, Math.max(1, duration * 0.56)) * (1 - away);
      if (alpha <= 0) return null;
      return <EditorialText key={step.n} y={665} size={288} variant="number" opacity={alpha}
        x={step.x * (1 - p) - away * 32} dy={step.y * (1 - p) + away * 30}
        angle={step.angle * (1 - p)} scale={step.zoom + (1 - step.zoom) * p}>{step.n}</EditorialText>;
    })}
  </>;
}

export function Juego() {
  const { f, fps, cue, scene } = useScene();
  const settle = Math.round(fps * 0.18);
  const rise = prog(f, cue("ocho") - settle, settle);
  const clear = prog(f, scene.to - settle, settle, ease.in);
  return <>
    <Editorial scene="juego" moments={[
      { beat: "revista", until: "primera", text: "Experimento de Dan Ariely", y: 546, size: 35, style: "label" },
      { beat: "elige", until: "caida", text: "¿CUÁL?", y: 532, size: 77, tone: "orange" },
    ]} />
    <Eleccion />
    <Resultados stage="before" opacity={rise * (1 - clear)} lift={(1 - rise) * 30 - clear * 14} />
  </>;
}
Juego.keep = true;
