/**
 * Reference-style luminous globe, rendered from real spherical geography.
 * Inverse orthographic sphere projection gives visible land texels their true
 * longitude/latitude. Rotating longitude changes coastlines and visibility;
 * this is not a rotated 2D icon or an ellipse approximation.
 *
 * Data: topojson/world-atlas@2, Natural Earth 4.1.0 land boundaries, 1:110m.
 * See data/world-atlas-source.json for the verified data source and SHA-256.
 */

type Topology = {
  transform: {scale: [number, number]; translate: [number, number]};
  arcs: number[][][];
  objects: {land: {type: string; geometries: any[]}};
};
type Vec = [number, number, number];
const TAU = Math.PI * 2;
const SIZE = 600, CENTER = 300, RADIUS = 235;
const MAP_W = 2048, MAP_H = 1024;
const TILT_X = .16, TILT_Z = -.13;
const INITIAL_Y = .10, RADIANS_PER_SECOND = -.72;

function surface(width = SIZE, height = SIZE) {
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const context = canvas.getContext('2d')!;
  context.imageSmoothingEnabled = true; context.imageSmoothingQuality = 'high';
  return {canvas, context};
}

function landMask(topology: Topology) {
  const {canvas, context} = surface(MAP_W, MAP_H);
  const {scale, translate} = topology.transform;
  const decoded = topology.arcs.map(arc => {
    let x = 0, y = 0;
    return arc.map(([dx, dy]) => {
      x += dx; y += dy;
      return [x * scale[0] + translate[0], y * scale[1] + translate[1]];
    });
  });
  function ring(indices: number[]) {
    const points: number[][] = [];
    for (const id of indices) {
      const arc = id < 0 ? [...decoded[~id]].reverse() : decoded[id];
      points.push(...(points.length ? arc.slice(1) : arc));
    }
    // Unwrap dateline crossings, then repeat the polygon on the flat texture.
    let previous = points[0]?.[0] ?? 0;
    return points.map(([longitude, latitude]) => {
      while (longitude - previous > 180) longitude -= 360;
      while (longitude - previous < -180) longitude += 360;
      previous = longitude;
      return [(longitude + 180) / 360 * MAP_W, (90 - latitude) / 180 * MAP_H];
    });
  }
  context.fillStyle = '#ffffff';
  let polygons = 0, vertices = 0;
  for (const geometry of topology.objects.land.geometries) {
    const items = geometry.type === 'Polygon' ? [geometry.arcs] : geometry.arcs;
    for (const polygon of items) {
      const rings = polygon.map((indices: number[]) => ring(indices));
      polygons++; vertices += rings.reduce((sum: number, r: any[]) => sum + r.length, 0);
      for (const shift of [-MAP_W, 0, MAP_W]) {
        context.beginPath();
        for (const coordinates of rings) {
          coordinates.forEach(([x, y]: number[], index: number) => {
            if (index === 0) context.moveTo(x + shift, y);
            else context.lineTo(x + shift, y);
          });
          context.closePath();
        }
        context.fill('evenodd');
      }
    }
  }
  const rgba = context.getImageData(0, 0, MAP_W, MAP_H).data;
  const alpha = new Uint8Array(MAP_W * MAP_H);
  for (let i = 0; i < alpha.length; i++) alpha[i] = rgba[i * 4 + 3];
  return {canvas, alpha, polygons, vertices};
}

function geo(longitude: number, latitude: number): Vec {
  const c = Math.cos(latitude);
  return [c * Math.sin(longitude), Math.sin(latitude), c * Math.cos(longitude)];
}
function rotate(point: Vec, angle: number): Vec {
  const cy = Math.cos(angle), sy = Math.sin(angle);
  const cx = Math.cos(TILT_X), sx = Math.sin(TILT_X);
  const cz = Math.cos(TILT_Z), sz = Math.sin(TILT_Z);
  const x1 = point[0] * cy + point[2] * sy;
  const z1 = -point[0] * sy + point[2] * cy;
  const y2 = point[1] * cx - z1 * sx;
  const z2 = point[1] * sx + z1 * cx;
  return [x1 * cz - y2 * sz, x1 * sz + y2 * cz, z2];
}

