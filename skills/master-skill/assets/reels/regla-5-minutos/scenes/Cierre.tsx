import type { FC } from "react";
import { ease, prog } from "../../../src/engine/moves";
import { LEAD } from "../../../src/engine/Stage";
import { Capa, Pieza, useToma } from "./Escenario";
import { mezcla, unidad } from "./mundo";
import { Mano, Miniatura } from "./objetos/Accesorios";
import { Destello, Riel } from "./objetos/Guias";
import { Telefono } from "./objetos/Telefono";
import { VidrioRecepcion } from "./objetos/VidrioRecepcion";

const X_EMISOR = 436;
const X_EMISOR_ENVIO = 338;
const X_RECEPTOR = 726;
const EJE_Y = 920;
const ANCHO_RIEL = 704;
const ALTO_RIEL = 360;
const POS_RIEL = [532, 940] as const;
const INICIO = [158, 142] as const;
const FIN = [548, 167] as const;
const CONTROL = [366, 59] as const;
const RUTA_ENVIO = `M${INICIO.join(" ")} Q${CONTROL.join(" ")}, ${FIN.join(" ")}`;

function puntoBezier(t: number): readonly [number, number] {
  const base = 1 - t;
  return [
    base ** 2 * INICIO[0] + 2 * base * t * CONTROL[0] + t ** 2 * FIN[0],
    base ** 2 * INICIO[1] + 2 * base * t * CONTROL[1] + t ** 2 * FIN[1],
  ];
}

export const Cierre: FC & { keep?: boolean } = () => {
  const { f, scene, marca, llega } = useToma("cierre");
  const entra = prog(f, scene.from - LEAD, marca("mandale") - scene.from + LEAD, ease.out);
  const encaja = llega("video", 35, ease.inOut);
  const toca = llega("contesta", 29);
  const arranca = prog(f, marca("contesta") + 2, marca("mensajes") - marca("contesta") - 2, ease.inOut);
  const aterriza = prog(f, marca("mensajes"), marca("tienda") - marca("mensajes"), ease.inOut);
  const llegaSegundoEquipo = llega("mensajes", 47, ease.out);
  const empalme = scene.to - 2;
  const golpe = prog(f, marca("dile") - 11, 21, ease.out);
  const saleEquipo = prog(f, marca("dile"), empalme - marca("dile"), ease.in);
  const seAparta = 1 - prog(f, empalme - 6, 6, ease.inOut);
  const rebote = Math.sin(Math.PI * golpe);

  const vuelo = unidad(.56 * arranca + .44 * aterriza);
  const arco = Math.sin(Math.PI * vuelo);
  const aprieta = unidad(toca) * (1 - arranca);
  const pliega = prog(f, marca("contesta") + 4, 22, ease.inOut);
  const emisorX = mezcla(X_EMISOR + 161 * (1 - encaja), X_EMISOR_ENVIO - 349 * arranca, unidad(toca)) - 476 * aterriza;
  const emisorY = 1108 - 51 * encaja + 172 * arranca + 165 * aterriza;
  const receptorX = X_RECEPTOR + 455 * (1 - llegaSegundoEquipo) - 46 * golpe + 851 * saleEquipo;
  const receptorY = 1115 + 233 * (1 - aterriza) - 92 * golpe + 1260 * saleEquipo;
  const videoX = mezcla(X_EMISOR - 98 * unidad(toca) * (1 - vuelo), X_RECEPTOR, vuelo);
  const videoY = EJE_Y - 22 * encaja - 49 * arco + 26 * aterriza;
  const pliegueFinal = llega("tienda", 19, ease.inOut);

  return (
    <>
      <Capa>
        <Pieza x={emisorX} y={emisorY} z={-40 + 129 * encaja - 132 * arranca}
          escala={1.59 + 1.1 * encaja - .64 * arranca - .18 * aterriza}
          giro={-24 + 18 * encaja - 10 * arranca - 11 * aterriza}
          inclinacion={17 - 9 * encaja} alpha={entra * (1 - aterriza * .23) * seAparta}>
          <Telefono modo="chat" papel={unidad(.34 + .64 * encaja - .34 * arranca)}
            contraluz={.8 - .46 * arranca} pulso={aprieta} giro={26 - 22 * encaja + 38 * arranca} />
        </Pieza>
        <Pieza x={receptorX} y={receptorY} z={-104 + 201 * aterriza - 178 * saleEquipo}
          escala={1.81 + .49 * aterriza + .61 * rebote - .13 * saleEquipo} giro={24 - 13 * aterriza + 23 * saleEquipo}
          inclinacion={-18 + 15 * aterriza + 8 * rebote} alpha={llegaSegundoEquipo * seAparta}
          blur={2.5 * (1 - aterriza) + 4.5 * saleEquipo}>
          <Telefono tema="papel" modo="chat" contraluz={.39 + .61 * aterriza}
            pulso={unidad(.48 * aterriza + .68 * rebote)} giro={-26 + 17 * aterriza - 48 * saleEquipo}>
            <VidrioRecepcion carga={unidad(.39 * aterriza + .71 * golpe) * (1 - saleEquipo)}
              recorrido={unidad(.25 * aterriza + .75 * golpe)} />
          </Telefono>
        </Pieza>
        <Pieza x={POS_RIEL[0]} y={POS_RIEL[1]} z={133} alpha={unidad(toca) * (1 - aterriza) * seAparta}>
          <Riel ancho={ANCHO_RIEL} alto={ALTO_RIEL} ruta={RUTA_ENVIO} inicio={INICIO} fin={FIN} avance={vuelo} punto={puntoBezier(vuelo)} />
        </Pieza>
        <Pieza x={receptorX - 37} y={receptorY - 184} z={116}
          escala={1.11 + 1.41 * golpe} alpha={aterriza * rebote * seAparta} giro={12 - 22 * golpe}>
          <Destello fuerza={golpe} />
        </Pieza>
      </Capa>
      <Capa zIndex={4} desenfoque={.66}>
        <Pieza x={videoX} y={videoY} z={127 + 101 * arco - 158 * aterriza}
          escala={.88 + .61 * encaja - .48 * unidad(toca) + .21 * arco - .32 * aterriza}
          giro={-12 + 10 * encaja - 7 * toca + 21 * arco + 9 * aterriza}
          inclinacion={-14 + 14 * encaja + 14 * arco} vuelta={-29 * (1 - encaja) + 28 * arco}
          alpha={entra * (1 - pliegueFinal) * seAparta} blur={5 * arco}>
          <Miniatura progreso={unidad(.25 * encaja + .75 * toca)} presion={aprieta} vuelo={pliega} />
        </Pieza>
        <Pieza x={76 + 14 * entra - 269 * pliega} y={1308 - 74 * toca + 59 * pliega}
          escala={1.12 + .27 * toca} z={172} giro={-13 - 13 * toca + 16 * pliega}
          alpha={unidad(toca) * (1 - pliega) * seAparta}>
          <Mano alcance={unidad(.53 + .46 * toca)} />
        </Pieza>
      </Capa>
    </>
  );
};

Cierre.keep = true;
