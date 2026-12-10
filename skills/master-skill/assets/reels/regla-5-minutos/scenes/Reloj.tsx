import type { FC } from "react";
import { ease, prog } from "../../../src/engine";
import { LEAD } from "../../../src/engine/Stage";
import { Capa, Pieza, useToma } from "./Escenario";
import { mezcla, unidad } from "./mundo";
import { Mano } from "./objetos/Mano";
import { ReflejoCristal, Senal, Timbre } from "./objetos/Senal";
import { HuecoChat, Telefono } from "./objetos/Telefono";

const LOCAL = 287;
const REMOTO = 780;

export const Reloj: FC & { keep?: boolean } = () => {
  const { f, scene, marca, llega } = useToma("reloj");
  const ventana = llega("mira", 26, ease.inOut);
  const detalle = llega("pasa", 29, ease.inOut);
  const cae = llega("escriben", 33);
  const separa = llega("celular", 33, ease.inOut);
  const canto = llega("mano", 26);
  const ganas = llega("ganas", 30, ease.inOut);
  const deseo = llega("comprar", 31, ease.inOut);
  const pero = llega("pero", 31);
  const tiempo = llega("reloj", 43, ease.inOut);
  const sale = prog(f, scene.to - 32, 32 - LEAD, ease.inOut);
  const reparto = separa * (1 - ganas);
  const timbra = 0.54 + 0.46 * Math.cos((f - marca("celular")) * .77);
  const llamada = reparto * timbra;
  const localX = mezcla(566 + 100 * (1 - cae), LOCAL, separa) + 56 * canto * (1 - ganas) - 63 * deseo + 181 * pero;
  const primerisimo = detalle * (1 - separa);
  const localY = 1019 + 103 * (1 - ventana) - 52 * cae + 30 * reparto + 169 * primerisimo +
    84 * ganas + 92 * pero - 69 * tiempo;
  const remotoX = REMOTO + 102 * (1 - separa) + 226 * ganas - 105 * pero;
  const remotoY = 1020 - 31 * separa + 53 * pero - 101 * tiempo;

  return (
    <Capa>
      <Pieza x={531} y={955} z={-165} escala={.91 + .53 * ventana - .12 * separa + .59 * ganas}
        alpha={ventana * (1 - sale) * (.32 + ganas * .38)} giro={-12 + 27 * ganas}>
        <Senal carga={.36 + .55 * ganas} />
      </Pieza>
      <Pieza x={localX - 159 - 75 * ganas * (1 - deseo)} y={localY + 100 + 93 * ganas} z={-24}
        escala={.85 + .16 * reparto} giro={-22 + 13 * reparto + 14 * ganas}
        alpha={unidad(cae) * (1 - sale) * (1 - ganas * .78)}>
        <Mano alcance={unidad(.4 + .42 * reparto - .32 * ganas)} />
      </Pieza>
      <Pieza x={localX + 115 * sale} y={localY + 75 * sale} z={34 + 101 * (1 - cae) - 89 * ganas - 84 * tiempo}
        escala={1.42 - .32 * cae - .17 * separa + 1.29 * primerisimo + .38 * canto * (1 - ganas) + .1 * deseo - .36 * pero - .22 * tiempo}
        giro={-12 + 11 * cae - 14 * reparto + 23 * ganas - 14 * pero}
        inclinacion={-27 * (1 - cae) - 11 * reparto + 21 * ganas + 12 * tiempo}
        alpha={ventana * (1 - sale)} blur={3.8 * ganas + 5 * sale}>
        <Telefono modo="chat" contraluz={.27 + .66 * ganas} pulso={.31 * unidad(cae) * (1 - ganas)}
          giro={-35 * (1 - cae) + 12 * reparto - 34 * canto * (1 - ganas) + 42 * ganas - 73 * pero}
          papel={unidad(.29 + .69 * cae - .45 * ganas - .36 * pero)}>
          <HuecoChat energia={ventana * (1 - unidad(cae))} />
        </Telefono>
      </Pieza>
      <Pieza x={remotoX + 7 * llamada} y={remotoY} z={-91 + 55 * separa - 95 * ganas}
        escala={.79 + .21 * separa - .39 * ganas} giro={22 - 9 * separa + 2.4 * llamada + 20 * tiempo}
        inclinacion={-7 + 18 * ganas}
        alpha={separa * (1 - .71 * ganas) * (1 - sale)}>
        <Telefono modo="chat" contraluz={.33 + .38 * reparto} pulso={llamada} giro={-19 + 8 * ganas} />
      </Pieza>
      <Pieza x={remotoX} y={remotoY - 240} z={9} escala={1 + .13 * llamada} giro={12}
        alpha={reparto * (1 - sale)}>
        <Timbre pulso={llamada} />
      </Pieza>
      <Pieza x={442 + 169 * deseo} y={1058 + 30 * tiempo} z={16} escala={.94 + .45 * ganas}
        alpha={ganas * (1 - sale) * (1 - .61 * tiempo)} giro={11 - 31 * deseo * (1 - pero)}>
        <ReflejoCristal />
      </Pieza>
    </Capa>
  );
};

Reloj.keep = true;
