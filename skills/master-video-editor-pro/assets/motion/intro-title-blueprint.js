const clamp = p => Math.max(0, Math.min(1, p));
const phase = (t, a, b) => clamp((t - a) / (b - a));
const mix = (a, b, p) => a + (b - a) * p;
const expo = p => {
  p = clamp(p);
  return p === 0 || p === 1 ? p : p < .5 ? 2 ** (20 * p - 10) / 2 : (2 - 2 ** (-20 * p + 10)) / 2;
};
const out = p => p <= 0 ? 0 : p >= 1 ? 1 : 1 - 2 ** (-9 * p);
const into = p => p <= 0 ? 0 : p >= 1 ? 1 : 2 ** (7 * p - 7);
const BONE = '#f3efdf';

// Absolute poses keep arbitrary preview seeks and shutter samples identical.
// Each word pivots as a flat optical plane; no extrusion or elastic overshoot.
const PARTS = [
  { text: 'DÍA', weight: 400, at: 0, duration: .48, dx: -155, dy: 153, yaw: -.96, roll: -.026, gap: 31 },
  { text: '00', weight: 800, gap: 6, counter: true },
  { text: '/100', weight: 400, gap: 0, denominator: true },
];

function partPose(t, part) {
  const p = out(phase(t, part.at, part.at + part.duration));
  const remaining = 1 - p;
  const yaw = part.yaw * remaining;
  return {
    x: part.dx * remaining,
    y: part.dy * remaining,
    sx: Math.cos(yaw),
    sy: 1 - .075 * remaining,
    skew: .13 * Math.sin(yaw),
    roll: part.roll * remaining,
  };
}
function opticalBlur(t, pose) {
  const a = pose(t - 1 / 240), b = pose(t + 1 / 240);
  const speed = Math.hypot(b.x - a.x, b.y - a.y) * 120;
  return Math.max(0, Math.min(7, (speed - 90) / 1050));
}
function fill(ctx, value, x, y, size, weight, color = BONE) {
  ctx.font = `${weight} ${size}px Poppins`;
  ctx.fillStyle = color;
  ctx.fillText(value, x, y);
}
function caption(ctx, value, x, y, size = 28, weight = 500) {
  ctx.font = `${weight} ${size}px Inter`;
  ctx.fillStyle = BONE;
  ctx.fillText(value, x, y);
}

