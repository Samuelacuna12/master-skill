/**
 * Samuel 1 · deterministic DIGITAL camera bank. Original implementation.
 * No packages, DOM, RAF, random, previous-frame state, tracking or retiming.
 * This returns one uniform affine pose; apply the SAME pose to source RGB and
 * its SAME-SOURCE-FRAME person alpha. It is a 2D digital reframe, not 3D capture.
 *
 * Cubic ease is Bézier (1/3,0,2/3,1): zero endpoint velocities. Every preset is
 * a CLOSED excursion identity→zoom→identity. No side of a source cut receives
 * an independently registered face/cover matrix (the DIA5 failure).
 */
const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
const smoothBezier = (u) => {u = clamp(u); return u * u * (3 - 2 * u);};
const IDENTITY = Object.freeze({scale: 1, tx: 0, ty: 0, rotation: 0, blurPx: 0, active: false});
const shape = (attack, hold) => [[0, 0], [attack, 1], [attack + hold, 1], [1, 0]];
const rawPresets = [
  {id: 'beat-punch', label: 'Punch de énfasis', peakScale: 1.08, durationFrames: 12, keys: shape(.28, .04)},
  {id: 'snap-hold', label: 'Entrada rápida con pausa', peakScale: 1.065, durationFrames: 18, keys: shape(.16, .36)},
  {id: 'micro-emphasis', label: 'Acento pequeño', peakScale: 1.025, durationFrames: 10, keys: shape(.38, .10)},
  {id: 'fast-in-slow-out', label: 'Golpe y salida larga', peakScale: 1.10, durationFrames: 15, keys: shape(.20, .06)},
  {id: 'reveal-out', label: 'Preparación continua y zoom out rápido', peakScale: 1.075, durationFrames: 14, keys: shape(.62, .06)},
  {id: 'double-tap', label: 'Doble acento con retorno real entre golpes', peakScale: 1.085, durationFrames: 21, keys: [[0,0],[.16,.65],[.36,0],[.44,0],[.63,1],[.69,1],[1,0]]},
  {id: 'two-step', label: 'Dos niveles de acercamiento', peakScale: 1.08, durationFrames: 22, keys: [[0,0],[.18,.4375],[.33,.4375],[.53,1],[.69,1],[1,0]]},
  {id: 'lateral-whip', label: 'Barrido lateral dentro del crop', peakScale: 1.09, durationFrames: 14, keys: shape(.27,.22), whipX: .78, whipY: 0},
  {id: 'diagonal-whip', label: 'Barrido diagonal de revelado', peakScale: 1.085, durationFrames: 16, keys: shape(.33,.13), whipX: -.60, whipY: .52},
  {id: 'orbital-pan', label: 'Arco óptico sobre fotografía plana', peakScale: 1.06, durationFrames: 24, keys: shape(.28,.40), whipX: .70, whipY: .42, orbital: true},
];
export const ZOOM_PRESETS = Object.freeze(rawPresets.map(p => Object.freeze({...p, keys: Object.freeze(p.keys.map(k => Object.freeze(k)))})));
const byId = new Map(ZOOM_PRESETS.map(p => [p.id, p]));
const finite = (v, name) => {if (!Number.isFinite(v)) throw new TypeError(`${name} must be finite`); return v;};

function envelopeAt(keys, u) {
  if (u <= 0 || u >= 1) return 0;
  for (let i = 1; i < keys.length; i++) {
    const [b, bv] = keys[i], [a, av] = keys[i - 1];
    if (u <= b) return av + (bv - av) * smoothBezier((u - a) / (b - a));
  }
  return 0;
}

/**
 * frame/startFrame/durationFrames/protectedIntroEndFrame use ONE OUTPUT clock.
 * Fractional frame samples are allowed for deterministic shutter sampling.
 * protectedIntroEndFrame is REQUIRED and belongs to the project. Events
 * scheduled before that guard fail: this module never silently reschedules.
 * subjectFocal is a pixel point in the pre-transform photo, frozen/smoothed
 * by the caller for this event. This module neither detects nor tracks faces.
 * All source and output viewports are assumed identical width×height.
 * maxScale can only REDUCE the bank's hard ceiling1.10. Events must be chosen,
 * not multiplied on top of one another; matrix products can breach the cap.
 */
