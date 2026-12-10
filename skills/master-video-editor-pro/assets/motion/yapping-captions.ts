type Word = {text: string; start: number; end: number; sourceWordIndex: number};
type Line = {wordIndices: number[]; style?: 'body' | 'bold' | 'emphasis'; indent?: number};
type Cue = {id: string; start: number; end: number; x: number; y: number;
  align: 'left' | 'center' | 'right'; bodySize: number; emphasisSize: number;
  lines: Line[]; words: Word[]};
type CueData = {duration: number; corrections: unknown[]; cues: Cue[]};
type Bounds = {x: number; y: number; width: number; height: number};
type PositionedWord = Word & {x: number; baseline: number; font: string; size: number;
  tracking: number; width: number; ascent: number; descent: number; entryDuration: number};
type Layout = {cue: Cue; words: PositionedWord[]; bounds: Bounds; warnings: string[]};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOut = (p: number) => 1 - Math.pow(1 - clamp01(p), 3);
const FAMILY = '"Helvetica Neue", Helvetica, Arial, sans-serif';

function setFont(ctx: CanvasRenderingContext2D, font: string, tracking: number) {
  ctx.font = font;
  ctx.fontKerning = 'normal';
  if ('letterSpacing' in ctx) (ctx as any).letterSpacing = `${tracking}px`;
}

function width(ctx: CanvasRenderingContext2D, text: string, tracking: number) {
  if ('letterSpacing' in ctx) return ctx.measureText(text).width;
  const glyphs = Array.from(text);
  return glyphs.reduce((sum, glyph) => sum + ctx.measureText(glyph).width, 0)
    + Math.max(0, glyphs.length - 1) * tracking;
}

function paint(ctx: CanvasRenderingContext2D, text: string, x: number, y: number,
  tracking: number) {
  if ('letterSpacing' in ctx) { ctx.fillText(text, x, y); return; }
  for (const glyph of Array.from(text)) {
    ctx.fillText(glyph, x, y);
    x += ctx.measureText(glyph).width + tracking;
  }
}

