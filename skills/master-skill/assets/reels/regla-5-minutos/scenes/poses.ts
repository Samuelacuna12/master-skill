import type { BeatId, SceneId } from "./beats";

export type Pose = {
  x: number;
  y: number;
  escala: number;
  giro: number;
  inclinacion: number;
  vuelta: number;
  z: number;
};

export type MensajePose = Pose & {
  calor: number;
  fragmentos: number;
  orbita: number;
  alpha: number;
};

export type RelojPose = Pose & {
  segundos: number;
  armado: number;
  activo: number;
  cifras: number;
  escalaLectura: number;
  apertura: number;
  alpha: number;
};

export type Clave<T> = {
  [Id in SceneId]: readonly [Id, BeatId<Id>, Partial<T>];
}[SceneId];

export const MENSAJE_INICIAL: MensajePose = {
  x: 517, y: 972, escala: 1.58, giro: -7, inclinacion: -5, vuelta: 0, z: 24,
  calor: 1, fragmentos: 0, orbita: 0, alpha: 1,
};

export const RELOJ_INICIAL: RelojPose = {
  x: 517, y: 995, escala: 1.48, giro: 13, inclinacion: 13, vuelta: 0, z: -40,
  segundos: 299, armado: 1, activo: 0.82, cifras: 0, escalaLectura: 1, apertura: 0, alpha: 0.88,
};

