import type { SceneMap } from "../../../src/engine/Stage";
import { Hook } from "./Hook";
import { Reloj } from "./Reloj";
import { Minutos } from "./Minutos";
import { Mediahora } from "./Mediahora";
import { Truco } from "./Truco";
import { Remate } from "./Remate";
import { Cierre } from "./Cierre";
import { Hilo, SubtitulosEnBucle } from "./Hilo";

export const scenes: SceneMap = {
  hook: Hook,
  reloj: Reloj,
  minutos: Minutos,
  mediahora: Mediahora,
  truco: Truco,
  remate: Remate,
  cierre: Cierre,
  __overlay: Hilo,
  __caption: SubtitulosEnBucle,
};
