import type { FC } from "react";
import { countTo, ease, prog, stagger } from "../../../src/engine/moves";
import { LEAD } from "../../../src/engine/Stage";
import { Capa, Pieza, useToma } from "./Escenario";
import { FilaMensajes, MENSAJES_QUE_CAEN } from "./objetos/FilaMensajes";
import { MarcadorEstudio } from "./objetos/MarcadorEstudio";

const ENTRADA_CIFRA = 31;
const CAIDA_FICHA = 12;
const RELEVO_FICHA = 3;
const REBOTE_FICHA = 8;
const ESTUDIO = { mediaHora: 30, vecesMenos: MENSAJES_QUE_CAEN + 1 };

export const Mediahora: FC & { keep?: boolean } = () => {
  const { f, scene, endsOn, llega, marca } = useToma("mediahora");
  const asoma = llega("aqui", 26, ease.inOut);
  const seOculta = llega("nadie", 23, ease.inOut);
  const abre = llega("tienes", 23, ease.inOut);
  const revela = llega("veces", 36, ease.inOut);
  const recorre = llega("chance", 35, ease.inOut);
  const finRelevo = marca("avance");
  const inicioFila = finRelevo - stagger(CAIDA_FICHA, MENSAJES_QUE_CAEN - 1, RELEVO_FICHA);
  const inicioSalida = finRelevo + REBOTE_FICHA;
  const salidaFila = prog(f, inicioSalida, scene.to - LEAD - inicioSalida, ease.inOut);
  const superviviente = llega("avance", 18, ease.out);
  const caidas = Array.from({ length: MENSAJES_QUE_CAEN }, (_, indice) => {
    const inicio = stagger(inicioFila, indice, RELEVO_FICHA);
    const caida = prog(f, inicio, CAIDA_FICHA, ease.in);
    const rebote = 1 - prog(f, inicio + CAIDA_FICHA, REBOTE_FICHA, ease.out);
    return caida * (1 + rebote * .08);
  });
  const impacto = prog(f, inicioFila, CAIDA_FICHA) * (1 - prog(f, finRelevo, REBOTE_FICHA));
  const propagacion = prog(f, inicioFila, finRelevo - inicioFila, ease.inOut);

  const inicioMarcador = endsOn("veintiuna", ENTRADA_CIFRA);
  const desplome = prog(f, inicioMarcador, ENTRADA_CIFRA, ease.in);
  const pulsoMarcador = Math.sin(prog(f, marca("veintiuna"), 16, ease.out) * Math.PI);
  const apartaMarcador = llega("menos", 29, ease.inOut);
  const saleMarcador = llega("cliente", 32, ease.inOut);
  const cifra = Math.ceil(countTo(f, inicioMarcador, ENTRADA_CIFRA, ESTUDIO.mediaHora, ESTUDIO.vecesMenos, ease.linear));
  const rotulo = llega("veintiuna", 10, ease.out);
  const mordida = seOculta * (1 - abre);
  const luzFila = .3 + .38 * revela + .29 * recorre;
  const umbralFila = Math.min(1, .16 * (1 - mordida) + .22 * abre + .79 * revela);

  return (
    <>
      <Capa desenfoque={.65}>
        <Pieza
          x={394 - 40 * mordida + 84 * revela - 15 * recorre - 54 * salidaFila}
          y={1160 + 87 * (1 - asoma) + 23 * mordida + 39 * revela - 142 * recorre + 160 * salidaFila}
          z={-54 + 58 * revela + 34 * recorre - 104 * salidaFila}
          giro={-13 + 10 * revela + 4 * recorre - 11 * salidaFila}
          inclinacion={18 - 26 * revela + 24 * recorre + 32 * salidaFila}
          vuelta={-25 + 17 * revela + 9 * recorre}
          escala={.82 + .12 * revela + .02 * recorre - .14 * salidaFila}
          alpha={asoma * (1 - salidaFila)}
          blur={1.1 * mordida + 3 * salidaFila}
        >
          <FilaMensajes
            caidas={caidas} brillo={luzFila} impacto={impacto} revelado={umbralFila}
            propagacion={propagacion} superviviente={superviviente}
          />
        </Pieza>
      </Capa>
      <Capa zIndex={3} desenfoque={.5}>
        <Pieza
          x={553 - 47 * desplome - 137 * apartaMarcador - 66 * saleMarcador}
          y={733 + 144 * desplome + 14 * pulsoMarcador - 88 * apartaMarcador - 94 * saleMarcador}
          z={-94 + 125 * desplome - 100 * apartaMarcador - 220 * saleMarcador}
          giro={-18 * (1 - desplome) - 5 * apartaMarcador - 12 * saleMarcador}
          inclinacion={27 * (1 - desplome) + 11 * apartaMarcador + 40 * saleMarcador}
          escala={.94 + .1 * desplome + .025 * pulsoMarcador - .13 * apartaMarcador - .28 * saleMarcador}
          alpha={prog(f, inicioMarcador, 14) * (1 - saleMarcador)}
          blur={4 * (1 - desplome) + 5 * saleMarcador}
        >
          <MarcadorEstudio valor={cifra} rotulo={rotulo} golpe={pulsoMarcador} />
        </Pieza>
      </Capa>
    </>
  );
};

Mediahora.keep = true;
