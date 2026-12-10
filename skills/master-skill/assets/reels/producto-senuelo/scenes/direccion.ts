import type { BeatId, SceneId } from "./beats";
import type { CardSkin } from "./objetos/Tarjeta";

export const CARD_IDS = ["digital", "decoy", "bundle", "competitor"] as const;
export type CardId = (typeof CARD_IDS)[number];

export type CardPose = {
  x: number;
  y: number;
  z: number;
  scale: number;
  rx: number;
  ry: number;
  rz: number;
  light: number;
  fold: number;
  back: number;
  gift: number;
  web: number;
  peel: number;
  labelOpacity: number;
  opacity: number;
};

export type Camera = { x: number; y: number; zoom: number; roll: number; tilt: number };
export type Formation = "fan" | "ring" | "air" | "two" | "crowd" | "gather" | "before" | "doubt" | "vacant" | "surge" | "after" | "shop" | "focus";
export type CounterPose = { shop: number; gap: number; light: number };
export type ClockPose = { aperture: number; opacity: number; scale: number; angle: number };
export type FixturePose = { tags: number; tagExit: number; rails: number; equalizer: number };
export type Pose = {
  camera: Camera;
  cards: Record<CardId, CardPose>;
  skin: CardSkin;
  points: Formation;
  counter: CounterPose;
  clock: ClockPose;
  fixture: FixturePose;
};

export type Recoil = { card: CardId; rise: number; pitch: number };

export type Shot = {
  camera?: Partial<Camera>;
  cards?: Partial<Record<CardId, Partial<CardPose>>>;
  skin?: CardSkin;
  points?: Formation;
  counter?: Partial<CounterPose>;
  clock?: Partial<ClockPose>;
  fixture?: Partial<FixturePose>;
  hit?: number;
  recoil?: Recoil;
  orbit?: true;
  restore?: true;
};

export type Direction<S extends SceneId> = Record<BeatId<S>, Shot>;

export const SCREEN = { width: 1080, height: 1920, focusY: 970 } as const;
export const COLUMNS = { left: 174, center: 501, right: 827 } as const;
export const DISPLAY_Y = 968;
export const OFFSTAGE = { low: 2350, left: -600, right: 1680, high: -650 } as const;
export const CENTER_CAMERA: Camera = { x: 0, y: 0, zoom: 1, roll: 0, tilt: 0 };

const paper: CardPose = {
  x: SCREEN.width / 2, y: DISPLAY_Y, z: 0, scale: 1, rx: 0, ry: 0, rz: 0,
  light: 0, fold: 0, back: 0, gift: 0, web: 0, peel: 0, labelOpacity: 0, opacity: 1,
};

export const OPENING: Pose = {
  camera: { x: -26, y: 70, zoom: 1.08, roll: -11, tilt: 12 },
  skin: "hook",
  points: "fan",
  counter: { shop: 0, gap: 0, light: 0.82 },
  clock: { aperture: 0, opacity: 0, scale: 0.55, angle: -26 },
  fixture: { tags: 0, tagExit: 0, rails: 0, equalizer: 0 },
  cards: {
    digital: { ...paper, x: 213, y: 1065, z: 198, scale: 1.68, rx: 24, ry: -28, rz: -27, light: 0.17 },
    decoy: { ...paper, x: 558, y: 893, z: 22, scale: 1.58, rx: -22, ry: 10, rz: 9, light: 0.04 },
    bundle: { ...paper, x: 847, y: 1190, z: 250, scale: 1.66, rx: 12, ry: 17, rz: 21, light: 1 },
    competitor: { ...paper, x: OFFSTAGE.right, y: DISPLAY_Y, z: -24, opacity: 0 },
  },
};
