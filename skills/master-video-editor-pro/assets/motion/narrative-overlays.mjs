/**
 * Samuel motion-library proof. Stateless SVG, not an autonomous player.
 * Design research: ../research/data-floating-ui.json. No upstream runtime/code copied.
 * The fixture below is explicitly synthetic DEMO data, never business evidence.
 * Host: load Poppins Regular/ExtraBold before capturing inline SVG.
 */
export const DEMO_DATA = Object.freeze([
  {label: 'LUN', value: 28}, {label: 'MAR', value: 43},
  {label: 'MIÉ', value: 39}, {label: 'JUE', value: 67},
  {label: 'VIE', value: 84},
].map(Object.freeze));

const C = {ink: '#10191d', glass: '#111c25', cream: '#f3efdf', muted: '#b7c4c7', blue: '#a9e5ef'};
const FONT = 'Poppins, Arial, sans-serif';
const n = v => Number(v.toFixed(4));
const clamp = x => Math.max(0, Math.min(1, x));
const mix = (a, b, p) => a + (b - a) * p;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'}[c]));
const num = v => Number.isInteger(v) ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(n(v)).replace('.', ',');

// The documented strong UI curves; solve x(t), then evaluate y(t).
function cubicBezier(x1, y1, x2, y2, value) {
  const x = clamp(value);
  if (x === 0 || x === 1) return x;
  const sample = (t, a, b) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3;
  let lo = 0, hi = 1;
  for (let i = 0; i < 24; i++) {
    const t = (lo + hi) / 2;
    if (sample(t, x1, x2) < x) lo = t; else hi = t;
  }
  return sample((lo + hi) / 2, y1, y2);
}
const easeOut = p => cubicBezier(.23, 1, .32, 1, p);
const easeMove = p => cubicBezier(.77, 0, .175, 1, p);
const beat = (frame, start, length, ease = easeOut) => ease(clamp((frame - start) / Math.max(1, length)));

