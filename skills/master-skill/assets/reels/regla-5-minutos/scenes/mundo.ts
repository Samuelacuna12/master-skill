import { ease, prog } from "../../../src/engine";
import type { Timeline } from "../../../src/engine/timeline";
import type { Plano } from "./beats";
import { cuadroDe, marcas, type Marca } from "./marcas";
import { MATERIAL_INICIAL, rutaEstudio, type MaterialEstudio } from "./estudio";
import {
  MENSAJE_INICIAL, RELOJ_INICIAL, rutaMensaje, rutaReloj,
  type Clave, type MensajePose, type RelojPose,
} from "./poses";

type Camara = { x: number; y: number; escala: number; alabeo: number; foco: number };
type PlanoNumerico = Record<string, number>;
type Punto<T> = { frame: number; valor: T };

const CAMARA_INICIAL: Camara = { x: 0, y: 0, escala: 1.085, alabeo: 0, foco: .66 };

const lentes: Record<Plano, Camara> = {
  full: { x: 0, y: 1, escala: .96, alabeo: 0, foco: .49 },
  split: { x: -9, y: 6, escala: .94, alabeo: -.3, foco: .43 },
  primer: { x: 6, y: 1, escala: 1.044, alabeo: .55, foco: .67 },
  macro: { x: -11, y: -10, escala: 1.145, alabeo: -.78, foco: .79 },
};

export const unidad = (value: number) => Math.max(0, Math.min(1, value));
export const mezcla = (a: number, b: number, p: number) => a + (b - a) * p;

function interpolar<T extends PlanoNumerico>(a: T, b: T, p: number): T {
  const output = { ...a };
  for (const nombre in a) {
    output[nombre] = mezcla(a[nombre], b[nombre], p) as T[typeof nombre];
  }
  return output;
}

function trayectoria<T extends PlanoNumerico>(inicial: T, ruta: readonly Clave<T>[], tl: Timeline, empalme: number): readonly Punto<T>[] {
  let pose = inicial;
  return [
    { frame: 0, valor: inicial },
    ...ruta.map(([escena, id, cambio]) => {
      pose = { ...pose, ...cambio };
      return { frame: cuadroDe(tl, escena, id), valor: pose };
    }),
    { frame: empalme, valor: inicial },
  ];
}

/** Orbita primero en sentido contrario, golpea en el cue y recupera el encuadre. */
function muestrear<T extends PlanoNumerico>(
  f: number, puntos: readonly Punto<T>[], alcance: number, maximo: number, lectura?: keyof T,
): T {
  const siguiente = puntos.findIndex(({ frame }) => frame > f);
  if (siguiente < 0) return puntos[puntos.length - 1].valor;
  const actual = puntos[Math.max(0, siguiente - 1)];
  const antes = puntos[Math.max(0, siguiente - 2)];
  const destino = puntos[siguiente];
  const distancia = destino.frame - actual.frame;
  const recorrido = Math.max(3, Math.min(maximo, distancia * alcance));
  const arranque = destino.frame - recorrido;
  const anticipacion = Math.min(10, distancia - recorrido);
  const retroceso = .045 * (
    prog(f, arranque - anticipacion, anticipacion, ease.out) - prog(f, arranque, recorrido * .27, ease.inOut)
  );
  const rebote = siguiente > 1 ? .035 * (
    prog(f, actual.frame, 4, ease.out) - prog(f, actual.frame + 4, 11, ease.inOut)
  ) : 0;
  const asentado = interpolar(antes.valor, actual.valor, 1 + rebote);
  const avance = prog(f, arranque, recorrido, ease.inOut);
  const pose = interpolar(asentado, destino.valor, avance - retroceso);
  if (lectura !== undefined) {
    pose[lectura] = mezcla(actual.valor[lectura], destino.valor[lectura], avance) as T[typeof lectura];
  }
  return pose;
}

