import type { FC } from "react";
import { ease, prog } from "../../../src/engine/moves";
import { LEAD } from "../../../src/engine/Stage";
import { Capa, Pieza, useToma } from "./Escenario";
import { mezcla, unidad } from "./mundo";
import { Anuncio, Mano, Moneda } from "./objetos/Accesorios";
import { Agarre } from "./objetos/Agarre";
import { Destello, Divisor, Huella } from "./objetos/Guias";
import { Telefono } from "./objetos/Telefono";

const CONTACTO_PAGO = [523, 934] as const;
const CONTACTO_DOS = [527, 970] as const;

export const Remate: FC & { keep?: boolean } = () => {
  const { f, scene, marca, llega } = useToma("remate");
  const entrada = prog(f, scene.from - LEAD, marca("ya") - scene.from + LEAD, ease.out);
  const pago = llega("pagaste", 21, ease.inOut);
  const cruzaMoneda = llega("anuncio", 30, ease.in);
  const absorcion = prog(f, marca("pagaste") - 3, 35, ease.out);
  const giraAnuncio = llega("escribiera", 34, ease.inOut);
  const anticipa = llega("no", 30, ease.inOut);
  const alcanza = llega("compre", 36);
  const pinza = llega("contesto", 16, ease.out);
  const gana = llega("primero", 28);
  const suelta = prog(f, marca("primero") + 4, scene.to - LEAD - marca("primero") - 4, ease.in);

  const izquierda = -146 + 357 * alcanza - 95 * gana - 99 * suelta;
  const alturaAgarre = 1345 - 305 * alcanza - 15 * gana + 44 * suelta;
  const derecha = 1260 - 441 * alcanza + 267 * gana;
  const choque = unidad(pinza) * (1 - unidad(gana));
  const retencion = 1 - suelta;
  const tamanoAgarre = 1.35 + .19 * gana;
  const poseAgarre = {
    x: izquierda, y: alturaAgarre, z: 44 + 52 * gana,
    escala: tamanoAgarre, giro: 21 - 26 * alcanza - 13 * gana,
    alpha: anticipa * retencion,
  };

  return (
    <>
      <Capa>
        <Pieza x={638 - 125 * pago - 448 * giraAnuncio - 345 * anticipa} y={1265 - 107 * pago + 99 * giraAnuncio}
          z={-148 + 84 * pago - 82 * giraAnuncio} escala={2.32 + .32 * pago}
          giro={13 - 23 * pago - 21 * giraAnuncio} inclinacion={7 - 15 * giraAnuncio}
          vuelta={-10 + 31 * giraAnuncio} alpha={entrada * (1 - suelta)}>
          <Telefono modo="chat" papel={.77 + .21 * pago} contraluz={.56 + .38 * absorcion} pulso={absorcion} />
        </Pieza>
        <Pieza x={602 - 67 * pago - 42 * cruzaMoneda - 386 * giraAnuncio - 245 * anticipa} y={1029 + 37 * pago + 47 * giraAnuncio}
          z={54 - 157 * giraAnuncio} escala={1.84 + .29 * pago - .33 * giraAnuncio}
          giro={8 - 16 * pago - 23 * giraAnuncio} inclinacion={-7 + 13 * giraAnuncio}
          vuelta={-16 + 16 * pago - 43 * giraAnuncio} alpha={entrada * (1 - suelta)} blur={giraAnuncio * 6}>
          <Anuncio pulso={unidad(.58 * pago + absorcion * .42)} titulo={1 - unidad(6 * giraAnuncio)} />
        </Pieza>
        <Pieza x={mezcla(-72 + 266 * entrada, CONTACTO_PAGO[0], pago) + 116 * cruzaMoneda}
          y={mezcla(1294 - 203 * entrada, CONTACTO_PAGO[1], pago) - 26 * cruzaMoneda}
          z={357 - 248 * pago - 95 * cruzaMoneda}
          escala={2.04 - .82 * pago - 1.09 * cruzaMoneda} giro={-23 + 34 * pago}
          alpha={entrada * (1 - cruzaMoneda)} blur={3.6 * Math.sin(Math.PI * pago)}>
          <Moneda giro={.08 + .88 * pago + .13 * cruzaMoneda} />
        </Pieza>
        <Pieza x={CONTACTO_PAGO[0] + 110 * cruzaMoneda} y={CONTACTO_PAGO[1] + 24}
          z={142 - 105 * absorcion} escala={.81 + .83 * absorcion} alpha={absorcion * entrada * (1 - cruzaMoneda)}>
          <Destello fuerza={absorcion} />
        </Pieza>
        <Pieza x={537 + 48 * gana} y={1084 + 74 * gana} z={-125}
          escala={1.12 + .34 * anticipa} giro={-4 + 12 * gana}
          alpha={anticipa * (1 - gana) * .83}>
          <Divisor />
        </Pieza>
        <Pieza x={1288 - 327 * anticipa - 142 * alcanza + 373 * gana} y={1298 + 111 * gana} z={-173 - 97 * gana}
          escala={2.17 + .44 * alcanza} giro={31 - 11 * alcanza + 18 * gana}
          vuelta={-31 + 12 * alcanza + 28 * gana} alpha={anticipa * (1 - suelta)}>
          <Telefono modo="chat" papel={.44 + .36 * alcanza} contraluz={.78} pulso={choque} />
        </Pieza>
        <Pieza {...poseAgarre} vuelta={-16 + 18 * pinza} blur={5 * Math.sin(Math.PI * unidad(alcanza))}>
          <Agarre cierre={unidad(pinza)} />
        </Pieza>
        <Pieza x={derecha} y={924 + 30 * alcanza - 192 * gana} z={54 - 84 * gana}
          escala={1.25 + .16 * alcanza - .17 * gana} giro={25 - 17 * alcanza + 19 * gana}
          vuelta={16 + 30 * gana} alpha={anticipa * retencion * (1 - .33 * gana)}
          blur={5 * Math.sin(Math.PI * unidad(alcanza)) + 2.5 * gana}>
          <Mano lado="derecha" alcance={unidad(.24 + .76 * alcanza - .62 * gana)} />
        </Pieza>
        <Pieza x={CONTACTO_DOS[0] + 244 * gana} y={CONTACTO_DOS[1] + 201 * gana} z={13}
          escala={.91 + .27 * gana} giro={8} alpha={unidad(gana) * retencion * .88}>
          <Huella fuga={unidad(gana)} />
        </Pieza>
        <Pieza x={385 - 78 * gana} y={1022 - 39 * gana} z={108}
          escala={.76 + .95 * choque} alpha={choque * .85}>
          <Destello fuerza={unidad(gana)} />
        </Pieza>
      </Capa>
      <Capa zIndex={4} desenfoque={.66}>
        <Pieza {...poseAgarre} z={121 + 22 * gana} vuelta={-16 + 18 * pinza} alpha={unidad(pinza) * retencion}>
          <Agarre parte="pulgar" cierre={unidad(pinza)} />
        </Pieza>
      </Capa>
    </>
  );
};

Remate.keep = true;
