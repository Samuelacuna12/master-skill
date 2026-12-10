import type { FC } from "react";
import { useScene } from "../../../src/engine/context";
import { countTo, ease, prog } from "../../../src/engine/moves";
import { bigNum, CE } from "./CeKit";
import { CheckoutEnvelope, CheckoutMailTrack, CompraFigura, CompraFinal, LluviaCorreo } from "./objetos/CarrilesCompra";
import { CheckoutHall, CheckoutLens, CheckoutNumeral, Shopper } from "./objetos/CheckoutScenery";
import { CheckoutForm, CheckoutTouch } from "./objetos/CheckoutWall";
import { toma } from "./ritmo";

const RECOVERY_COUNT = 160_000;
const COUNT_GROWTH = 46;
const MAIL_RELEASE = 24;
const CO = new Intl.NumberFormat("es-CO");

export const Tercero: FC & { keep?: boolean } = () => {
  const { f, fps, scene, cue, cueEnd, endsOn } = useScene();
  const shot = toma(f, fps, "tercero", cue);
  const phase = (f - scene.from) / fps;
  const sweep = (Math.sin(phase * 2.58 + .7) + 1) / 2;
  const thirdAt = cue("tres");
  const third = prog(f, endsOn("tres", 30), 30, ease.back);
  const ignite = prog(f, endsOn("tres", 12), 12, ease.in);
  const fan = prog(f, endsOn("nadie", 38), 38, ease.inOut);
  const lean = prog(f, endsOn("cuenta", 40), 40, ease.inOut);
  const request = prog(f, endsOn("pedía", 40), 40, ease.inOut);
  const reveal = prog(f, endsOn("recuperar", 37), 37, ease.out);
  const touchAt = cue("recuperar");
  const reach = prog(f, endsOn("recuperar", 31), 31, ease.inOut);
  const squeeze = prog(f, endsOn("recuperar", 9), 9, ease.in) * (1 - prog(f, touchAt, MAIL_RELEASE));
  const ripple = prog(f, touchAt, 33, ease.out);
  const release = prog(f, cueEnd("recuperar"), 14, ease.in);
  const mailStart = cue("clave");
  const fold = prog(f, endsOn("clave", 28), 28, ease.inOut);
  const eject = prog(f, endsOn("clave", 19), 19, ease.inOut);
  const firstEnvelope = prog(f, mailStart - 10, 20, ease.out);
  const firstFlight = prog(f, mailStart, 68, ease.inOut);
  const firstLands = prog(f, mailStart + 44, 24, ease.in);
  const meter = prog(f, endsOn("ciento", 28), 28, ease.out);
  const count = countTo(f, endsOn("mil", COUNT_GROWTH), COUNT_GROWTH, 0, RECOVERY_COUNT, ease.out);
  const day = prog(f, endsOn("día", 23), 23, ease.inOut);
  const meterExit = prog(f, cueEnd("día"), 20, ease.inOut);
  const lanes = prog(f, endsOn("tres", 44, 2), 44, ease.inOut);
  const rollOut = prog(f, endsOn("terminaban", 32), 32, ease.inOut);
  const isolateAt = cue("compra");
  const finalPush = prog(f, endsOn("compra", 32), 32, ease.inOut);
  const numeralExit = prog(f, endsOn("pedía", 32), 32, ease.inOut);
  const prelude = 1 - prog(f, thirdAt - 16, 16, ease.in);
  const formTravel = reveal * 42 - eject * 104;
  const rigTilt = (fan * -17 + lean * 27) * (1 - request) + eject * 22 - lanes * 36 + finalPush * 13;
  const dropAt = cue("cuatro");

  return (
    <>
      <CheckoutHall sweep={sweep} gate={lanes} energy={.35 + shot.luz * .42}
        vanishing={rigTilt * 12 + rollOut * 124} />
      <CheckoutLens x={shot.x * .71 + (fan * 66 - lean * 132) * (1 - reveal) + rollOut * 53 - finalPush * 36}
        y={shot.y * .72 + rollOut * -42 + finalPush * -28 + lean * 27 * (1 - request)}
        scale={shot.escala + lean * .045 * (1 - request) + finalPush * .075}
        roll={shot.giro * .71 + (fan * 8 - lean * 15) * (1 - request) + rollOut * 2.9 - finalPush * 1.4}
        yaw={shot.inclinacion * .75 + (-fan * 27 + lean * 39) * (1 - request) + finalPush * 4} pitch={rigTilt}
        blur={shot.desenfoque * .65} safeTop={520}>
        <CheckoutForm mode="clave" fields={[1, 1]} focus={1} error={1} typing={1} style={{
          left: 79, top: 752, width: 739, opacity: prelude,
          transform: `translate3d(${third * -240}px,${third * 150}px,128px) rotateY(${third * -52}deg)`,
        }} />
        <Shopper id="checkout-third-type" light={.08 + ignite * .92} step={phase * (.94 + fan * .42)}
          pose="buzo" mirrored gesture={lean * .26 + reach * .71} stance={-fan * .31 + lean * .64}
          style={{
            position: "absolute", left: 609 - fan * 43 - lean * 5 + request * 104, top: 880,
            opacity: 1 - eject, transformOrigin: "center 19%",
            transform: `translate3d(${(1 - third) * 202}px,${(1 - third) * 248 + request * 68}px,${41 + ignite * 68 - request * 131}px) rotateY(${19 - fan * 39 + request * 33}deg) scale(${1.1 + lean * .46})`,
            filter: `drop-shadow(0 0 ${13 + ignite * 21}px rgba(255,122,26,${.22 + ignite * .37}))`,
          }} />
        <CheckoutMailTrack light={shot.luz} lift={eject} sink={lanes} sweep={sweep} />
        <CheckoutEnvelope face={firstEnvelope} style={{
          position: "absolute", left: 196 + firstFlight * 382, top: 959 - Math.sin(firstFlight * Math.PI) * 375 + firstLands * 567,
          opacity: firstEnvelope * (1 - firstLands), transformOrigin: "left top",
          transform: `translateZ(${138 - firstFlight * 245}px) rotateX(${-37 * (1 - firstEnvelope)}deg) rotateZ(${firstFlight * 39}deg) scale(${2.6 - firstEnvelope * 1.45 + firstFlight * .18})`,
        }} />
        <LluviaCorreo f={f} launchAt={mailStart} fallOut={lanes} energy={shot.luz} />
        <CompraFinal f={f} dropAt={dropAt} isolateAt={isolateAt} departure={0} enter={lanes} showFigure={false} />
      </CheckoutLens>
      <CheckoutNumeral value={3} size={566} style={{
        top: 620 + shot.y * .29, left: 94 + (1 - fan) * 144 + shot.x * .26,
        opacity: Math.min(1, third) * (1 - numeralExit), transformOrigin: "59% 45%",
        transform: `perspective(1410px) translate3d(${(1 - third) * -243 + numeralExit * -427}px,${(1 - third) * 174 + numeralExit * 54}px,${-132 + third * 172}px) rotateY(${(1 - third) * 59 + numeralExit * 31}deg) rotateZ(${(1 - third) * -23 - fan * 7}deg) scale(${.68 + third * .39 + lean * .043})`,
      }} />
      <CheckoutForm mode="recuperar" fields={[reveal]} focus={0} press={squeeze} fold={fold}
        style={{
          left: 103 + formTravel, top: 703 + shot.y * .27, width: 822,
          opacity: request * (1 - eject), transformOrigin: "62% 70%",
          transform: `perspective(1440px) translate3d(${(1 - request) * 487}px,${(1 - request) * 182 + eject * 460}px,${34 + reveal * 28 - eject * 180}px) rotateY(${(1 - reveal) * 31}deg) rotateX(${eject * 46}deg) rotateZ(${shot.giro * .4}deg)`,
        }} />
      <CheckoutTouch x={804} y={976} reach={reach} squeeze={squeeze} ripple={ripple}
        opacity={reach * (1 - release)} />
      <div style={{
          position: "absolute", left: 67, right: 66, top: 660 + shot.y * .27, textAlign: "center",
          opacity: meter * (1 - meterExit), transformOrigin: "50% 54%",
          transform: `perspective(1520px) translate3d(${(1 - meter) * -163 + meterExit * 53}px,${(1 - meter) * 139 + meterExit * 57}px,${26 + day * 18 - meterExit * 120}px) rotateY(${(1 - meter) * -19 - meterExit * 13}deg) rotateZ(${shot.giro * .23}deg) scale(${.81 + meter * .19 - meterExit * .1})`,
        filter: "drop-shadow(0 13px 16px #0c0504)",
      }}>
        <div style={{ ...bigNum(209), whiteSpace: "nowrap" }}>{CO.format(Math.round(count))}</div>
        <div style={{
          display: "inline-block", marginTop: 9, padding: "4px 12px 8px", color: CE.orange,
          borderBottom: `3px solid ${CE.orange}`, whiteSpace: "nowrap",
          fontFamily: "Inter, system-ui, sans-serif", fontSize: 63, lineHeight: .95,
          fontWeight: 900, letterSpacing: "-.036em", transform: `scaleX(${.87 + day * .13})`,
        }}>AL DÍA</div>
      </div>
      <CompraFigura f={f} dropAt={dropAt} isolateAt={isolateAt} />
    </>
  );
};

Tercero.keep = true;