function corregirEncuadre(marca: Marca): Partial<Camara> {
  if (marca.escena === "hook") {
    switch (marca.id) {
      case "perder": return { x: -5, y: -8, escala: .98, alabeo: 2 };
      case "una": return { x: 35, y: 7, escala: 1.12, alabeo: -1.55, foco: .85 };
      case "venta": return { x: -8, y: 4, escala: .99, alabeo: 1.2 };
      case "te":
      case "escribieron": return { x: -3, y: -3, escala: .99, alabeo: -.6 };
      case "minutos": return { x: -7, y: -12, escala: 1.16, alabeo: 1, foco: .76 };
      case "segundos": return { x: -10, y: -13, escala: 1.2, alabeo: -1.8, foco: .63 };
    }
  }
  if (marca.escena === "reloj" && marca.id === "ganas") return { x: 5, y: 5, escala: 1.17, alabeo: -1.12 };
  if (marca.escena === "minutos") {
    switch (marca.id) {
      case "mirando": return { x: -21, y: -18, escala: 1.07, alabeo: -1.45 };
      case "producto": return { x: 22, y: -18, escala: 1.06, alabeo: -.56 };
      case "aqui": return { x: -13, y: 11, escala: .93, alabeo: 1.4 };
      case "compra": return { x: -18, y: 9, escala: 1.08, alabeo: -1.04, foco: .91 };
      case "cinco": return { x: -2, y: -7, escala: 1.06, alabeo: 2.4, foco: .7 };
    }
  }
  return {};
}

function tomarCamara(tl: Timeline, empalme: number): readonly Punto<Camara>[] {
  const tomas = marcas(tl).map((marca, i, lista) => {
    if (i === 0) return { frame: marca.frame, valor: CAMARA_INICIAL };
    if (i === lista.length - 1) return {
      frame: marca.frame,
      valor: { x: 27, y: 25, escala: 1.137, alabeo: 2.35, foco: .83 },
    };
    const lente = lentes[marca.plano];
    const lado = i % 2 === 0 ? -1 : 1;
    return {
      frame: marca.frame,
      valor: {
        ...lente, x: lente.x + lado * 18, y: lente.y + 7 * Math.sin(i),
        alabeo: lente.alabeo + lado * .42, ...corregirEncuadre(marca),
      },
    };
  });
  return [...tomas, { frame: empalme, valor: CAMARA_INICIAL }];
}

type Trayectorias = {
  camara: readonly Punto<Camara>[];
  mensaje: readonly Punto<MensajePose>[];
  reloj: readonly Punto<RelojPose>[];
  estudio: readonly Punto<MaterialEstudio>[];
  notificacion: number;
  empalme: number;
  inicio: number;
  impacto: number;
  truco: number;
};

const trayectoriasPorLinea = new WeakMap<Timeline, Trayectorias>();

function resolver(tl: Timeline): Trayectorias {
  const cache = trayectoriasPorLinea.get(tl);
  if (cache) return cache;
  const empalme = tl.frames - 2;
  const datos: Trayectorias = {
    camara: tomarCamara(tl, empalme),
    mensaje: trayectoria(MENSAJE_INICIAL, rutaMensaje, tl, empalme),
    reloj: trayectoria(RELOJ_INICIAL, rutaReloj, tl, empalme),
    estudio: trayectoria(MATERIAL_INICIAL, rutaEstudio, tl, empalme),
    notificacion: cuadroDe(tl, "cierre", "dile"),
    empalme,
    inicio: cuadroDe(tl, "hook", "acabas"),
    impacto: cuadroDe(tl, "hook", "contestaste"),
    truco: cuadroDe(tl, "truco", "truco"),
  };
  trayectoriasPorLinea.set(tl, datos);
  return datos;
}

const golpe = (f: number, ancla: number, ataque: number, reposo: number) =>
  prog(f, ancla - ataque, ataque, ease.in) - prog(f, ancla, reposo, ease.out);

function vueloFinal(f: number, datos: Trayectorias) {
  const p = prog(f, datos.notificacion, datos.empalme - datos.notificacion, ease.inOut);
  return 4 * p * (1 - p);
}

