import type { ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { ease, prog, useReel, useScene } from "../../../src/engine";
import type { BeatId, SceneId } from "./beats";
import { cuadroDe } from "./marcas";
import { mundo } from "./mundo";

const CENTRO_OPTICO = "540px 962px";
const PERSPECTIVA = 1600;

export function useMundo() {
  const { tl } = useReel();
  return mundo(useCurrentFrame(), tl);
}

export function useToma<Id extends SceneId>(id: Id) {
  const escena = useScene();
  const { tl } = useReel();
  const marca = (beat: BeatId<Id>) => cuadroDe(tl, id, beat);
  return {
    ...escena,
    marca,
    llega: (beat: BeatId<Id>, dur = 24, curva = ease.back) => prog(escena.f, marca(beat) - dur, dur, curva),
  };
}

export function Capa({ children, zIndex = 2, desenfoque = 1 }: {
  children: ReactNode; zIndex?: number; desenfoque?: number;
}) {
  const { camara } = useMundo();
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex }}>
      <div style={{
        position: "absolute", inset: 0, perspective: PERSPECTIVA, perspectiveOrigin: CENTRO_OPTICO,
        filter: camara.blur === 0 ? undefined : `blur(${camara.blur * desenfoque}px)`,
      }}>
        <div style={{
          position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: CENTRO_OPTICO,
          transform: `translate(${camara.x}px,${camara.y}px) rotate(${camara.alabeo}deg) scale(${camara.escala})`,
        }}>
          {children}
        </div>
      </div>
    </div>
  );
}

type PiezaProps = {
  x: number; y: number; z?: number; escala?: number; giro?: number; inclinacion?: number;
  vuelta?: number; alpha?: number; blur?: number; children: ReactNode;
};

export function Pieza({
  x, y, z = 0, escala = 1, giro = 0, inclinacion = 0, vuelta = 0, alpha = 1, blur = 0, children,
}: PiezaProps) {
  return (
    <div style={{
      position: "absolute", left: x, top: y, opacity: alpha, filter: blur ? `blur(${blur}px)` : undefined,
      transform: `translate3d(-50%, -50%, ${z}px) rotateX(${inclinacion}deg) rotateY(${vuelta}deg) rotateZ(${giro}deg) scale(${escala})`,
    }}>
      {children}
    </div>
  );
}
