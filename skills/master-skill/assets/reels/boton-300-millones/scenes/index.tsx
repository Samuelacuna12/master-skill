import type { SceneMap } from "../../../src/engine/Stage";
import { Hook } from "./Hook";
import { Pantalla } from "./Pantalla";
import { Tipos } from "./Tipos";
import { Tercero } from "./Tercero";
import { Truco } from "./Truco";
import { Remate } from "./Remate";
import { Cierre } from "./Cierre";
import { MundoVisual, SubtitulosEnBucle } from "./MundoVisual";

export const scenes: SceneMap = {
  hook: Hook,
  pantalla: Pantalla,
  tipos: Tipos,
  tercero: Tercero,
  truco: Truco,
  remate: Remate,
  cierre: Cierre,
  __overlay: MundoVisual,
  __caption: SubtitulosEnBucle,
};
