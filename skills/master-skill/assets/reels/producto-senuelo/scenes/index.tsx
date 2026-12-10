import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { SceneMap } from "../../../src/engine/Stage";
import { ease, prog, useReel } from "../../../src/engine";
import { Hook } from "./Hook";
import { Juego } from "./Juego";
import { Tercera } from "./Tercera";
import { Truco } from "./Truco";
import { Tienda } from "./Tienda";
import { Remate } from "./Remate";
import { Cierre } from "./Cierre";
import { Subtitulos } from "./Subtitulos";
import { MundoVisual } from "./MundoVisual";

function SubtitulosBucle() {
  const f = useCurrentFrame();
  const { tl } = useReel();
  const captionEnd = tl.cueEnd("Entonces");
  const closing = Math.max(tl.frames - 1 - Math.round(tl.fps * 0.22), captionEnd);
  const opacity = f === tl.frames - 1 ? 0 : 1 - prog(f, closing, tl.frames - 1 - closing, ease.inOut);
  return <AbsoluteFill style={{ zIndex: 4, opacity, pointerEvents: "none" }}><Subtitulos /></AbsoluteFill>;
}

export const scenes: SceneMap = {
  hook: Hook,
  juego: Juego,
  tercera: Tercera,
  truco: Truco,
  tienda: Tienda,
  remate: Remate,
  cierre: Cierre,
  __overlay: MundoVisual,
  __caption: SubtitulosBucle,
};
