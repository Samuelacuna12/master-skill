import { SCREEN, type Camera, type CardPose } from "./direccion";

export const PERSPECTIVE = 1740;
export const DIAL_ORIGIN_Y = 1000;

export type Rect = { x: number; y: number; width: number; height: number };

const DEG = Math.PI / 180;
const CENTER_X = SCREEN.width / 2;
const TOP_TEXT = 520;
const BOTTOM_TEXT = 1450;
const RIGHT_CHROME_TOP = 1100;
const RIGHT_CHROME_EDGE = SCREEN.width - 130;
const EDGE = 16;
const CHROME_MARGIN = 22;
const LABEL_MARGIN = 17;

export const clampUnit = (value: number) => Math.max(0, Math.min(1, value));
export const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;

export const counterLip = (shop: number) => ({
  left: lerp(182, 26, shop), y: lerp(934, 558, shop),
});

function rotate(a: number, b: number, degrees: number): [number, number] {
  const radians = degrees * DEG;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  return [a * cos - b * sin, a * sin + b * cos];
}

export function projectWorld(camera: Camera, worldX: number, worldY: number, depth = 0) {
  let x = (worldX - CENTER_X) * camera.zoom;
  let y = (worldY - SCREEN.focusY) * camera.zoom;
  let z: number;
  [y, z] = rotate(y, depth, camera.tilt);
  [x, y] = rotate(x, y, camera.roll);
  const projection = PERSPECTIVE / (PERSPECTIVE - z);
  return { x: CENTER_X + (x + camera.x) * projection, y: SCREEN.focusY + (y + camera.y) * projection, projection };
}

export function projectCardPoint(camera: Camera, card: CardPose, localX: number, localY: number) {
  let [x, z] = rotate(localX * card.scale, 6, -card.ry);
  let y: number;
  [y, z] = rotate(localY * card.scale, z, card.rx);
  [x, y] = rotate(x, y, card.rz);
  return projectWorld(camera, card.x + x, card.y + y, card.z + z);
}

function corners(camera: Camera, card: CardPose, box: Rect) {
  return [
    projectCardPoint(camera, card, box.x, box.y),
    projectCardPoint(camera, card, box.x + box.width, box.y),
    projectCardPoint(camera, card, box.x, box.y + box.height),
    projectCardPoint(camera, card, box.x + box.width, box.y + box.height),
  ];
}

function frameIntersections(a: ReturnType<typeof projectWorld>, b: ReturnType<typeof projectWorld>) {
  return [0, SCREEN.width].flatMap((x) => {
    if (x <= Math.min(a.x, b.x) || x >= Math.max(a.x, b.x)) return [];
    const amount = (x - a.x) / (b.x - a.x);
    return [{ x, y: lerp(a.y, b.y, amount), projection: lerp(a.projection, b.projection, amount) }];
  });
}

export function captionClearance(camera: Camera, cards: readonly CardPose[], box: Rect, shop: number): Camera {
  const lip = counterLip(shop);
  const clearance = (point: ReturnType<typeof projectWorld>) => {
    const inLens = clampUnit((point.x + 124) / 124) * clampUnit((SCREEN.width + 124 - point.x) / 124);
    return Math.max(0, (505 - point.y) / point.projection) * inLens;
  };
  const points = cards.flatMap((card) => {
    const edges = corners(camera, card, box);
    const middle = projectCardPoint(camera, card, 0, box.y);
    const inFrame = clampUnit((Math.max(...edges.map((point) => point.y)) - 220) / 100);
    const crossing = [[0, 1], [1, 3], [3, 2], [2, 0]]
      .flatMap(([a, b]) => frameIntersections(edges[a], edges[b]));
    return [...edges, middle, ...crossing].map((point) => clearance(point) * clampUnit(card.opacity * 1.25) * inFrame);
  });
  const leftLip = projectWorld(camera, lip.left, lip.y);
  const rightLip = projectWorld(camera, SCREEN.width - lip.left, lip.y);
  const lipPoints = [leftLip, rightLip, ...frameIntersections(leftLip, rightLip)].map(clearance);
  const y = camera.y + Math.max(0, ...points, ...lipPoints);
  return { ...camera, y };
}

export function labelSafety(camera: Camera, card: CardPose, box: Rect) {
  const points = corners(camera, card, box);
  const top = Math.min(...points.map(({ y }) => y));
  const bottom = Math.max(...points.map(({ y }) => y));
  const chrome = clampUnit(1 + (bottom - RIGHT_CHROME_TOP) / CHROME_MARGIN);
  const right = lerp(SCREEN.width - EDGE, RIGHT_CHROME_EDGE, chrome);
  const clearance = Math.min(
    top - TOP_TEXT, BOTTOM_TEXT - bottom,
    ...points.map(({ x }) => Math.min(x - EDGE, right - x)),
  );
  return clampUnit(clearance / LABEL_MARGIN);
}
