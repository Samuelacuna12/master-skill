import type { Clave } from "./poses";

export type MaterialEstudio = {
  papel: number;
  cobre: number;
  giro: number;
  bisel: number;
};

export const MATERIAL_INICIAL: MaterialEstudio = { papel: 0, cobre: .73, giro: -9, bisel: .91 };

export const rutaEstudio: readonly Clave<MaterialEstudio>[] = [
  ["hook", "perder", { cobre: .43, giro: 20, bisel: .96 }],
  ["hook", "una", { cobre: .79, giro: 17, bisel: .93 }],
  ["hook", "te", { cobre: .69, giro: -22, bisel: .72 }],
  ["hook", "minutos", { cobre: .52, giro: -12, bisel: .84 }],
  ["hook", "contestaste", { cobre: .18, giro: 23, bisel: .79 }],
  ["hook", "regla", { cobre: .25, giro: 4, bisel: .98 }],
  ["hook", "explico", { cobre: .54, giro: -11, bisel: .88 }],
  ["hook", "sesenta", { cobre: .92, giro: -22 }],
  ["hook", "segundos", { cobre: .86, giro: 12, bisel: 1 }],
  ["reloj", "mira", { papel: .57, cobre: .42, giro: -11, bisel: .43 }],
  ["reloj", "escriben", { papel: .97, cobre: .18, giro: -7, bisel: .19 }],
  ["reloj", "celular", { papel: .77, cobre: .57, giro: 15, bisel: .26 }],
  ["reloj", "mano", { papel: .89, cobre: .48, giro: 22, bisel: .35 }],
  ["reloj", "ganas", { papel: .31, cobre: .99, giro: -14, bisel: .53 }],
  ["reloj", "comprar", { papel: 0, cobre: .86, giro: -22, bisel: .79 }],
  ["reloj", "empieza", { cobre: .53, giro: 6, bisel: 1 }],
  ["reloj", "reloj", { cobre: .7, giro: 19, bisel: .86 }],
  ["minutos", "uno", { cobre: .86, papel: .21, giro: -10, bisel: .59 }],
  ["minutos", "mirando", { cobre: .27, papel: .87, giro: 13, bisel: .42 }],
  ["minutos", "aqui", { cobre: .32, papel: .96, giro: 6, bisel: .32 }],
  ["minutos", "compra", { cobre: .66, papel: 1, giro: -16, bisel: .39 }],
  ["minutos", "tres", { cobre: .87, papel: .18, giro: -24, bisel: .67 }],
  ["minutos", "contestas", { cobre: .34, papel: .57, giro: 13, bisel: .36 }],
  ["minutos", "otra", { cobre: .37, papel: .94, giro: 18, bisel: .29 }],
  ["minutos", "compitiendo", { cobre: .68, papel: .83, giro: -16, bisel: .47 }],
  ["minutos", "cinco", { cobre: .8, papel: .21, giro: -23, bisel: .7 }],
  ["minutos", "chat", { cobre: .32, papel: .38, giro: 15, bisel: .53 }],
  ["minutos", "enfriaron", { cobre: .14, papel: .69, giro: -.5, bisel: .78 }],
  ["mediahora", "media", { cobre: .43, papel: .2, giro: -16, bisel: .99 }],
  ["mediahora", "nadie", { cobre: .26, papel: 0, giro: 8, bisel: .92 }],
  ["mediahora", "veintiuna", { cobre: .72, papel: .24, giro: -9, bisel: .58 }],
  ["mediahora", "menos", { cobre: .76, papel: .37, giro: 16, bisel: .6 }],
  ["mediahora", "avance", { cobre: .53, papel: .23, giro: -14, bisel: .67 }],
  ["truco", "truco", { cobre: .64, papel: .1, giro: -21, bisel: .96 }],
  ["truco", "no", { cobre: .97, papel: .1, giro: 13, bisel: .49 }],
  ["truco", "cerrar", { cobre: .54, papel: .43, giro: -12, bisel: .47 }],
  ["truco", "contestar", { cobre: .34, papel: .81, giro: -15, bisel: .34 }],
  ["truco", "pregunta", { cobre: .49, papel: .91, giro: 17, bisel: .3 }],
  ["truco", "envio", { cobre: .65, papel: .87, giro: -11, bisel: .32 }],
  ["truco", "conversando", { cobre: .5, papel: .99, giro: -20, bisel: .28 }],
  ["remate", "pagaste", { cobre: .65, papel: .95, giro: 15, bisel: .37 }],
  ["remate", "escribiera", { cobre: .91, papel: .33, giro: 16, bisel: .51 }],
  ["remate", "compre", { cobre: .72, papel: .31, giro: -19, bisel: .58 }],
  ["remate", "primero", { cobre: .48, papel: .11, giro: 5, bisel: .52 }],
  ["cierre", "video", { cobre: .26, papel: .94, giro: -13, bisel: .22 }],
  ["cierre", "mensajes", { cobre: .7, papel: .95, giro: 17, bisel: .44 }],
  ["cierre", "tienda", { cobre: .74, papel: .86, giro: -19, bisel: .43 }],
  ["cierre", "dile", { cobre: .87, papel: .37, giro: 14, bisel: .66 }],
];
