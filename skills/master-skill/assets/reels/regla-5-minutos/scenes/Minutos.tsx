import type { FC } from "react";
import { ease, prog } from "../../../src/engine";
import { LEAD } from "../../../src/engine/Stage";
import { Capa, Pieza, useToma } from "./Escenario";
import { mezcla, unidad } from "./mundo";
import { Mano, Producto } from "./objetos/Accesorios";
import { Escarcha } from "./objetos/Escarcha";
import { NumeroMinuto } from "./objetos/NumeroMinuto";
import { Senal } from "./objetos/Senal";
import { HuecoChat, Telefono } from "./objetos/Telefono";

const CENTRO = 529;
const PLANO_TIENDA = { izquierda: 258, derecha: 792 };
const REPOSO_TRES = 29;

export const Minutos: FC & { keep?: boolean } = () => {
  const { f, scene, marca, llega } = useToma("minutos");
  const uno = llega("uno", 28);
  const divide = llega("todavia", 20, ease.inOut);
  const producto = llega("producto", 36);
  const giraProducto = llega("aqui", 28, ease.inOut);
  const enfocaBoton = llega("mas", 27, ease.inOut);
  const compra = llega("compra", 29);
  const tres = llega("tres", 30);
  const caeTres = prog(f, marca("tres"), REPOSO_TRES, ease.inOut);
  const retiraTres = prog(f, marca("tres") + REPOSO_TRES, marca("contestas") - marca("tres") - REPOSO_TRES + 16, ease.inOut);
  const miraChat = llega("contestas", 31);
  const escribe = llega("escribe", 26, ease.inOut);
  const otra = llega("otra", 38);
  const responde = llega("ahora", 32, ease.inOut);
  const choque = llega("compitiendo", 30);
  const onda = prog(f, marca("compitiendo"), 39, ease.out);
  const preparaCinco = llega("entran-cinco", 31, ease.inOut);
  const cinco = llega("cinco", 34);
  const cruza = prog(f, marca("cinco") + 8, marca("distrajo") - marca("cinco") + 13, ease.inOut);
  const distrae = llega("distrajo", 25);
  const voltea = llega("cerro", 36, ease.inOut);
  const cierra = llega("chat", 28);
  const hielo = llega("enfriaron", 31, ease.inOut);
  const salida = prog(f, scene.to - 30, 30 - LEAD, ease.inOut);

  const fotoX = 744 - 213 * producto + 37 * giraProducto + 49 * enfocaBoton - 51 * compra - 534 * tres;
  const fotoY = 992 - 230 * producto + 31 * giraProducto - 30 * enfocaBoton + 16 * compra - 105 * tres;
  const fotoEscala = 1.17 + .95 * producto - .24 * giraProducto + .13 * enfocaBoton + .19 * compra;
  const impacto = unidad(choque) * (1 - onda);
  const choqueX = 42 * impacto;
  const telefonoX = mezcla(PLANO_TIENDA.izquierda + 83 * choque - 25 * responde, 550, unidad(cinco)) - 84 * cierra;
  const telefonoY = 1100 + 39 * choque + 101 * cierra + 37 * voltea - 112 * distrae;
  const pantalla = retiraTres * unidad(miraChat) * (1 - hielo) * (1 - salida);
  const calorCompra = unidad(.13 + producto * .42 + compra * .43);
  const reboteTres = Math.sin(Math.PI * caeTres);
  const luzVitrina = unidad(.28 + .43 * enfocaBoton + .26 * compra);

  return (
    <>
      <Capa>
        <Pieza x={CENTRO - 301 * divide - 100 * producto} y={952 - 658 * (1 - uno) + 61 * divide}
          z={114 - 184 * divide - 39 * producto} escala={1.53 - .58 * divide - .31 * producto}
          inclinacion={-24 * (1 - uno) + 11 * divide} giro={-5 + 15 * divide}
          alpha={unidad(uno) * (1 - unidad(tres)) * (1 - .93 * unidad(producto))}
          blur={Math.abs(1 - uno) * 10 + 3 * producto}>
          <NumeroMinuto numero={1} calor={.91} />
        </Pieza>
        <Pieza x={fotoX} y={fotoY} z={-67 + 53 * producto - 66 * giraProducto + 121 * compra - 90 * tres}
          escala={fotoEscala - .48 * tres}
          inclinacion={-9 + 14 * producto - 16 * giraProducto + 10 * compra + 19 * tres}
          vuelta={19 - 24 * producto + 25 * giraProducto - 12 * compra}
          giro={13 - 15 * producto + 10 * giraProducto - 11 * compra - 25 * tres}
          alpha={unidad(.73 * divide + .27 * producto) * (1 - unidad(tres))}
          blur={2.3 * (1 - unidad(producto)) + 7 * Math.abs(tres - unidad(tres))}>
          <Producto presion={luzVitrina} />
        </Pieza>
        <Pieza x={fotoX + 299 + 49 * producto + 42 * enfocaBoton + 133 * compra}
          y={fotoY - 61 + 198 * enfocaBoton + 402 * compra}
          z={91 + 28 * producto + 26 * compra} escala={1.17 + .18 * producto - .11 * compra}
          giro={-18 - 8 * giraProducto * (1 - enfocaBoton) + 46 * compra + 20 * tres}
          alpha={unidad(producto) * (1 - unidad(tres))}>
          <Mano lado="derecha" alcance={calorCompra} />
        </Pieza>
        <Pieza x={telefonoX - choqueX - 119 * (1 - retiraTres) + 75 * escribe * (1 - otra)}
          y={telefonoY + 122 * (1 - retiraTres)} z={12 + 87 * miraChat - 61 * escribe - 41 * voltea + 112 * cierra}
          escala={2.61 - 1.13 * escribe - .09 * otra + .44 * distrae + .58 * voltea - .16 * cierra}
          giro={-19 + 10 * escribe + 10 * choque - 22 * voltea + 13 * cierra}
          inclinacion={-10 + 6 * choque - 9 * distrae + 54 * voltea - 14 * cierra}
          alpha={pantalla * (1 - .72 * preparaCinco + .66 * distrae)} blur={4 * impacto + 4 * hielo}>
          <Telefono modo="chat" contraluz={.52 - .26 * cinco} giro={-12 + 20 * miraChat + 167 * voltea}
            papel={.72 * (1 - escribe) + .22 * distrae * (1 - voltea)} pulso={.52 * impacto}>
            <HuecoChat energia={unidad(miraChat) * (1 - escribe)} />
          </Telefono>
        </Pieza>
        <Pieza x={PLANO_TIENDA.derecha + 205 * (1 - otra) - 39 * responde - 103 * choque + choqueX + 324 * preparaCinco}
          y={1087 + 19 * responde - 37 * choque + 170 * preparaCinco}
          z={-71 + 57 * otra + 36 * responde - 123 * preparaCinco}
          escala={1.13 + .27 * otra + .27 * responde - .21 * preparaCinco}
          giro={21 - 8 * responde - 18 * choque + 24 * preparaCinco}
          vuelta={-23 + 17 * otra + 15 * choque}
          alpha={unidad(otra) * (1 - unidad(preparaCinco))}
          blur={4 * (1 - unidad(otra)) + impacto * 4}>
          <Telefono modo="chat" etiqueta="Otra tienda" tema="papel" contraluz={.43 + .31 * choque} pulso={.66 * impacto} />
        </Pieza>
        <Pieza x={CENTRO + 14} y={1056} escala={.94 + 1.35 * onda} z={115}
          giro={22 - 33 * onda} alpha={unidad(choque) * (1 - onda)}>
          <Senal carga={impacto} calor={.57} />
        </Pieza>
      </Capa>
      <Capa zIndex={4} desenfoque={.63}>
        <Pieza x={CENTRO + 840 * (1 - tres) - 432 * retiraTres} y={950 - 49 * reboteTres + 58 * retiraTres}
          z={138 - 233 * retiraTres} escala={1.78 + .09 * reboteTres - .78 * retiraTres}
          giro={14 * (1 - tres) - 7 * caeTres - 18 * retiraTres}
          vuelta={48 * (1 - tres) + 37 * retiraTres}
          alpha={unidad(tres) * (1 - retiraTres)}
          blur={Math.abs(1 - tres) * 13 + 4 * retiraTres}>
          <NumeroMinuto numero={3} calor={.77} />
        </Pieza>
        <Pieza x={CENTRO + 103 * (1 - cinco) + 134 * cruza} y={928 + 41 * (1 - cinco) + 91 * cruza}
          z={-541 * (1 - cinco) + 596 * cruza} escala={.83 + .67 * cinco + .93 * cruza}
          giro={25 * (1 - cinco) - 21 * cruza} inclinacion={23 * (1 - cinco) + 34 * cruza}
          vuelta={-43 * (1 - cinco) + 44 * cruza}
          alpha={unidad(.42 * preparaCinco + .58 * cinco) * (1 - cruza * cruza)}
          blur={Math.abs(1 - cinco) * 7 + cruza * 9}>
          <NumeroMinuto numero={5} calor={.55} />
        </Pieza>
        <Pieza x={517} y={939} z={46} escala={.99 + .53 * hielo + .24 * salida} giro={-6}
          alpha={hielo * (1 - salida) * .83}>
          <Escarcha cristaliza={hielo} />
        </Pieza>
      </Capa>
    </>
  );
};

Minutos.keep = true;
