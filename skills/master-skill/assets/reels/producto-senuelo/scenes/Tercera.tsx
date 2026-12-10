import { draw, ease, prog, useScene } from "../../../src/engine";
import { CE } from "./CeKit";
import { COLUMNS, type Direction } from "./direccion";
import { Editorial, EditorialText, type EditorialMoment } from "./editorial";
import { RESULTADOS } from "./experimento";
import { Muesca } from "./objetos/Muesca";
import { Resultados } from "./objetos/Resultados";

const ROW = 924;
const FACING = { rx: 0, ry: 0, rz: 0 };
const VIEW_PRICE = { labelOpacity: 1, fold: 0, z: 0, scale: 1, ...FACING };

export const terceraDirection: Direction<"tercera"> = {
  pregunta: {
    camera: { x: 28, y: 97, zoom: 1.48, roll: -12, tilt: 17 },
    skin: "experiment", points: "before", counter: { gap: 0, light: .42 },
    cards: {
      digital: { x: 66, y: ROW + 63, z: 98, scale: 1.48, rx: 19, ry: 13, rz: -17 },
      decoy: { x: COLUMNS.center, y: 535, z: -260, scale: 1.31, rx: -19, ry: 91, rz: 0, opacity: 0, labelOpacity: 0 },
      bundle: { x: 964, y: ROW + 124, z: -12, scale: 1.49, rx: -10, ry: -16, rz: 16 },
    },
  },
  sombra: {
    camera: { x: -11, y: 85, zoom: .99, roll: 8, tilt: -18 },
    cards: {
      digital: { x: 177, y: ROW - 25, ry: 22, rz: -5 },
      decoy: { x: COLUMNS.center + 17, y: 729, z: 126, scale: 1.48, opacity: 1, rx: 23, ry: 89, rz: 3 },
      bundle: { x: 849, y: ROW + 44, ry: -23, rz: 5 },
    },
    counter: { light: .26 }, hit: .46,
  },
  tercera: {
    camera: { x: 13, y: 53, zoom: 1.16, roll: -2, tilt: 4 }, points: "doubt",
    cards: {
      digital: { x: 98, y: ROW + 44, scale: 1.36, ry: 28, rz: -24, z: -88 },
      decoy: { x: COLUMNS.center + 18, y: ROW + 84, z: 164, scale: 1.51, rx: -28, ry: 116, rz: 19, light: .71, fold: .37 },
      bundle: { x: 963, y: ROW + 156, scale: 1.38, ry: -28, rz: 23, z: -80 },
    },
    counter: { light: .83 }, hit: 1,
  },
  giro: {
    camera: { x: -148, y: 127, zoom: 1.53, roll: 15, tilt: 6 },
    cards: {
      digital: { x: 83, y: ROW + 51, rz: -21, z: -185 },
      decoy: { x: COLUMNS.center + 108, y: ROW + 137, z: 160, scale: 1.91, rx: -13, ry: 43, rz: -13, fold: .87, labelOpacity: .08 },
      bundle: { x: 1133, y: ROW + 210, scale: 1.18, rz: 18, z: -143 },
    },
    counter: { light: .48 }, hit: .67,
  },
  lamina: {
    camera: { x: -28, y: 36, zoom: 1.07, roll: 0, tilt: -6 },
    cards: {
      decoy: { x: COLUMNS.center - 42, y: ROW - 22, z: 103, scale: 1.22, rx: -3, ry: 17, rz: -4, fold: .25, labelOpacity: .41 },
      bundle: { x: COLUMNS.right, y: ROW + 40, ry: -9, rz: 2 },
    },
    counter: { light: 0.65 }, hit: 0.54,
  },
  impresa: {
    camera: { x: 16, y: 33, zoom: 1.26, roll: -3 },
    cards: {
      digital: { x: -61, y: ROW + 184, z: -151, labelOpacity: .18 },
      decoy: { ...VIEW_PRICE, x: COLUMNS.center - 4, y: ROW + 23, z: 102, scale: 1.44, light: .63 },
      bundle: { x: COLUMNS.right + 172, y: ROW + 237, z: -137, labelOpacity: .35 },
    },
    counter: { light: .71 }, hit: .85,
  },
  regla: {
    camera: { x: -106, y: -115, zoom: 1.34, roll: -3, tilt: -4 },
    cards: {
      digital: { x: 83, y: ROW + 30, scale: .94, z: -108, ry: 16, labelOpacity: .25 },
      decoy: { ...VIEW_PRICE, x: 427, y: ROW + 159, z: 54, ry: 3 },
      bundle: { ...VIEW_PRICE, x: 754, y: ROW + 193, z: 49, ry: -4, light: .39 },
    },
    counter: { light: .61 }, fixture: { equalizer: .22 }, hit: .59,
  },
  "mismo-precio": {
    camera: { x: -47, y: 18, zoom: 1.14, roll: 0, tilt: 0 },
    cards: {
      digital: { x: -66, y: ROW + 64, z: -148, ry: 22, rz: -11, labelOpacity: .33 },
      decoy: { ...VIEW_PRICE, x: 409, y: ROW + 11, z: 72, scale: 1.18 },
      bundle: { ...VIEW_PRICE, x: 778, y: ROW + 11, z: 72, scale: 1.18, light: .52 },
    },
    counter: { light: .85 }, fixture: { equalizer: 1 }, hit: .68,
  },
  desgarro: {
    camera: { x: -122, y: 30, zoom: 1.54, roll: 13, tilt: -10 },
    cards: {
      digital: { x: -146, z: -222 },
      decoy: { x: 444, y: ROW + 91, z: 147, scale: 1.64, rx: -9, ry: 9, rz: -66, labelOpacity: 0, peel: 1, light: .89 },
      bundle: { x: COLUMNS.right + 287, y: ROW + 217, z: -156, scale: .95, ry: -32, rz: 27, labelOpacity: 0 },
    },
    counter: { light: .4 }, fixture: { equalizer: 0 }, hit: 1,
  },
  duda: {
    camera: { x: -16, y: 104, zoom: 1.15, roll: -14, tilt: 32 }, points: "doubt",
    cards: {
      digital: { ...VIEW_PRICE, x: 117, y: ROW + 131, z: -126, rx: 39, ry: 51, rz: -30, light: .18, labelOpacity: 0 },
      decoy: { ...VIEW_PRICE, x: COLUMNS.center + 36, y: ROW + 213, z: 106, scale: 1.29, rx: 42, ry: -34, rz: 49, peel: .85, labelOpacity: 0 },
      bundle: { ...VIEW_PRICE, x: 935, y: ROW + 105, z: -101, rx: 57, ry: -42, rz: 17, light: .62, labelOpacity: 0 },
    },
    counter: { light: .63 }, hit: .73,
  },
  cero: {
    points: "vacant", skin: "plain", camera: { x: -12, y: 43, zoom: 1.51, roll: 0, tilt: -10 },
    cards: {
      digital: { x: -150, y: ROW + 124, z: -130, ry: 39, rz: -33, labelOpacity: 0 },
      decoy: { x: 537, y: 1518, z: -18, scale: 1.9, rx: -34, ry: 24, rz: -9, peel: .78, labelOpacity: 0, light: .04 },
      bundle: { x: 1190, y: ROW + 89, z: -108, ry: -27, rz: 29, labelOpacity: 0 },
    },
    counter: { light: .22 }, hit: 1,
  },
  impulso: {
    skin: "experiment", camera: { x: -180, y: 101, zoom: 1.3, roll: 5, tilt: -9 },
    cards: {
      digital: { x: -107, y: ROW + 252, z: -107, rx: 41, ry: 63, rz: -29 },
      decoy: { x: 354, y: ROW + 479, z: -207, scale: .87, rx: 51, ry: 38, rz: -40 },
      bundle: { x: 734, y: ROW + 132, z: 162, scale: 1.82, rx: 7, ry: -16, rz: 13, light: .94, labelOpacity: .72 },
    },
    counter: { light: .65 }, hit: .53,
  },
  cara: {
    camera: { x: -170, y: 81, zoom: 1.24, roll: -9, tilt: 8 }, points: "surge",
    cards: {
      digital: { x: 186, y: ROW + 121, z: -118, rx: 32, ry: 61, rz: -37, labelOpacity: 0 },
      decoy: { x: 421, y: ROW + 343, z: -118, scale: 1.07, rx: 59, ry: 36, rz: -40, labelOpacity: 0 },
      bundle: { x: 743, y: ROW + 106, z: 161, scale: 1.66, rx: -9, ry: -12, rz: -4, light: 1, labelOpacity: .86 },
    },
    counter: { light: .97 }, hit: .92,
  },
  avance: {
    camera: { x: -65, y: 120, zoom: 1.15, roll: 8, tilt: -31 },
    cards: {
      digital: { x: 160, y: ROW + 246, z: -92, scale: 1.17, rx: 61, ry: 34, rz: -26, labelOpacity: 0 },
      decoy: { x: 373, y: ROW + 194, z: -40, scale: 1.18, rx: 62, ry: 32, rz: -18, labelOpacity: 0 },
      bundle: { x: 761, y: ROW + 4, z: 133, rx: 69, ry: -22, rz: -15, scale: 1.71, labelOpacity: 0 },
    },
    counter: { light: 0.91 }, hit: 0.76,
  },
  base: {
    camera: { x: -11, y: 45, zoom: 1.04, roll: -1, tilt: -3 },
    cards: {
      digital: { x: COLUMNS.left, y: ROW + 105, z: -67, scale: 1.11, rx: 31, ry: 37, rz: 10, labelOpacity: 0 },
      decoy: { x: COLUMNS.center, y: ROW + 77, z: -53, scale: 1.03, rx: 18, ry: -53, rz: -19, peel: .53, labelOpacity: 0 },
      bundle: { x: COLUMNS.right, y: ROW + 104, z: 57, rx: 14, ry: -10, rz: 6, scale: 1.19, labelOpacity: .15 },
    },
    counter: { light: .72 }, hit: .62,
  },
  despues: {
    camera: { x: -11, y: 26, zoom: 1.01, roll: 0, tilt: 0 }, points: "after",
    cards: {
      digital: { ...VIEW_PRICE, x: COLUMNS.left, y: ROW + 17, rx: 11, ry: 14, rz: -7, labelOpacity: .08, light: .22 },
      decoy: { ...VIEW_PRICE, x: COLUMNS.center, y: ROW + 42, rx: 16, ry: -17, rz: -5, peel: .54, labelOpacity: .04, light: .19 },
      bundle: { ...VIEW_PRICE, x: COLUMNS.right, y: ROW, z: 25, rx: -5, rz: 2, labelOpacity: .04, light: .95 },
    },
    counter: { light: .91 }, hit: .94,
  },
};