function validate(o = {}) {
  if (o == null || typeof o !== 'object' || !Object.hasOwn(o, 'protectedIntroEndFrame')) throw new Error('protectedIntroEndFrame is required per project; pass0 explicitly for an isolated shot');
  const {frame = 0, fps = 30, width = 1080, height = 1920, protectedIntroEndFrame, reducedMotion = false} = o;
  if (!Number.isSafeInteger(frame) || frame < 0) throw new Error('frame must be a nonnegative integer');
  if (!Number.isFinite(fps) || fps <= 0 || !Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) throw new Error('Invalid fps or output dimensions');
  if (!Number.isSafeInteger(protectedIntroEndFrame) || protectedIntroEndFrame < 0) throw new Error('Invalid protected intro frame');
  return {frame, fps, width, height, protectedIntroEndFrame, reducedMotion: Boolean(reducedMotion)};
}
function svgDoc(o, defs, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${n(o.width)}" height="${n(o.height)}" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid meet" role="img"><defs>${defs}</defs>${body}</svg>`;
}
function baseDefs(id, blur = 0) {
  return `<linearGradient id="${id}_glass" x2=".8" y2="1"><stop stop-color="#637b85" stop-opacity=".42"/><stop offset=".32" stop-color="${C.glass}" stop-opacity=".88"/><stop offset="1" stop-color="#07111b" stop-opacity=".94"/></linearGradient>
  <linearGradient id="${id}_edge" x2="1" y2="1"><stop stop-color="#edf7f4" stop-opacity=".8"/><stop offset=".36" stop-color="#dce9e8" stop-opacity=".18"/><stop offset="1" stop-color="#93d7e4" stop-opacity=".5"/></linearGradient>
  <linearGradient id="${id}_area" x2="0" y2="1"><stop stop-color="${C.blue}" stop-opacity=".28"/><stop offset="1" stop-color="${C.blue}" stop-opacity="0"/></linearGradient>
  <filter id="${id}_shadow" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="24" stdDeviation="23" flood-color="#000" flood-opacity=".3"/></filter>
  <filter id="${id}_motion" x="-40%" y="-50%" width="180%" height="200%"><feGaussianBlur stdDeviation="${n(Math.max(0, blur))}"/></filter>`;
}
function glass(id, x, y, w, h, r = 34) {
  return `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="url(#${id}_glass)" stroke="url(#${id}_edge)" stroke-width="1.7" filter="url(#${id}_shadow)"/>`;
}
function text(x, y, value, size = 28, weight = 400, fill = C.cream, extra = '') {
  return `<text x="${n(x)}" y="${n(y)}" fill="${fill}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" ${extra}>${esc(value)}</text>`;
}
function demoBadge(x, y) {
  return `<rect x="${x}" y="${y}" width="112" height="34" rx="17" fill="${C.blue}"/>${text(x + 56, y + 23, 'DEMO', 16, 800, C.ink, 'text-anchor="middle" letter-spacing="1.6"')}`;
}
function heading(kicker, first, second) {
  return text(80, 160, kicker, 19, 500, C.muted, 'letter-spacing="3"') +
    text(76, 246, first, 65, 800) + text(78, 316, second, 46, 400);
}
function meta(o, scene, extra = {}) {
  return {scene, outputFrame: o.frame, fps: o.fps, outputTimeSeconds: o.frame / o.fps,
    coordinateSpace: [1080, 1920], alpha: 'transparent SVG background',
    motionClock: 'absolute output frame; no timers, RAF, pointer or randomness',
    requiredFonts: ['Poppins Regular', 'Poppins ExtraBold'],
    glassTreatment: 'SVG surface illustration; no physical background refraction is claimed',
    dataStatus: 'DEMO, not measured business performance', ...extra};
}
function empty(o, reason) {
  return {svg: svgDoc(o, '', ''), metadata: meta(o, 'none', {reason, protected: reason === 'protected-intro'})};
}

// Monotone cubic Hermite interpolation: preserves each recorded point, with no
// invented overshoot between them. The motion reveal uses the separate cubic curve.
function monotonePath(points) {
  const slopes = points.slice(1).map((p, i) => (p.y - points[i].y) / (p.x - points[i].x));
  const m = points.map((_, i) => i === 0 ? slopes[0] : i === points.length - 1 ? slopes.at(-1) : slopes[i - 1] * slopes[i] <= 0 ? 0 : 2 / (1 / slopes[i - 1] + 1 / slopes[i]));
  slopes.forEach((d, i) => {
    if (d === 0) {m[i] = 0; m[i + 1] = 0; return;}
    const a = m[i] / d, b = m[i + 1] / d, length = Math.hypot(a, b);
    if (length > 3) {m[i] *= 3 / length; m[i + 1] *= 3 / length;}
  });
  let path = `M${n(points[0].x)},${n(points[0].y)}`;
  points.slice(1).forEach((p, j) => {
    const a = points[j], third = (p.x - a.x) / 3;
    path += ` C${n(a.x + third)},${n(a.y + m[j] * third)} ${n(p.x - third)},${n(p.y - m[j + 1] * third)} ${n(p.x)},${n(p.y)}`;
  });
  return path;
}

/** Returns {svg,metadata}. data=[{label:string,value:finite number}], at least2. */
export function renderDataChart(data, options = {}) {
  const o = validate(options);
  if (o.frame < o.protectedIntroEndFrame) return empty(o, 'protected-intro');
  if (!Array.isArray(data) || data.length < 2 || data.length > 24 || data.some(d => typeof d?.label !== 'string' || !Number.isFinite(d.value))) throw new Error('Use2–24 explicit labeled finite records');
  const provenance = options.provenance ?? 'DEMO';
  if (provenance !== 'DEMO' && (typeof options.source !== 'string' || !options.source.trim())) throw new Error('Non-demo data requires a source string');
  const id = String(options.idPrefix ?? 'data_chart').replace(/[^a-zA-Z0-9_]/g, '_');
  const f = o.frame - o.protectedIntroEndFrame;
  const unit = options.unit ?? 'pedidos';
  const reveal = o.reducedMotion ? 1 : beat(f, Math.round(o.fps * .45), Math.round(o.fps * 2.3), easeMove);
  const enter = o.reducedMotion ? 1 : beat(f, 0, Math.round(o.fps * .5));
  const values = data.map(d => d.value), min = Math.min(0, ...values), max = Math.max(1, ...values);
  const plot = {x: 160, y: 670, w: 760, h: 430};
  const points = data.map((d, i) => ({x: plot.x + i / (data.length - 1) * plot.w, y: plot.y + plot.h - (d.value - min) / (max - min) * plot.h}));
  const path = monotonePath(points), baseY = plot.y + plot.h - (0 - min) / (max - min) * plot.h;
  const activeIndex = Math.min(data.length - 1, Math.floor((data.length - 1) * reveal + 1e-9));
  const active = data[activeIndex];
  const defs = baseDefs(id) + `<clipPath id="${id}_reveal"><rect x="${plot.x - 9}" y="${plot.y - 22}" width="${n(Math.max(18, (plot.w + 18) * reveal))}" height="${plot.h + 44}"/></clipPath>`;
  let chart = glass(id, 80, 420, 920, 860) + text(122, 480, options.title ?? 'EVOLUCIÓN DEL EJEMPLO', 19, 500, C.muted);
  chart += provenance === 'DEMO' ? demoBadge(844, 450) : text(956, 480, 'DATOS APORTADOS', 15, 500, C.blue, 'text-anchor="end"');
  chart += text(120, 586, num(active.value), 72, 800, C.cream) + text(126, 622, `${unit} · ${active.label} · último dato revelado`, 21, 400, C.muted);
  for (let i = 0; i <= 4; i++) {
    const y = plot.y + i / 4 * plot.h, value = max - i / 4 * (max - min);
    chart += `<line x1="${plot.x}" x2="${plot.x + plot.w}" y1="${y}" y2="${y}" stroke="#d8e7e8" stroke-opacity=".15"/>` + text(137, y + 7, num(n(value)), 17, 400, C.muted, 'text-anchor="end"');
  }
  chart += `<g clip-path="url(#${id}_reveal)"><path d="${path} L${points.at(-1).x},${baseY} L${points[0].x},${baseY} Z" fill="url(#${id}_area)"/><path d="${path}" fill="none" stroke="${C.blue}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  points.forEach((p, i) => {chart += `<circle cx="${n(p.x)}" cy="${n(p.y)}" r="${i === activeIndex ? 9 : 5}" fill="${C.cream}" stroke="${C.glass}" stroke-width="3"/>`;});
  chart += '</g>';
  const labelStride = Math.max(1, Math.ceil(data.length / 6));
  points.forEach((p, i) => {if (i % labelStride === 0 || i === points.length - 1) chart += text(p.x, 1144, data[i].label, 18, 500, C.muted, 'text-anchor="middle"');});
  chart += text(122, 1226, provenance === 'DEMO' ? 'Datos de muestra. No representan ventas reales.' : `Fuente: ${options.source}`, 17, 400, C.muted);
  const body = heading('01 / DATOS CON CONTEXTO', 'DATOS QUE SE ENTIENDEN.', 'Una cifra. Una historia.') + `<g transform="translate(0 ${n(36 * (1 - enter))})">${chart}</g>`;
  return {svg: svgDoc(o, defs, body), metadata: meta(o, 'data-chart', {provenance, source: options.source ?? null,
    dataStatus: provenance === 'DEMO' ? 'DEMO, not measured business performance' : 'Caller-provided data; provenance not independently verified by renderer',
    records: data.map(d => ({label: d.label, value: d.value})), activeRecordIndex: activeIndex,
    activeValue: active.value, revealProgress: reveal, fixedDomain: [min, max], clipRevealed: true,
    sourceValuesUntouched: true, purpose: 'Explain a dataset with a clipped cubic reveal; last visible known record drives the KPI.',
    layerIntent: 'Essential chart labels in front or outside person silhouette; do not hide metrics behind head.'})};
}