export function sampleZoom({
  preset = 'beat-punch', frame, fps = 30, startFrame = 0, durationFrames,
  subjectFocal, protectedIntroEndFrame, width = 1080, height = 1920,
  intensity = 1, maxScale = 1.10, maxBlurPx = 8, shutterFraction = .35,
} = {}) {
  const spec = byId.get(preset);
  if (!spec) throw new RangeError(`Unknown zoom preset: ${preset}`);
  finite(frame, 'frame'); finite(fps, 'fps'); finite(startFrame, 'startFrame');
  finite(protectedIntroEndFrame, 'protectedIntroEndFrame'); finite(width, 'width'); finite(height, 'height');
  finite(intensity, 'intensity'); finite(maxScale, 'maxScale'); finite(maxBlurPx, 'maxBlurPx'); finite(shutterFraction, 'shutterFraction');
  const duration = durationFrames ?? spec.durationFrames;
  finite(duration, 'durationFrames');
  if (fps <= 0 || width <= 0 || height <= 0 || duration < 2 || startFrame < 0 || protectedIntroEndFrame < 0) throw new RangeError('Positive dimensions/fps, duration>=2 and nonnegative schedule required');
  if (intensity < 0 || intensity > 1 || maxScale < 1 || maxScale > 1.10 || maxBlurPx < 0 || maxBlurPx > 12 || shutterFraction < 0 || shutterFraction > 1) throw new RangeError('Invalid zoom, blur or shutter limit');
  const focal = subjectFocal ?? {x: width * .5, y: height * .35};
  const fx = clamp(finite(focal.x, 'subjectFocal.x') / width);
  const fy = clamp(finite(focal.y, 'subjectFocal.y') / height);
  if (startFrame < protectedIntroEndFrame) throw new RangeError('startFrame must be at or after the explicit project intro guard');
  const start = startFrame, end = start + duration;
  if (frame <= start || frame >= end || intensity === 0 || maxScale === 1) return {...IDENTITY};
  const amplitude = Math.min(spec.peakScale - 1, maxScale - 1) * intensity;
  function poseAt(f) {
    const u = (f - start) / duration, envelope = envelopeAt(spec.keys, u);
    const scale = Math.min(1.10, 1 + amplitude * envelope);
    const xWave = (spec.whipX ?? 0) * Math.sin(2 * Math.PI * clamp(u));
    const yWave = (spec.whipY ?? 0) * (spec.orbital ? Math.cos(2 * Math.PI * clamp(u)) - 1 : Math.sin(2 * Math.PI * clamp(u)));
    // Focal motion stays INSIDE [0,1] analytically; no hard per-frame clipping
    // or surprise cover zoom is needed at any of the four image borders.
    const x = fx + Math.min(fx, 1 - fx) * xWave;
    const y = fy + Math.min(fy, 1 - fy) * yWave;
    return {scale, tx: -(scale - 1) * width * x, ty: -(scale - 1) * height * y, envelope};
  }
  const p = poseAt(frame), a = poseAt(frame - .25), b = poseAt(frame + .25);
  let cornerSpeed = 0;
  for (const x of [0, width]) for (const y of [0, height]) {
    cornerSpeed = Math.max(cornerSpeed, Math.hypot((b.scale - a.scale) * x + b.tx - a.tx, (b.scale - a.scale) * y + b.ty - a.ty) / .5);
  }
  const blurPx = Math.min(maxBlurPx, cornerSpeed * shutterFraction) * p.envelope;
  return {scale: p.scale, tx: p.tx, ty: p.ty, rotation: 0, blurPx, active: p.envelope > 0};
}

export const zoomBankContract = Object.freeze({
  geometry: 'Uniform 2D photographic scale/translation, zero rotation; no real 3D or person tracking',
  clock: 'One authoritative output-frame clock; raw/alpha loading maps separately to the same source frame',
  units: 'Scale unitless; tx/ty/subjectFocal/blurPx in composition pixels; rotation in degrees (always0)',
  intro: 'Explicit project guard is required; missing guard or startFrame<guard throws. No automatic rescheduling.',
  cap: 'All poses1<=scale<=1.10; maxScale only lowers that cap; no multiplying overlapping poses',
  crop: 'tx∈[-width*(scale-1),0], ty∈[-height*(scale-1),0]; input source must cover the whole viewport',
  continuity: 'Cubic Bézier interpolation at every key; identity at event boundaries; no one-sided source-cut matrices',
  depth: 'Apply the same result to RGB and frame-aligned alpha foreground, then composite graphics by depth',
  use: 'A reusable menu of10 options, not an instruction to put10zooms in each video',
});
