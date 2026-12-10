export const PERSONAS = 100;

export const RESULTADOS = {
  before: { digital: 68, bundle: 32 },
  after: { digital: 16, decoy: 0, bundle: 84 },
} as const;

export const RECUENTO = {
  before: { columns: 10, step: 23, baseline: 1645, radius: 8.2 },
  after: { columns: 8, step: 26, baseline: 1665, radius: 9 },
} as const;

export const centroRecuento = (x: number) => Math.max(145, Math.min(864, x));