export const rutaMensaje: readonly Clave<MensajePose>[] = [
  ["hook", "perder", { x: 650, y: 1053, escala: .93, giro: -17, inclinacion: -12, vuelta: -13 }],
  ["hook", "una", { x: 717, y: 1088, escala: .75, giro: -13, inclinacion: 6, vuelta: -10 }],
  ["hook", "venta", { x: 639, y: 1097, escala: .83, giro: 5, inclinacion: 7, vuelta: -7, calor: .93 }],
  ["hook", "te", { x: 350, y: 981, escala: .96, giro: -13, inclinacion: 0, vuelta: 11 }],
  ["hook", "escribieron", { x: 349, y: 1040, escala: .98, giro: -11, inclinacion: 7, vuelta: 5 }],
  ["hook", "cinco", { x: 538, y: 980, escala: 1.02, giro: -7, inclinacion: -10, fragmentos: .08, vuelta: -6 }],
  ["hook", "minutos", { x: 512, y: 986, escala: 1.09, giro: 5, fragmentos: .19, vuelta: 8 }],
  ["hook", "contestaste", { x: 516, y: 1008, escala: .98, giro: -2, vuelta: 0, fragmentos: 1, calor: .33 }],
  ["hook", "regla", { x: 514, y: 959, escala: .7, z: -6, fragmentos: .86, orbita: 1, alpha: .82 }],
  ["hook", "sesenta", { x: 521, y: 977, escala: .75, orbita: .87, fragmentos: .58, alpha: .54 }],
  ["hook", "segundos", { x: 565, y: 982, escala: .42, fragmentos: .16, orbita: .42, alpha: .62 }],
  ["reloj", "mira", { x: 630, y: 757, escala: .49, giro: -13, inclinacion: 7, fragmentos: 0, orbita: 0, alpha: .92, calor: .72 }],
  ["reloj", "escriben", { x: 554, y: 866, escala: .56, giro: -2, inclinacion: 5, z: 25, calor: .83, alpha: 1 }],
  ["reloj", "celular", { x: 279, y: 899, escala: .51, giro: -7, inclinacion: 4, vuelta: 6 }],
  ["reloj", "mano", { x: 392, y: 876, escala: .62, giro: -15, vuelta: -16 }],
  ["reloj", "ganas", { x: 519, y: 956, escala: 1.22, giro: -6, inclinacion: -4, vuelta: 0, calor: 1 }],
  ["reloj", "comprar", { x: 658, y: 931, escala: 1.01, giro: -9, vuelta: 11 }],
  ["reloj", "pero", { x: 657, y: 1072, escala: .85, giro: 9, vuelta: -10 }],
  ["reloj", "reloj", { x: 628, y: 1107, escala: .69, giro: 5, inclinacion: 2, vuelta: 0, calor: .91 }],
  ["minutos", "uno", { x: 690, y: 1090, escala: .5, giro: 9, calor: .92 }],
  ["minutos", "producto", { x: 716, y: 682, escala: .55, giro: -9, calor: .95 }],
  ["minutos", "aqui", { x: 300, y: 653, escala: .56, giro: -12 }],
  ["minutos", "mas", { x: 269, y: 656, escala: .56, giro: -8 }],
  ["minutos", "compra", { x: 293, y: 681, escala: .56, giro: 5, calor: 1 }],
  ["minutos", "tres", { x: 786, y: 925, escala: .54, giro: 14, calor: .68 }],
  ["minutos", "otra", { x: 737, y: 891, escala: .49, giro: 9, calor: .59 }],
  ["minutos", "compitiendo", { x: 534, y: 820, escala: .78, giro: -7, calor: .54 }],
  ["minutos", "cinco", { x: 278, y: 1140, escala: .54, giro: -12, calor: .35 }],
  ["minutos", "chat", { x: 567, y: 891, escala: .58, giro: -25, inclinacion: 37, vuelta: -18, calor: .22 }],
  ["minutos", "enfriaron", { x: 513, y: 954, escala: 1.4, giro: -6, inclinacion: 2, vuelta: 0, calor: 0 }],
  ["mediahora", "media", { x: 563, y: 1154, escala: .53, giro: 9 }],
  ["mediahora", "nadie", { x: 738, y: 1124, escala: .55, giro: 5, alpha: .72 }],
  ["mediahora", "veintiuna", { x: 820, y: 1201, escala: .48, giro: -8, alpha: .87 }],
  ["mediahora", "cliente", { x: 791, y: 1080, escala: .57, giro: -6, alpha: 1 }],
  ["mediahora", "avance", { x: 800, y: 1076, escala: .61, giro: -4, alpha: 1 }],
  ["truco", "truco", { x: 502, y: 1040, escala: .72, giro: 8, inclinacion: 6, calor: .35 }],
  ["truco", "minutos", { x: 680, y: 792, escala: .55, giro: 7 }],
  ["truco", "cerrar", { x: 670, y: 743, escala: .59, giro: 5, calor: .4 }],
  ["truco", "contestar", { x: 388, y: 745, escala: .57, giro: -3, inclinacion: 0, calor: .57 }],
  ["truco", "ciudad", { x: 308, y: 699, escala: .56, giro: -6, calor: .74 }],
  ["truco", "con", { x: 724, y: 755, escala: .61, giro: 8, calor: .83 }],
  ["truco", "conversando", { x: 590, y: 795, escala: .86, giro: -4, calor: 1 }],
  ["remate", "ya", { x: 420, y: 950, escala: .55, giro: 8, alpha: .73 }],
  ["remate", "pagaste", { x: 523, y: 934, escala: .31, giro: 8, alpha: .15 }],
  ["remate", "anuncio", { x: 680, y: 922, escala: .56, giro: 5, alpha: 1 }],
  ["remate", "escribiera", { x: 578, y: 893, escala: .82, giro: 2 }],
  ["remate", "compre", { x: 527, y: 970, escala: .66, giro: -5 }],
  ["remate", "contesto", { x: 484, y: 966, escala: .84, giro: -7 }],
  ["remate", "primero", { x: 515, y: 945, escala: 1.42, giro: -4, calor: 1 }],
  ["cierre", "video", { x: 450, y: 860, escala: .88, giro: -6 }],
  ["cierre", "contesta", { x: 345, y: 820, escala: .65, giro: -10 }],
  ["cierre", "mensajes", { x: 560, y: 880, escala: .77, giro: 11 }],
  ["cierre", "tienda", { x: 725, y: 900, escala: .72, giro: 6 }],
  ["cierre", "dile", { ...MENSAJE_INICIAL, x: 486, y: 1024, escala: 1.38, giro: 3, inclinacion: -13, z: 43 }],
];

