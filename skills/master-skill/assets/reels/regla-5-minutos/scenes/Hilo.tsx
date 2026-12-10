import { useCurrentFrame } from "remotion";
import { ease, prog, useReel } from "../../../src/engine";
import { CE, CeGlow } from "./CeKit";
import { Capa, Pieza, useMundo } from "./Escenario";
import { unidad } from "./mundo";
import { Mensaje } from "./objetos/Mensaje";
import { RelojDial } from "./objetos/RelojDial";
import { Superficie } from "./objetos/Superficie";
import { Subtitulos } from "./Subtitulos";

export function Hilo() {
  const { mensaje, reloj, camara, estudio, luz, perdida } = useMundo();
  const centroLuz = Math.round((reloj.x * .46 + mensaje.x * .54) / 10.8);
  const alturaLuz = Math.round((reloj.y * .65 + mensaje.y * .35) / 19.2);
  const magnitudDial = reloj.escala * camara.escala;
  const marcas = 1 - unidad((magnitudDial - .93) / .32 + Math.max(0, (Math.abs(reloj.x - 540) - 115) / 218));

  return (
    <>
      <Superficie {...estudio} ambiente={luz} perdida={perdida} desenfoque={camara.blur} />
      <div style={{
        position: "absolute", inset: 0,
        background: `radial-gradient(ellipse 535px 396px at ${centroLuz}% ${alturaLuz}%,rgba(42,18,12,${.33 * estudio.papel}),transparent 92%)`,
      }} />
      <CeGlow k={luz * 1.24} />
      <CeGlow k={perdida * 1.65} color="240,68,58" />
      <Capa zIndex={1} desenfoque={.77}>
        <Pieza x={reloj.x} y={1260 + .31 * (reloj.y - 950)} z={-200} alpha={.17 + luz * .18}>
          <div style={{
            width: 1420, height: 480, borderRadius: "50%",
            border: `1px solid ${CE.orangeSoft}`,
            background: "radial-gradient(ellipse at center,rgba(40,19,12,.59),rgba(72,40,24,.13) 46%,transparent 74%)",
            boxShadow: "inset 0 0 32px rgba(255,122,26,.13)",
            transform: "rotateX(66deg)",
          }} />
        </Pieza>
        <Pieza {...reloj}>
          <RelojDial segundos={reloj.segundos} temperatura={mensaje.calor} armado={reloj.armado} activo={reloj.activo}
            mostrarTiempo={reloj.cifras} mostrarMarcas={marcas} apertura={reloj.apertura} escalaLectura={reloj.escalaLectura} />
        </Pieza>
      </Capa>
      <Capa zIndex={3} desenfoque={.66}>
        <Pieza {...mensaje}><Mensaje {...mensaje} /></Pieza>
      </Capa>
    </>
  );
}

export function SubtitulosEnBucle() {
  const { tl } = useReel();
  const f = useCurrentFrame();
  const { estudio } = useMundo();
  const cierre = tl.scenes[tl.scenes.length - 1].index;
  const ultimaPalabra = tl.cue("dile", 1, cierre);
  const fin = tl.frames - 1;
  const salida = Math.min(fin - 15, Math.max(ultimaPalabra + 10, tl.cueEnd("dile", 1, cierre) - 16));
  const alpha = 1 - prog(f, salida, fin - salida - 1, ease.inOut);
  const sombra = .55 + .37 * Math.max(estudio.papel, estudio.cobre);
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
      <div style={{
        position: "absolute", inset: 0,
        background: `linear-gradient(180deg,transparent 178px,rgba(18,11,8,${sombra * .29}) 248px,
          rgba(18,11,8,${sombra}) 313px,rgba(18,11,8,${sombra}) 442px,
          rgba(18,11,8,${sombra * .62}) 490px,transparent 599px)`,
      }} />
      <div style={{ position: "absolute", inset: 0, opacity: alpha }}><Subtitulos /></div>
    </div>
  );
}