/** No clocks, random values, requestAnimationFrame or asynchronous frame work. */
export async function createReferenceGlobe(
  topologyUrl: string | URL = new URL('./data/land-110m.topojson', import.meta.url),
) {
  const response = await fetch(topologyUrl);
  if (!response.ok) throw new Error(`Globe geography: HTTP ${response.status}`);
  const topology = await response.json() as Topology;
  const world = landMask(topology);
  const output = surface(), body = surface(), land = surface(), glow = surface();
  const landPixels = land.context.createImageData(SIZE, SIZE);
  const baseU: number[] = [], row0: number[] = [], row1: number[] = [];
  const fracY: number[] = [], addresses: number[] = [], coverage: number[] = [], shade: number[] = [];
  const cx = Math.cos(TILT_X), sx = Math.sin(TILT_X);
  const cz = Math.cos(TILT_Z), sz = Math.sin(TILT_Z);

  // The camera-facing hemisphere is solved once. Y-spin changes longitude only;
  // inverse tilt is already included in each precomputed spherical coordinate.
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    const nx = (x + .5 - CENTER) / RADIUS, ny = -(y + .5 - CENTER) / RADIUS;
    const r2 = nx * nx + ny * ny;
    if (r2 >= 1) continue;
    const nz = Math.sqrt(1 - r2);
    const x2 = nx * cz + ny * sz, y2 = -nx * sz + ny * cz;
    const wy = y2 * cx + nz * sx, wz = -y2 * sx + nz * cx;
    const longitude = Math.atan2(x2, wz), latitude = Math.asin(Math.max(-1, Math.min(1, wy)));
    const v = Math.max(0, Math.min(MAP_H - 1.001, (.5 - latitude / Math.PI) * MAP_H));
    baseU.push((longitude / TAU + .5) * MAP_W);
    row0.push(Math.floor(v) * MAP_W); row1.push((Math.floor(v) + 1) * MAP_W);
    fracY.push(v % 1); addresses.push((y * SIZE + x) * 4);
    coverage.push(Math.min(1, (1 - Math.sqrt(r2)) * RADIUS));
    shade.push(.91 + .09 * nz);
  }
  const lines: Vec[][] = [];
  for (let meridian = 0; meridian < 4; meridian++) {
    const lambda = meridian * Math.PI / 4;
    lines.push(Array.from({length: 241}, (_, i) => geo(lambda, -Math.PI + i / 240 * TAU)));
  }
  for (const latitude of [-40, 0, 40]) {
    lines.push(Array.from({length: 241}, (_, i) => geo(-Math.PI + i / 240 * TAU, latitude * Math.PI / 180)));
  }

  function grid(angle: number) {
    const context = body.context;
    context.strokeStyle = '#dbf2ff'; context.lineWidth = 2.45;
    context.lineCap = 'round'; context.lineJoin = 'round';
    for (const line of lines) {
      context.beginPath(); let visible = false;
      for (const point of line) {
        const [x, y, z] = rotate(point, angle);
        if (z < 0) {visible = false; continue;}
        if (!visible) context.moveTo(CENTER + x * RADIUS, CENTER - y * RADIUS);
        else context.lineTo(CENTER + x * RADIUS, CENTER - y * RADIUS);
        visible = true;
      }
      context.stroke();
    }
  }

  let previousAge = NaN;
  function frame(age: number): HTMLCanvasElement {
    if (!Number.isFinite(age)) throw new TypeError('Globe age must be a finite number');
    age = Math.max(0, age);
    if (age === previousAge) return output.canvas;
    previousAge = age;
    const angle = INITIAL_Y + age * RADIANS_PER_SECOND;
    const shift = -angle / TAU * MAP_W, pixels = landPixels.data;
    for (let i = 0; i < addresses.length; i++) {
      let u = (baseU[i] + shift) % MAP_W;
      if (u < 0) u += MAP_W;
      const u0 = Math.floor(u), u1 = (u0 + 1) % MAP_W, fx = u - u0, fy = fracY[i];
      const a0 = world.alpha[row0[i] + u0] * (1 - fx) + world.alpha[row0[i] + u1] * fx;
      const a1 = world.alpha[row1[i] + u0] * (1 - fx) + world.alpha[row1[i] + u1] * fx;
      const at = addresses[i];
      pixels[at] = Math.round(247 * shade[i]);
      pixels[at + 1] = Math.round(252 * shade[i]); pixels[at + 2] = 255;
      pixels[at + 3] = Math.round((a0 * (1 - fy) + a1 * fy) * coverage[i]);
    }
    land.context.putImageData(landPixels, 0, 0);
    const b = body.context;
    b.clearRect(0, 0, SIZE, SIZE);
    grid(angle);
    b.drawImage(land.canvas, 0, 0);
    b.strokeStyle = '#edf9ff'; b.lineWidth = 3.4;
    b.beginPath(); b.arc(CENTER, CENTER, RADIUS + 1.6, 0, TAU); b.stroke();

    const g = glow.context;
    g.clearRect(0, 0, SIZE, SIZE); g.globalCompositeOperation = 'source-over';
    g.drawImage(body.canvas, 0, 0); g.globalCompositeOperation = 'source-in';
    g.fillStyle = '#238cff'; g.fillRect(0, 0, SIZE, SIZE); g.globalCompositeOperation = 'source-over';
    const c = output.context;
    c.clearRect(0, 0, SIZE, SIZE); c.save();
    c.globalAlpha = .58; c.filter = 'blur(16px)'; c.drawImage(glow.canvas, 0, 0);
    c.globalAlpha = .72; c.filter = 'blur(5px)'; c.drawImage(glow.canvas, 0, 0);
    c.restore(); c.drawImage(body.canvas, 0, 0);
    return output.canvas;
  }

  frame(0);
  return {
    frame,
    meta: {
      width: SIZE, height: SIZE, transparent: true,
      renderer: 'Deterministic inverse orthographic 3D sphere rasterizer + forward-projected front-hemisphere meridians',
      geometry: 'Natural Earth land boundaries via topojson/world-atlas@2 land-110m',
      source: 'https://github.com/topojson/world-atlas',
      polygons: world.polygons, coastlineVertices: world.vertices,
      rotationAxis: 'Y', radiansPerSecond: RADIANS_PER_SECOND, initialY: INITIAL_Y,
      tiltXRadians: TILT_X, tiltZRadians: TILT_Z,
      radius: RADIUS, meridianGreatCircles: 4, latitudeCircles: [-40, 0, 40],
      appearance: 'White/ice-blue land, transparent oceans, blue rim glow; rear hemisphere occluded',
      reusesMutableOutputCanvas: true, alreadyContainsBlueGlow: true,
      noWallClock: true, noRandomness: true, noDependenciesInstalled: true,
    },
  };
}