export const rutaReloj: readonly Clave<RelojPose>[] = [
  ["hook", "perder", { x: 346, y: 858, escala: 1.1, cifras: .84, escalaLectura: 1.39, giro: -19, inclinacion: 14, vuelta: 32 }],
  ["hook", "una", { x: 344, y: 928, escala: 1.38, cifras: 1, escalaLectura: 1.57, giro: -13, inclinacion: 14, vuelta: 30, alpha: 1 }],
  ["hook", "venta", { x: 396, y: 894, escala: 1.01, segundos: 300, cifras: 1, escalaLectura: 1.49, giro: -7, inclinacion: 7, vuelta: 13 }],
  ["hook", "te", { x: 729, y: 875, escala: .88, giro: 10, inclinacion: -8, vuelta: -17, escalaLectura: 1.65 }],
  ["hook", "escribieron", { x: 714, y: 892, escala: .93, giro: 13, inclinacion: -8, vuelta: -18 }],
  ["hook", "cinco", { x: 526, y: 961, escala: 1.12, cifras: .56, escalaLectura: 1.15, giro: 6, vuelta: 6 }],
  ["hook", "contestaste", { x: 520, y: 970, escala: .84, armado: .24, cifras: .16, activo: .44, alpha: .73, vuelta: -10 }],
  ["hook", "regla", { x: 516, y: 947, escala: 1.04, giro: -8, inclinacion: 7, vuelta: 0, armado: 1, cifras: 0, activo: 1, alpha: 1 }],
  ["hook", "minutos-regla", { x: 573, y: 963, escala: 1.12, giro: -15, inclinacion: -14, vuelta: 17 }],
  ["hook", "sesenta", { x: 526, y: 965, escala: 1.05, giro: 7, inclinacion: -6, vuelta: 0, segundos: 60, cifras: 0 }],
  ["hook", "segundos", { x: 575, y: 981, escala: 2.57, giro: 26, inclinacion: -19, vuelta: -7, segundos: 59, cifras: 0, apertura: 1, alpha: .88 }],
  ["reloj", "mira", { x: 419, y: 968, escala: 1.91, giro: -13, inclinacion: -8, vuelta: 15, apertura: .73, alpha: .52 }],
  ["reloj", "escriben", { x: 541, y: 1092, escala: .84, segundos: 0, cifras: 0, apertura: 0, vuelta: 29, alpha: .23 }],
  ["reloj", "celular", { x: 519, y: 834, escala: .63, giro: 17, vuelta: -22, alpha: .4 }],
  ["reloj", "ganas", { x: 559, y: 973, escala: 1.18, giro: -13, vuelta: 51, alpha: .55 }],
  ["reloj", "comprar", { x: 382, y: 964, escala: .97, giro: 2, vuelta: 22, alpha: .59 }],
  ["reloj", "empieza", { x: 391, y: 968, escala: 1.31, giro: -17, vuelta: 18, alpha: .83, cifras: .77 }],
  ["reloj", "reloj", { x: 444, y: 955, escala: 1.12, giro: -9, inclinacion: 6, vuelta: 4, segundos: 17, cifras: 1, escalaLectura: 1.21, alpha: 1 }],
  ["minutos", "uno", { x: 687, y: 887, escala: .94, segundos: 60, cifras: .34, alpha: .49, giro: 17, vuelta: -25 }],
  ["minutos", "producto", { x: 783, y: 1004, escala: .75, cifras: .06, alpha: .33, giro: 14, vuelta: 16 }],
  ["minutos", "aqui", { x: 353, y: 819, escala: .63, alpha: .28, inclinacion: 32, vuelta: 42 }],
  ["minutos", "compra", { x: 221, y: 978, escala: 1.13, cifras: 0, alpha: .38, giro: -12, vuelta: 39 }],
  ["minutos", "tres", { x: 281, y: 874, escala: .91, segundos: 180, cifras: .62, alpha: .64, giro: -18, vuelta: -12 }],
  ["minutos", "otra", { x: 550, y: 840, escala: .67, cifras: 0, alpha: .37, giro: 14, vuelta: -25 }],
  ["minutos", "compitiendo", { x: 540, y: 1067, escala: .97, segundos: 204, alpha: .55, giro: -11, vuelta: 30, inclinacion: 19 }],
  ["minutos", "cinco", { x: 689, y: 918, escala: .95, segundos: 300, cifras: .59, alpha: .72, giro: -6, vuelta: -14 }],
  ["minutos", "chat", { x: 669, y: 846, escala: .81, cifras: .3, alpha: .55, giro: 13, vuelta: 18 }],
  ["minutos", "enfriaron", { x: 524, y: 973, escala: 1.04, cifras: .58, alpha: .8, activo: .28, giro: 9, vuelta: -15 }],
  ["mediahora", "media", { x: 505, y: 982, escala: 1.36, segundos: 1800, cifras: 1, escalaLectura: 1.38, alpha: 1, activo: .73, giro: -3, inclinacion: 5, vuelta: -5 }],
  ["mediahora", "nadie", { x: 664, y: 970, escala: 1.42, cifras: .13, alpha: 1, giro: 14, inclinacion: -12, vuelta: -31 }],
  ["mediahora", "veintiuna", { x: 757, y: 931, escala: .86, cifras: 0, alpha: .29, activo: .2, vuelta: 28 }],
  ["mediahora", "chance", { x: 290, y: 757, escala: .58, alpha: .31, vuelta: -22, giro: -14 }],
  ["mediahora", "avance", { x: 285, y: 756, escala: .61, alpha: .34 }],
  ["truco", "truco", { x: 521, y: 991, escala: 1.45, segundos: 300, cifras: 1, escalaLectura: 1.36, alpha: 1, activo: 1, giro: -20, inclinacion: 8, vuelta: 0 }],
  ["truco", "minutos", { x: 245, y: 797, escala: .65, cifras: .4, alpha: .53, giro: -17, vuelta: 38 }],
  ["truco", "cerrar", { x: 250, y: 820, escala: .65, cifras: .04, alpha: .28 }],
  ["truco", "contestar", { x: 740, y: 1016, escala: .73, cifras: 0, alpha: .25, giro: 16, vuelta: -34 }],
  ["truco", "ciudad", { x: 322, y: 884, escala: .75, alpha: .22, giro: -10, vuelta: 42 }],
  ["truco", "conversando", { x: 690, y: 967, escala: .93, alpha: .63, giro: 9, vuelta: -16 }],
  ["remate", "pagaste", { x: 730, y: 889, escala: .81, alpha: .42, giro: 26, vuelta: 37 }],
  ["remate", "compre", { x: 520, y: 1100, escala: .86, alpha: .35, giro: -10, vuelta: -29 }],
  ["remate", "primero", { x: 510, y: 956, escala: 1.04, alpha: .28, giro: -4, vuelta: 22 }],
  ["cierre", "video", { x: 450, y: 875, escala: .47, alpha: .94, giro: 3, vuelta: 0, inclinacion: 1 }],
  ["cierre", "contesta", { x: 345, y: 837, escala: .3, alpha: .78, giro: -8 }],
  ["cierre", "mensajes", { x: 560, y: 905, escala: .36, alpha: .63, giro: 12 }],
  ["cierre", "tienda", { x: 725, y: 920, escala: .4, alpha: .83, giro: 5 }],
  ["cierre", "dile", { ...RELOJ_INICIAL, x: 586, y: 1038, escala: 1.37, giro: 25, inclinacion: 17, vuelta: 12 }],
];
