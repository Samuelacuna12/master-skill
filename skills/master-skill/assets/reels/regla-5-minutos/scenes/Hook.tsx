import type { FC } from "react";
import { ease, prog } from "../../../src/engine";
import { Capa, Pieza, useToma } from "./Escenario";
import { unidad } from "./mundo";
import { Lectura, SelloPerdida } from "./objetos/Lectura";

export const Hook: FC & { keep?: boolean } = () => {
  const { f, marca, llega, cueEnd } = useToma("hook");
  const golpe = llega("contestaste", 25);
  const retiraSello = prog(f, cueEnd("contestaste"), 25, ease.inOut);
  const regla = llega("regla", 30);
  const promesa = llega("sesenta", 32);
  const atraviesa = prog(f, marca("segundos") - 15, 29, ease.inOut);

  return (
    <Capa zIndex={4} desenfoque={.68}>
      <Pieza x={525 - 148 * retiraSello} y={966 - 455 * (1 - golpe) + 44 * retiraSello}
        z={85 + 148 * (1 - golpe)} giro={-12 + (1 - golpe) * 16 - retiraSello * 11}
        inclinacion={8 + retiraSello * 41}
        escala={.97 + (1 - golpe) * .27 - retiraSello * .48}
        alpha={unidad(golpe) * (1 - retiraSello)} blur={10 * (1 - unidad(golpe)) + retiraSello * 8}>
        <SelloPerdida />
      </Pieza>
      <Pieza x={516 - 23 * promesa} y={961 + 181 * (1 - regla) - 115 * promesa}
        z={25 - promesa * 190} escala={.9 + .1 * regla - .24 * promesa}
        inclinacion={24 * (1 - regla) + 25 * promesa} giro={-7 + 5 * regla}
        alpha={unidad(regla) * (1 - unidad(promesa))}>
        <Lectura numero="5" unidadTexto="MINUTOS" />
      </Pieza>
      <Pieza x={519 - 23 * atraviesa} y={960 - 53 * (1 - promesa) + 15 * atraviesa} z={80 + 660 * atraviesa}
        escala={.87 + .2 * promesa + 1.2 * atraviesa} giro={-7 + 5 * promesa + 14 * atraviesa}
        alpha={unidad(promesa) * (1 - atraviesa)} blur={atraviesa * 14}>
        <Lectura numero="60" unidadTexto="SEGUNDOS" />
      </Pieza>
    </Capa>
  );
};

Hook.keep = true;
