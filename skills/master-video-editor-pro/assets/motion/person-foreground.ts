/**
 * Foreground layer for the Samuel edit: original pixels multiplied by a real
 * per-frame alpha matte. Run camera/crop identically on this layer and the base.
 * No model inference, animation clock, React dependency or autonomous rendering.
 */
export type PersonFrameClock = Readonly<{
  rawFrame: number;
  matteFrame: number;
}>;

export type ImageDimensions = Readonly<{ width: number; height: number }>;

export type MatteAlphaInfo = Readonly<{
  min: number;
  max: number;
  hasTransparency: boolean;
  hasForeground: boolean;
  checkedAtFrame: number;
}>;

export type PersonForegroundValidation = Readonly<{
  raw: ImageDimensions;
  matte: ImageDimensions;
  frame: number;
  alpha: MatteAlphaInfo;
}>;

type DimensionValue = number | { baseVal?: { value?: number } };
type IntrinsicDimensions = {
  naturalWidth?: number;
  naturalHeight?: number;
  videoWidth?: number;
  videoHeight?: number;
  displayWidth?: number;
  displayHeight?: number;
  width?: DimensionValue;
  height?: DimensionValue;
};

const dimensionNumber = (value: DimensionValue | undefined): number =>
  typeof value === 'number' ? value : value?.baseVal?.value ?? 0;

function dimensionsOf(source: CanvasImageSource, label: string): ImageDimensions {
  if (!source || typeof source !== 'object') {
    throw new TypeError(`${label} must be a decoded CanvasImageSource.`);
  }
  const input = source as unknown as IntrinsicDimensions;
  let width: number;
  let height: number;
  // Intrinsic dimensions take precedence over an image/video's CSS attributes.
  // A present but zero natural/video dimension means the source is not ready.
  if (typeof input.naturalWidth === 'number') {
    width = input.naturalWidth;
    height = input.naturalHeight ?? 0;
  } else if (typeof input.videoWidth === 'number') {
    width = input.videoWidth;
    height = input.videoHeight ?? 0;
  } else if (typeof input.displayWidth === 'number') {
    width = input.displayWidth;
    height = input.displayHeight ?? 0;
  } else {
    width = dimensionNumber(input.width);
    height = dimensionNumber(input.height);
  }
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    throw new Error(`${label} has no decoded intrinsic dimensions; await decode/readiness first.`);
  }
  return { width, height };
}

function requireSameAspect(a: ImageDimensions, b: ImageDimensions, label: string): void {
  const first = a.width * b.height;
  const second = b.width * a.height;
  if (Math.abs(first - second) > Math.max(first, second) * 1e-6) {
    throw new Error(
      `${label} aspect mismatch: ${a.width}×${a.height} versus ${b.width}×${b.height}. ` +
      'Prepare matching crops/orientation; the compositor will not stretch a misaligned matte.',
    );
  }
}

function requireMatchingFrames(clock: PersonFrameClock): number {
  if (
    !clock ||
    !Number.isSafeInteger(clock.rawFrame) ||
    !Number.isSafeInteger(clock.matteFrame) ||
    clock.rawFrame < 0 ||
    clock.matteFrame < 0
  ) {
    throw new TypeError('rawFrame and matteFrame must be non-negative integer source-frame indices.');
  }
  if (clock.rawFrame !== clock.matteFrame) {
    throw new Error(
      `Stale matte rejected: raw frame ${clock.rawFrame}, matte frame ${clock.matteFrame}. ` +
      'Load both from the same source/output map before compositing.',
    );
  }
  return clock.rawFrame;
}

/**
 * The returned canvas is cached and mutable: draw/use it before compose() is
 * called again. Arbitrary seeking and repeated samples of one frame are valid.
 * Frame labels must come from the actual loaders, never relabelled stale images.
 */
export function createPersonForeground(width: number, height: number) {
  if (!Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width <= 0 || height <= 0) {
    throw new TypeError('Foreground width and height must be positive integer pixel dimensions.');
  }
  if (typeof document === 'undefined') {
    throw new Error('createPersonForeground requires a browser DOM canvas.');
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { alpha: true });
  if (!context) throw new Error('A transparent 2D canvas context is required.');

  // Keep readback separate: repeatedly reading the compositor can force an
  // expensive CPU-backed drawing path. Inspect the first matte once instead.
  const inspectionCanvas = document.createElement('canvas');
  const inspection = inspectionCanvas.getContext('2d', { willReadFrequently: true, alpha: true });
  if (!inspection) throw new Error('A readable 2D context is required to validate matte alpha.');
  let alphaInfo: MatteAlphaInfo | null = null;

  function validate(
    raw: CanvasImageSource,
    matte: CanvasImageSource,
    clock: PersonFrameClock,
  ): PersonForegroundValidation {
    const frame = requireMatchingFrames(clock);
    const rawDimensions = dimensionsOf(raw, 'Raw frame');
    const matteDimensions = dimensionsOf(matte, 'Matte frame');
    requireSameAspect(rawDimensions, matteDimensions, 'Raw/matte');
    requireSameAspect(rawDimensions, { width, height }, 'Source/output');

    if (alphaInfo === null) {
      inspectionCanvas.width = Math.ceil(matteDimensions.width);
      inspectionCanvas.height = Math.ceil(matteDimensions.height);
      inspection.setTransform(1, 0, 0, 1, 0, 0);
      inspection.globalAlpha = 1;
      inspection.globalCompositeOperation = 'source-over';
      inspection.filter = 'none';
      inspection.clearRect(0, 0, inspectionCanvas.width, inspectionCanvas.height);
      inspection.drawImage(matte, 0, 0, inspectionCanvas.width, inspectionCanvas.height);

      let pixels: Uint8ClampedArray;
      try {
        pixels = inspection.getImageData(0, 0, inspectionCanvas.width, inspectionCanvas.height).data;
      } catch {
        throw new Error(
          'Cannot inspect matte alpha. Use a same-origin or CORS-authorized decoded alpha image; ' +
          'do not silently skip validation after a canvas security/readback failure.',
        );
      }
      let min = 255;
      let max = 0;
      // Read A only. An LA PNG's white luminance is not its alpha channel.
      for (let offset = 3; offset < pixels.length; offset += 4) {
        const value = pixels[offset];
        if (value < min) min = value;
        if (value > max) max = value;
      }
      if (min === 255) {
        throw new Error(
          'First matte is entirely opaque. A grayscale/luminance-only image is not a usable alpha matte. ' +
          'Supply the actual A channel (for example the prepared LA PNG); never reinterpret white L as alpha.',
        );
      }
      // Fully transparent is valid if the source shot starts with no person.
      alphaInfo = { min, max, hasTransparency: true, hasForeground: max > 0, checkedAtFrame: frame };
    }

    return { raw: rawDimensions, matte: matteDimensions, frame, alpha: alphaInfo };
  }

  function compose(
    raw: CanvasImageSource,
    matte: CanvasImageSource,
    clock: PersonFrameClock,
  ): HTMLCanvasElement {
    validate(raw, matte, clock);
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.globalAlpha = 1;
    context.filter = 'none';
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';
    context.globalCompositeOperation = 'source-over';
    context.clearRect(0, 0, width, height);
    try {
      context.drawImage(raw, 0, 0, width, height);
      context.globalCompositeOperation = 'destination-in';
      context.drawImage(matte, 0, 0, width, height);
    } catch (error) {
      context.globalCompositeOperation = 'source-over';
      context.clearRect(0, 0, width, height);
      throw error;
    } finally {
      context.globalCompositeOperation = 'source-over';
    }
    return canvas;
  }

  return { compose, validate };
}