export function drawIntroTitle(ctx, seconds, W = 1080, H = 1920, {targetNumber = ''} = {}) {
  const t = Number(seconds);
  if (!Number.isFinite(t) || t < 0 || t >= 7.4) return;
  ctx.save();
  ctx.scale(W / 1080, H / 1920);
  // This is a foreground layer. Even its motion blur cannot reach Samuel's
  // hair or face below logical y=300.
  ctx.beginPath(); ctx.rect(0, 0, 1080, 300); ctx.clip();
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'center';
  ctx.shadowColor = 'rgba(0,0,0,.50)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 3;

  if (t < 3.30) {
    const size = 156;
    const widths = PARTS.map(part => {
      ctx.font = `${part.weight} ${size}px Poppins`;
      return part.counter ? ctx.measureText('0').width * 2 : ctx.measureText(part.text).width;
    });
    const naturalWidth = widths.reduce((sum, width, i) => sum + width + PARTS[i].gap, 0);
    const fit = Math.min(1, 980 / naturalWidth);
    const exit = into(phase(t, 2.8, 3.30));
    const exitBlur = opticalBlur(t, time => {
      const q = into(phase(time, 2.8, 3.30));
      return { x: 21 * q, y: -405 * q };
    });
    // Reverse dolly/upward crop hands the same bone-white optical plane to
    // the objective. The settled title baseline remains exactly245.
    ctx.save();
    ctx.translate(540 + 21 * exit, -405 * exit);
    ctx.transform(1 - .12 * exit, 0, -.035 * exit, 1 - .12 * exit, 0, 0);
    ctx.translate(-540, 0);

    const captionP = out(phase(t, .30, .66));
    if (t >= .30) {
      ctx.save(); ctx.translate(0, -47 * (1 - captionP));
      caption(ctx, 'CONSTRUYENDO UN ECOMMERCE', 540, 65);
      ctx.restore();
    }
    let left = 540 - naturalWidth * fit / 2;
    PARTS.forEach((part, i) => {
      const center = left + widths[i] * fit / 2;
      left += (widths[i] + part.gap) * fit;
      if (part.denominator) {
        // /100 is an unchanging target, visible from the first frame. The day
        // alone rolls; the film never suggests that 100 days were completed.
        ctx.save(); ctx.translate(center, 245); ctx.scale(fit, fit);
        ctx.filter = exitBlur > .05 ? `blur(${exitBlur.toFixed(2)}px)` : 'none';
        fill(ctx, '/100', 0, 0, size, 400); ctx.restore();
        return;
      }
      if (part.counter) {
        const digitWidth = widths[i] / 2;
        const stride = 182;
        const progress = expo(phase(t, .15, .88));
        const rollBlur = opticalBlur(t, time => ({ x: 0, y: -stride * expo(phase(time, .15, .88)) }));
        ctx.save(); ctx.translate(center, 245); ctx.scale(fit, fit);
        ctx.filter = exitBlur > .05 ? `blur(${exitBlur.toFixed(2)}px)` : 'none';
        fill(ctx, '0', -digitWidth / 2, 0, size, 800);
        // Transparent odometer aperture: no plastic frame or background panel.
        // Only the last slot changes, from0 to1, with the same fixed baseline.
        ctx.save(); ctx.beginPath();
        ctx.rect(0, -151, digitWidth + 5, 170); ctx.clip();
        const blur = Math.min(8, rollBlur + exitBlur);
        ctx.filter = blur > .05 ? `blur(${blur.toFixed(2)}px)` : 'none';
        fill(ctx, '0', digitWidth / 2, -progress * stride, size, 800);
        fill(ctx, '1', digitWidth / 2, (1 - progress) * stride, size, 800);
        ctx.restore(); ctx.restore();
        return;
      }
      if (t <= part.at) return;
      const pose = partPose(t, part);
      const blur = Math.min(8, opticalBlur(t, time => partPose(time, part)) + exitBlur);
      ctx.save();
      ctx.translate(center + pose.x, 245 + pose.y);
      ctx.rotate(pose.roll);
      ctx.transform(fit * pose.sx, 0, fit * pose.skew, fit * pose.sy, 0, 0);
      ctx.filter = blur > .05 ? `blur(${blur.toFixed(2)}px)` : 'none';
      fill(ctx, part.text, 0, 0, size, part.weight);
      ctx.restore();
    });
    ctx.restore();
  } else {
    // Keep approved Shopify timing and the original objective's position and
    // readout. One real target figure is shown; there is no fake count-up.
    const enter = out(phase(t, 3.30, 3.60));
    const leave = expo(phase(t, 7.1, 7.4));
    const pose = time => {
      const p = out(phase(time, 3.30, 3.60));
      return { x: 68 * (1 - p), y: 76 * (1 - p) };
    };
    const blur = opticalBlur(t, pose);
    ctx.save();
    ctx.translate(0, -315 * leave);
    ctx.save();
    ctx.translate(0, -32 * (1 - enter));
    caption(ctx, 'OBJETIVO DEL RETO', 540, 65);
    ctx.restore();

    ctx.save();
    ctx.translate(540 + 68 * (1 - enter), 231 + 76 * (1 - enter));
    ctx.transform(1 - .18 * (1 - enter), 0, .075 * (1 - enter), 1 - .06 * (1 - enter), 0, 0);
    ctx.filter = blur > .05 ? `blur(${blur.toFixed(2)}px)` : 'none';
    if (targetNumber) fill(ctx, targetNumber, 0, 0, 166, 800);
    ctx.restore();

    const support = out(phase(t, 3.38, 3.60));
    ctx.save(); ctx.translate(0, 31 * (1 - support));
    caption(ctx, 'PEDIDOS AL MES', 540, 291, 40, 600);
    ctx.restore();
    ctx.restore();
  }
  ctx.restore();
}