function camaraEn(f: number, datos: Trayectorias): Camara {
  const camara = muestrear(f, datos.camara, .8, 48);
  const ultimo = datos.camara[datos.camara.length - 1].frame;
  const reposo = 1 - prog(f, ultimo - 5, 5, ease.inOut);
  const indice = datos.camara.findIndex((marca) => marca.frame > f);
  const anterior = datos.camara[Math.max(0, indice - 1)].frame;
  const siguiente = indice < 0 ? ultimo + 1 : datos.camara[indice].frame;
  const deriva = Math.sin(prog(f, anterior, siguiente - anterior, ease.inOut) * Math.PI) * reposo;
  const choque = golpe(f, datos.impacto, 9, 25);
  const freno = golpe(f, datos.truco, 6, 20);
  const arco = vueloFinal(f, datos);
  return {
    x: camara.x + deriva * 12 + choque * 27 - freno * 33 + arco * 62,
    y: camara.y - deriva * 13 - choque * 20 + freno * 18 - arco * 86,
    escala: camara.escala + deriva * .024 + choque * .07 + freno * .11 + arco * .092,
    alabeo: camara.alabeo + choque * 1.2 - freno * 2.2 + arco * 5.8,
    foco: camara.foco,
  };
}

export function mundo(f: number, tl: Timeline) {
  const datos = resolver(tl);
  const camara = camaraEn(f, datos);
  const anterior = camaraEn(Math.max(datos.inicio, f - 1), datos);
  const mensaje = muestrear(f, datos.mensaje, .84, 64);
  const reloj = muestrear(f, datos.reloj, .83, 72, "segundos");
  const material = muestrear(f, datos.estudio, .92, 88);
  const arco = vueloFinal(f, datos);
  const vueltaCompleta = f >= datos.empalme ? 0 : f / datos.empalme;
  const deriva = Math.sin(vueltaCompleta * Math.PI * 12);
  const desdeInicio = Math.max(0, f - datos.inicio);
  const alerta = 1 - prog(f, datos.inicio, 53, ease.inOut);
  const vibracion = Math.sin(desdeInicio * .59) * alerta;
  const perdida = golpe(f, datos.impacto, 10, 65);
  const frenazo = golpe(f, datos.truco, 9, 43);

  return {
    camara: {
      ...camara,
      blur: (1 - prog(f, datos.empalme - 5, 5, ease.in)) * Math.min(3.8,
        Math.hypot(camara.x - anterior.x, camara.y - anterior.y) * .42 +
        Math.abs(camara.escala - anterior.escala) * 80),
    },
    mensaje: {
      ...mensaje,
      giro: mensaje.giro + vibracion * 3.8 - arco * 12,
      x: mensaje.x + vibracion * 19 - arco * 85,
      y: mensaje.y - vibracion * 6 + arco * 65,
      escala: mensaje.escala + arco * .086,
      vuelta: mensaje.vuelta - arco * 18,
      calor: unidad(mensaje.calor),
      fragmentos: unidad(mensaje.fragmentos),
      orbita: unidad(mensaje.orbita),
      alpha: unidad(mensaje.alpha),
    },
    reloj: {
      ...reloj, giro: reloj.giro + 22 * arco, x: reloj.x + 51 * arco, escala: reloj.escala + .23 * arco,
      segundos: Math.max(0, reloj.segundos), alpha: unidad(reloj.alpha),
    },
    estudio: {
      papel: unidad(material.papel + .24 * arco),
      cobre: unidad(material.cobre + .13 * arco),
      bisel: unidad(material.bisel + .18 * arco),
      giro: material.giro + 4.7 * deriva + 12 * arco,
      x: camara.x * 1.7 + deriva * 73 + .19 * (reloj.x - RELOJ_INICIAL.x),
      y: camara.y * 1.22 + deriva * 77 + .22 * (mensaje.y - MENSAJE_INICIAL.y),
    },
    luz: unidad((.36 + camara.foco * .33 + mensaje.calor * .32 + frenazo * .43) * (1 - perdida * .21)),
    perdida,
  };
}