const MOMENTS: readonly EditorialMoment<"tercera">[] = [
  { beat: "cero", until: "impulso", text: "0", y: 536, size: 870, style: "number", tone: "orange" },
];

const GROWTH_WIDTH = 410;
const GROWTH_Y = 530;
const GROWTH_SIZE = 180;

function Crecimiento({ amount, opacity, lift, arrow }: {
  amount: number;
  opacity: number;
  lift: number;
  arrow: ReturnType<typeof draw>;
}) {
  if (opacity <= 0) return null;
  return <EditorialText y={GROWTH_Y} size={GROWTH_SIZE} variant="number"
    tone="orange" opacity={opacity} dy={lift}>
    <span style={{ display: "inline-flex", alignItems: "center" }}>
      <span style={{ color: CE.paper }}>{RESULTADOS.before.bundle}</span>
      <span style={{ display: "inline-flex", alignItems: "center", width: GROWTH_WIDTH * amount, overflow: "hidden" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 18, paddingLeft: 20, opacity: amount, transform: `translateY(${(1 - amount) * 34}px)` }}>
          <svg aria-hidden="true" width={131} height={86} viewBox="0 0 131 86">
            <path d="M8 45H115L84 16M115 45L84 74" fill="none" stroke={CE.orange}
              strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" {...arrow} />
          </svg>
          <span style={{ color: CE.orange }}>{RESULTADOS.after.bundle}</span>
        </span>
      </span>
    </span>
  </EditorialText>;
}