/** Foreground reference captions. All times are source/output seconds, no wall clock. */
export function createCaptions({W, H, cuesUrl = 'assets/caption-cues.json'}: {
  W: number; H: number; cuesUrl?: string | URL;
}) {
  if (!(W > 0 && H > 0)) throw new Error('Caption dimensions must be positive');
  const sx = W / 1080, sy = H / 1920;
  const safe = {left: 80 * sx, right: 1000 * sx, top: 1280 * sy, bottom: 1630 * sy};
  let data: CueData | null = null;
  let layouts: Layout[] = [];

  const ready = (async () => {
    const response = await fetch(cuesUrl);
    if (!response.ok) throw new Error(`caption-cues.json: HTTP ${response.status}`);
    data = await response.json() as CueData;
    if (!Array.isArray(data.cues) || !(data.duration > 0)) throw new Error('Invalid caption cue data');
    await Promise.all([document.fonts.load(`300 80px "Helvetica Neue"`),
      document.fonts.load(`400 80px "Helvetica Neue"`),
      document.fonts.load(`700 130px "Helvetica Neue"`)]);
    await document.fonts.ready;
    const measure = document.createElement('canvas').getContext('2d');
    if (!measure) throw new Error('Caption measuring Canvas unavailable');
    measure.textBaseline = 'alphabetic';

    layouts = data.cues.map(cue => {
      const positioned: PositionedWord[] = [];
      let top = cue.y * sy;
      const warnings: string[] = [];
      for (const line of cue.lines) {
        let size = (line.style === 'emphasis' ? cue.emphasisSize : cue.bodySize) * sx;
        const weight = line.style === 'emphasis' || line.style === 'bold' ? 700 : 300;
        const lineWords = line.wordIndices.map(index => {
          const word = cue.words[index];
          if (!word) throw new Error(`${cue.id}: invalid word index ${index}`);
          return word;
        });
        let tracking = size * -0.042;
        let font = `${weight} ${size}px ${FAMILY}`;
        setFont(measure, font, tracking);
        let gap = Math.max(size * 0.21, width(measure, ' ', tracking));
        let widths = lineWords.map(word => width(measure, word.text, tracking));
        let total = widths.reduce((a, b) => a + b, 0) + Math.max(0, widths.length - 1) * gap;
        const available = 844 * sx - Math.abs(line.indent || 0) * sx;
        if (total > available) {
          const minimum = (line.style === 'emphasis' ? 110 : 70) * sx;
          size = Math.max(minimum, size * available / total);
          tracking = size * -0.042;
          font = `${weight} ${size}px ${FAMILY}`;
          setFont(measure, font, tracking);
          gap = Math.max(size * 0.21, width(measure, ' ', tracking));
          widths = lineWords.map(word => width(measure, word.text, tracking));
          total = widths.reduce((a, b) => a + b, 0) + Math.max(0, widths.length - 1) * gap;
          if (total > available + 1) warnings.push(`line wider than allotted width: ${total.toFixed(1)}`);
        }
        const metrics = lineWords.map(word => measure.measureText(word.text));
        const ascent = Math.max(...metrics.map(m => m.actualBoundingBoxAscent || size * 0.78));
        const descent = Math.max(...metrics.map(m => m.actualBoundingBoxDescent || size * 0.18));
        let x = cue.x * sx + (line.indent || 0) * sx;
        if (cue.align === 'center') x -= total / 2;
        if (cue.align === 'right') x -= total;
        const baseline = top + ascent;
        for (let index = 0; index < lineWords.length; index++) {
          const word = lineWords[index];
          // Short words may be spoken quickly; leave time to settle before block replacement.
          const readingRoom = Math.max(0, cue.end - word.start);
          const entryDuration = Math.min(line.style === 'emphasis' ? 0.21 : 0.23,
            Math.max(0.17, readingRoom - 0.15));
          positioned.push({...word, x, baseline, font, size, tracking, width: widths[index],
            ascent: metrics[index].actualBoundingBoxAscent || ascent,
            descent: metrics[index].actualBoundingBoxDescent || descent, entryDuration});
          x += widths[index] + gap;
        }
        top += Math.max(size * 0.93, ascent + descent + 5 * sy);
      }
      const x0 = Math.min(...positioned.map(word => word.x)) - 12 * sx;
      const x1 = Math.max(...positioned.map(word => word.x + word.width));
      const y0 = Math.min(...positioned.map(word => word.baseline - word.ascent));
      const y1 = Math.max(...positioned.map(word => word.baseline + word.descent)) + 12 * sy;
      const bounds = {x: x0, y: y0, width: x1 - x0, height: y1 - y0};
      if (x0 < safe.left - 1 || x1 > safe.right + 1 || y0 < safe.top - 1 || y1 > safe.bottom + 1)
        warnings.push('caption animation bounds exceed the declared safe region');
      return {cue, words: positioned, bounds, warnings};
    });
  })();

  function active(time: number) {
    if (!Number.isFinite(time)) return null;
    return layouts.find(layout => time >= layout.cue.start && time < layout.cue.end) || null;
  }

  function getState(time: number) {
    const layout = active(time);
    if (!layout) return {ready: !!data && layouts.length > 0, time, cueId: null,
      bounds: null, words: [], warnings: [], corrections: data?.corrections || []};
    return {ready: true, time, cueId: layout.cue.id, start: layout.cue.start,
      end: layout.cue.end, bounds: {...layout.bounds}, warnings: [...layout.warnings],
      words: layout.words.map(word => ({text: word.text, sourceWordIndex: word.sourceWordIndex,
        start: word.start, end: word.end, opacity: easeOut((time - word.start) / word.entryDuration),
        x: word.x, baseline: word.baseline, size: word.size,
        entryDuration: word.entryDuration})), corrections: data?.corrections || []};
  }

  function draw(ctx: CanvasRenderingContext2D, time: number) {
    const layout = active(time);
    if (!layout) return;
    ctx.save();
    ctx.filter = 'none';
    ctx.globalCompositeOperation = 'source-over';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.34)';
    ctx.shadowBlur = 10 * sx;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 2 * sy;
    for (const word of layout.words) {
      const eased = easeOut((time - word.start) / word.entryDuration);
      if (eased <= 0) continue;
      ctx.globalAlpha = eased;
      setFont(ctx, word.font, word.tracking);
      paint(ctx, word.text, word.x - 12 * sx * (1 - eased),
        word.baseline + 12 * sy * (1 - eased), word.tracking);
    }
    ctx.restore();
  }

  return {ready, draw, getState};
}