function phoneFrame(id, screen) {
  return `<rect x="105" y="450" width="420" height="830" rx="60" fill="#070d12" stroke="url(#${id}_edge)" stroke-width="3" filter="url(#${id}_shadow)"/>
    <g clip-path="url(#${id}_screen)">${screen}</g><rect x="258" y="474" width="114" height="22" rx="11" fill="#03070a"/><rect x="255" y="1240" width="120" height="5" rx="2.5" fill="${C.cream}" fill-opacity=".6"/>`;
}
function phoneDefs(id) {
  return `<clipPath id="${id}_screen"><rect x="121" y="466" width="388" height="796" rx="47"/></clipPath>`;
}
function cardTile(id, x, y, w, label, sub, selected = false) {
  return `<rect x="${x}" y="${y}" width="${w}" height="108" rx="22" fill="${selected ? C.blue : '#2b3940'}" fill-opacity="${selected ? 1 : .72}" stroke="${selected ? C.blue : '#61737a'}"/>` +
    text(x + 24, y + 43, label, 23, 800, selected ? C.ink : C.cream) + text(x + 24, y + 77, sub, 17, 400, selected ? C.ink : C.muted);
}
function cursor(x, y, scale = 1) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(scale)})"><path d="M0 0 L0 45 L12 32 L22 54 L32 49 L22 28 L40 28 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/></g>`;
}
function renderFloatingUI(o, localFrame) {
  const id = 'floating_ui', f = localFrame;
  const chooseFrame = Math.round(o.fps * 1.2), detailsStart = chooseFrame + 5;
  const selection = f >= chooseFrame;
  const detail = o.reducedMotion ? Number(selection) : beat(f, detailsStart, Math.round(o.fps * .55), easeMove);
  const pointerMove = o.reducedMotion ? 1 : beat(f, Math.round(o.fps * .4), Math.round(o.fps * .7), easeMove);
  const pressed = 1 - .12 * Math.sin(Math.PI * clamp((f - chooseFrame) / (o.fps * .18)));
  const defs = baseDefs(id) + phoneDefs(id);
  let screen = `<rect x="121" y="466" width="388" height="796" fill="#102027"/>` + text(156, 558, 'Panel de ejemplo', 25, 800) + text(156, 595, 'SELECCIONA UNA OPCIÓN', 15, 500, C.muted, 'letter-spacing="1"');
  screen += cardTile(id, 146, 640, 338, 'Ofertas', 'Configura tu propuesta');
  screen += cardTile(id, 146, 766, 338, 'Pedidos', 'Revisa los detalles', selection);
  screen += cardTile(id, 146, 892, 338, 'Clientes', 'Conserva el contexto');
  screen += demoBadge(156, 1134);
  let body = heading('02 / ACCIÓN → RESPUESTA', 'ELIGE. CONFIRMA. SIGUE.', 'La interfaz cuenta el proceso.') + phoneFrame(id, screen);
  body += `<g transform="translate(${n(90 * (1 - detail))} 0) scale(${n(.96 + .04 * detail)} .98)" opacity="${n(detail)}">` + glass(id, 590, 690, 410, 390) +
    text(624, 748, 'DETALLE DEL PEDIDO', 17, 500, C.muted) + text(624, 820, 'Contexto completo', 27, 800) +
    text(624, 874, 'Producto · Entrega · Cliente', 18, 400, C.muted) + `<path d="M624 910 H960" stroke="#d8e7e8" stroke-opacity=".18"/>` +
    text(624, 962, 'Listo para el siguiente paso', 19, 500, C.blue) + '</g>';
  body += cursor(mix(630, 420, pointerMove), mix(1200, 821, pointerMove), pressed);
  if (f >= chooseFrame && f < chooseFrame + o.fps * .35) {
    const p = beat(f, chooseFrame, Math.round(o.fps * .35));
    body += `<circle cx="420" cy="821" r="${n(16 + p * 38)}" fill="none" stroke="${C.blue}" stroke-width="3" opacity="${n(1 - p)}"/>`;
  }
  body += text(110, 1410, 'DEMO · No es una cuenta ni una venta real.', 21, 400, C.muted);
  return {svg: svgDoc(o, defs, body), metadata: meta(o, 'floating-interface', {
    localFrame: f, state: selection ? detail === 1 ? 'details' : 'selecting-to-details' : 'select',
    selectedItem: selection ? 'Pedidos' : null, detailsProgress: detail,
    selectionFrame: chooseFrame, causeEffectDelayFrames: 5, projection: '2D SVG device illustration, not a3D engine',
    purpose: 'Show a meaningful selection causing a detail view; frame-seekable action sequence.'})};
}

function bezierPoint(p, a, b, c, d) {
  const q = 1 - p;
  return {x: q ** 3 * a.x + 3 * q * q * p * b.x + 3 * q * p * p * c.x + p ** 3 * d.x,
    y: q ** 3 * a.y + 3 * q * q * p * b.y + 3 * q * p * p * c.y + p ** 3 * d.y};
}
function renderFrameBreak(o, localFrame) {
  const id = 'frame_break', f = localFrame;
  const liftStart = Math.round(o.fps * .6), travelStart = Math.round(o.fps * 1.15);
  const lift = o.reducedMotion ? Number(f >= liftStart) : beat(f, liftStart, Math.round(o.fps * .45));
  const travel = o.reducedMotion ? Number(f >= travelStart) : beat(f, travelStart, Math.round(o.fps * 1.3), easeMove);
  const start = {x: 150, y: 800}, end = {x: 620, y: 760};
  const pos = bezierPoint(travel, start, {x: 220, y: 390}, {x: 800, y: 390}, end);
  const velocity = Math.abs(bezierPoint(clamp(travel + .002), start, {x: 220, y: 390}, {x: 800, y: 390}, end).x - pos.x);
  const blur = o.reducedMotion ? 0 : Math.min(2.8, velocity * 1.1);
  const defs = baseDefs(id, blur) + phoneDefs(id);
  let screen = `<rect x="121" y="466" width="388" height="796" fill="#102027"/>` + text(156, 560, 'Una idea útil', 27, 800) + text(156, 600, 'AHORA COBRA VIDA', 15, 500, C.muted, 'letter-spacing="1"');
  screen += `<rect x="145" y="796" width="340" height="116" rx="24" fill="none" stroke="${C.blue}" stroke-opacity=".45" stroke-dasharray="7 9"/>`;
  if (lift === 0) screen += cardTile(id, 150, 800, 330, 'Tu propuesta', 'DEMO · EJEMPLO', true);
  let body = heading('03 / CONTINUIDAD ESPACIAL', 'SALE DEL MARCO.', 'Sigue siendo la misma idea.') + phoneFrame(id, screen);
  body += glass(id, 580, 620, 430, 500) + text(616, 676, 'EN LA SIGUIENTE ESCENA', 17, 500, C.muted) + text(616, 970, 'Una acción tiene efecto.', 24, 800) + text(616, 1020, 'Sin teletransportar elementos.', 18, 400, C.muted);
  if (lift > 0) {
    const rotation = Math.sin(Math.PI * travel) * -13, scale = 1 + .06 * lift;
    body += `<g filter="url(#${id}_motion)" transform="translate(${n(pos.x)} ${n(pos.y - lift * 24)}) rotate(${n(rotation)} 165 54) scale(${n(scale)})">${cardTile(id, 0, 0, 330, 'Tu propuesta', 'DEMO · EJEMPLO', true)}</g>`;
  }
  body += text(110, 1410, 'El elemento cruza el límite del dispositivo.', 25, 500, C.cream) + text(110, 1450, 'DEMO · Trayectoria y proyección SVG calculadas por fotograma.', 18, 400, C.muted);
  return {svg: svgDoc(o, defs, body), metadata: meta(o, 'frame-break', {
    localFrame: f, state: travel === 1 ? 'landed' : lift > 0 ? 'outside-device' : 'inside-device',
    lifted: lift > 0, travelProgress: travel, itemPosition: {x: n(pos.x), y: n(pos.y - lift * 24)},
    itemOutsidePhoneClip: lift > 0, projection: 'SVG transform projection; not physical3D',
    purpose: 'Carry the same card from a clipped phone screen into a second scene via cubic path.',
    layerIntent: 'Object moves outside the phone screen clip. Actual subject occlusion must be supplied by host.'})};
}

/** Three4-second scenes after protectedIntroEndFrame, evaluated in output frames. */
export function sampleNarrativeScene(options = {}) {
  const o = validate(options);
  if (o.frame < o.protectedIntroEndFrame) return empty(o, 'protected-intro');
  const local = o.frame - o.protectedIntroEndFrame, length = Math.max(1, Math.round(o.fps * 4));
  if (local < length) return renderDataChart(DEMO_DATA, {...options, ...o, provenance: 'DEMO', source: 'explicit DEMO_DATA fixture', idPrefix: 'narrative_chart'});
  if (local < length * 2) return renderFloatingUI(o, local - length);
  if (local < length * 3) return renderFrameBreak(o, local - length * 2);
  return empty(o, 'proof-complete');
}