export function Tercera() {
  const { f, fps, cue, endsOn, scene } = useScene();
  const settle = Math.round(fps * 0.18);
  const landing = cue("tercera");
  const survey = prog(f, endsOn("mira", settle), settle) * (1 - prog(f, landing - settle, settle, ease.in));
  const driving = prog(f, cue("mira"), landing - cue("mira"), ease.inOut);
  const collapse = prog(f, landing, Math.round(fps * 0.68));
  const burst = prog(f, landing - 2, 3) * (1 - collapse);
  const rise = prog(f, endsOn("cuatro", settle), settle);
  const base = prog(f, endsOn("dos", settle), settle);
  const growthAt = cue("ochenta");
  const growthDuration = cue("cuatro") - growthAt;
  const growth = prog(f, growthAt, growthDuration, ease.out);
  const clear = prog(f, scene.to - settle, settle, ease.inOut);
  return <>
    <Muesca survey={survey} driving={driving} burst={burst} collapse={collapse} />
    <Editorial scene="tercera" moments={MOMENTS} />
    <Crecimiento amount={growth} opacity={base * (1 - clear)} lift={(1 - base) * 34 - clear * 29}
      arrow={draw(f, growthAt, growthDuration)} />
    <Resultados stage="after" opacity={rise * (1 - clear)} lift={(1 - rise) * 38 - clear * 21} />
  </>;
}
Tercera.keep = true;
