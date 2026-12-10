import type { FC } from "react";
import { ease, prog, typeOn } from "../../../src/engine";
import { LEAD } from "../../../src/engine/Stage";
import { Capa, Pieza, useToma } from "./Escenario";
import { mezcla, unidad } from "./mundo";
import { ControlChat, EnlaceChat, RespuestaChat, RespuestaEntrante } from "./objetos/ControlesChat";
import { Telefono } from "./objetos/Telefono";

const SALUDO = "¡Hola! Sí hay";
const CIUDAD = "¿Para qué ciudad";
const PREGUNTA = `${CIUDAD} sería el envío?`;
const CENTRO = 530;
const VENDEDOR = 339;
const CLIENTE = 720;
const TIEMPO_SALUDO = 22;
const TIEMPO_PREGUNTA = 51;
const CIERRE_DE_LETRA = .01;

function milisegundosPorLetra(texto: string, duracion: number, fps: number) {
  return 1000 * (duracion - CIERRE_DE_LETRA) / (fps * texto.length);
}

export const Truco: FC & { keep?: boolean } = () => {
  const { f, fps, scene, marca, llega, endsOn } = useToma("truco");
  const aparece = llega("cinco", 35, ease.inOut);
  const abreElPlano = llega("minutos", 24);
  const macro = unidad(llega("no", 29));
  const trazo = llega("cerrar", 18, ease.in);
  const impacto = trazo * (1 - prog(f, marca("cerrar"), 24, ease.out));
  const compositor = prog(f, marca("solo") - 17, 30, ease.inOut);
  const escribeSaludo = llega("contestar", 33, ease.out);
  const recibeSaludo = llega("hacerle", 26, ease.inOut);
  const asomaPregunta = llega("pregunta", 24, ease.inOut);
  const macroPregunta = unidad(llega("ciudad", 30));
  const muestraPregunta = prog(f, marca("ciudad"), marca("envio") - marca("ciudad"), ease.inOut);
  const salePregunta = prog(f, marca("envio"), marca("con") - marca("envio"), ease.inOut);
  const escribeCliente = llega("tienes", 28, ease.inOut);
  const contestaCliente = unidad(llega("conversando", 25));
  const vuelta = prog(f, marca("conversando") - 8, marca("contigo") - marca("conversando") + 8, ease.inOut);
  const salir = prog(f, marca("contigo"), scene.to - LEAD - marca("contigo"), ease.inOut);
  const visibilidad = 1 - salir;

  const pulso = .55 + .45 * Math.cos(Math.max(0, f - marca("solo")) * .23);
  const saludo = typeOn(SALUDO, f, endsOn("contestar", TIEMPO_SALUDO), fps, milisegundosPorLetra(SALUDO, TIEMPO_SALUDO, fps));
  const pregunta = typeOn(PREGUNTA, f, endsOn("ciudad", TIEMPO_PREGUNTA), fps, milisegundosPorLetra(PREGUNTA, TIEMPO_PREGUNTA, fps));
  const calor = unidad(.25 + .24 * escribeSaludo + .19 * salePregunta + .31 * contestaCliente);

  const canalX = 837 - 94 * abreElPlano - 66 * macro;
  const interfazX = mezcla(canalX, VENDEDOR + 118 * escribeSaludo - 162 * recibeSaludo - 83 * salePregunta, compositor);
  const interfazY = 1160 - 75 * macro * (1 - compositor) + 29 * macroPregunta - 111 * salePregunta + 76 * contestaCliente;
  const interfazEscala = mezcla(1.54 + .49 * abreElPlano + .46 * macro, 2.34 - .45 * recibeSaludo - .45 * macroPregunta - .24 * salePregunta - .1 * contestaCliente, compositor);
  const clienteX = CLIENTE + 211 * (1 - salePregunta) - 145 * contestaCliente;
  const clienteY = 1124 + 94 * (1 - salePregunta) - 89 * contestaCliente;
  const clienteEscala = 1.63 + 1.04 * salePregunta + .39 * contestaCliente;
  const abrirCliente = prog(f, marca("envio") - 15, 31, ease.out);

  const controlX = mezcla(839 - 269 * abreElPlano - 47 * macro - 46 * trazo, interfazX + 64 * recibeSaludo, compositor);
  const controlY = mezcla(1070 - 90 * macro + 114 * trazo + 9 * impacto, interfazY + 199 * interfazEscala, compositor);
  const controlEscala = mezcla(.82 + .28 * abreElPlano + .54 * macro - .2 * trazo - .1 * impacto, 1.21 - .32 * macroPregunta, compositor);
  const saludoEnviado = recibeSaludo * (1 - macroPregunta);
  const saludoX = mezcla(510 + 101 * escribeSaludo, interfazX + 48, recibeSaludo);
  const saludoY = mezcla(1042 - 91 * escribeSaludo, 954 + 11 * salePregunta, recibeSaludo);
  const preguntaX = mezcla(432 + 75 * macroPregunta + 35 * muestraPregunta, CLIENTE, salePregunta) - 114 * contestaCliente;
  const preguntaY = mezcla(1085 - 137 * macroPregunta + 49 * muestraPregunta, 992, salePregunta);
  const preguntaEscala = .82 + .41 * macroPregunta - .29 * salePregunta;

  return (
    <>
      <Capa>
        <Pieza x={interfazX - 159 * salir} y={interfazY + 222 * salir} z={-111 + 83 * compositor - 49 * macroPregunta - 52 * salePregunta}
          escala={interfazEscala} giro={mezcla(24 - 40 * macro, -11 + 16 * recibeSaludo - 11 * contestaCliente, compositor)}
          inclinacion={mezcla(22 + 18 * macro, 5 - 13 * recibeSaludo + 13 * contestaCliente, compositor)}
          alpha={aparece * visibilidad * (1 - .28 * macro * (1 - compositor) - .13 * macroPregunta - .19 * salePregunta)}>
          <Telefono giro={mezcla(35 + 24 * macro, 5 + 13 * macroPregunta + 19 * contestaCliente, compositor)}
            modo="chat" papel={.73 * compositor * (1 - .66 * salePregunta)} contraluz={calor}
            pulso={.24 * escribeSaludo + .65 * vuelta} />
        </Pieza>
        <Pieza x={clienteX + 198 * salir} y={clienteY + 214 * salir}
          z={-139 + 137 * salePregunta + 29 * contestaCliente}
          escala={clienteEscala} giro={19 - 15 * salePregunta + 9 * contestaCliente}
          inclinacion={16 - 19 * salePregunta}
          alpha={abrirCliente * visibilidad}>
          <Telefono tema="papel" modo="chat" giro={-31 + 20 * salePregunta + 12 * contestaCliente}
            contraluz={calor} pulso={.37 * salePregunta + .62 * contestaCliente} />
        </Pieza>
        <Pieza x={CENTRO} y={992} z={73} escala={.89 + .19 * salePregunta} giro={-3}
          alpha={visibilidad * (1 - .58 * contestaCliente)}>
          <EnlaceChat salida={salePregunta} vuelta={vuelta} />
        </Pieza>
      </Capa>

      <Capa zIndex={4} desenfoque={.48}>
        <Pieza x={controlX} y={controlY} z={mezcla(74 + 144 * macro - 112 * trazo, 42, compositor)}
          escala={controlEscala} giro={mezcla(-18 + 15 * macro + 15 * trazo - 5 * impacto, -8 + 8 * recibeSaludo, compositor)}
          inclinacion={18 * (1 - macro) + 19 * impacto} vuelta={-13 * (1 - macro) * (1 - compositor)}
          alpha={aparece * visibilidad * (1 - .63 * macroPregunta)}>
          <ControlChat chat={compositor} trazo={trazo} pulso={pulso} escribir={asomaPregunta} />
        </Pieza>
        <Pieza x={saludoX} y={saludoY} z={116 - 53 * recibeSaludo}
          escala={.94 + .24 * escribeSaludo - .22 * recibeSaludo}
          giro={-10 + 8 * escribeSaludo - 6 * recibeSaludo}
          alpha={escribeSaludo * visibilidad * (1 - .85 * macroPregunta) * (1 - .66 * salePregunta)}>
          <RespuestaChat texto={saludo.text} ancho={440} tamano={52}
            cursor={saludo.done ? 0 : pulso} enviado={saludoEnviado} claro={.9 - .24 * recibeSaludo} />
        </Pieza>
        <Pieza x={preguntaX} y={preguntaY} z={73 + 69 * macroPregunta + 14 * muestraPregunta - 103 * salePregunta}
          escala={preguntaEscala} giro={-8 + 5 * macroPregunta + 8 * muestraPregunta - 2 * salePregunta}
          inclinacion={9 * (1 - macroPregunta) - 5 * salePregunta}
          alpha={asomaPregunta * visibilidad * (1 - .21 * contestaCliente)}
          blur={3.6 * Math.sin(Math.PI * salePregunta)}>
          <RespuestaChat texto={pregunta.text} salto={CIUDAD.length} ancho={466 + 159 * macroPregunta - 187 * salePregunta}
            tamano={47 + 13 * macroPregunta - 17 * salePregunta}
            cursor={pregunta.done ? 0 : pulso} enviado={salePregunta} claro={1 - .77 * salePregunta} />
        </Pieza>
        <Pieza x={CLIENTE - 38 * escribeCliente - 112 * contestaCliente}
          y={1255 - 58 * escribeCliente - 26 * contestaCliente} z={66 + 62 * contestaCliente}
          escala={1.14 + .4 * contestaCliente} giro={7 - 12 * contestaCliente}
          alpha={escribeCliente * visibilidad}>
          <RespuestaEntrante fase={(f - marca("tienes")) * .36} respuesta={contestaCliente} />
        </Pieza>
      </Capa>
    </>
  );
};

Truco.keep = true;
