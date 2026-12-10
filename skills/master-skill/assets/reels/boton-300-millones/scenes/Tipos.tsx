import type { FC } from "react";
import { useScene } from "../../../src/engine/context";
import { ease, prog, stagger } from "../../../src/engine/moves";
import { BOX_HEIGHT, BOX_WIDTH, ProductBox } from "./objetos/CheckoutCart";
import { CheckoutKeys } from "./objetos/CheckoutKeys";
import { CheckoutHall, CheckoutLens, CheckoutNumeral, CheckoutQueue, Shopper } from "./objetos/CheckoutScenery";
import { CheckoutForm, CheckoutWall } from "./objetos/CheckoutWall";
import { toma } from "./ritmo";

const QUEUE_READY = [1, 1, 1] as const;
const REGISTER_HEIGHT_DELAY = 8;
const ERROR_DURATION = 29;

export const Tipos: FC & { keep?: boolean } = () => {
  const { f, fps, scene, cue, cueEnd, endsOn } = useScene();
  const shot = toma(f, fps, "tipos", cue);
  const phase = (f - scene.from) / fps;
  const sweep = (Math.sin(phase * 2.85 + 1.21) + 1) / 2;
  const firstFrom = Math.max(scene.from - 6, endsOn("Uno", 24));
  const one = prog(f, firstFrom, cue("Uno") - firstFrom, ease.back);
  const walk = prog(f, endsOn("compraba", 39), 39, ease.inOut);
  const focusProduct = prog(f, endsOn("vez", 43), 43, ease.inOut);
  const openForm = prog(f, endsOn("crear", 44), 44, ease.out);
  const split = prog(f, endsOn("producto", 48), 48, ease.inOut);
  const two = prog(f, endsOn("Dos", 32), 32, ease.back);
  const showTwo = prog(f, endsOn("Dos", 14), 14, ease.in);
  const firstLeft = prog(f, endsOn("Dos", 27), 27, ease.inOut);
  const accountFrom = endsOn("tenía", 21);
  const account = prog(f, accountFrom, 21, ease.out);
  const twoLeaves = prog(f, cueEnd("Dos"), accountFrom - cueEnd("Dos"), ease.in);
  const accountFocus = prog(f, endsOn("cuenta", 38, 2), 38, ease.out);
  const firstTryAt = cue("acordaba");
  const passwordMacro = prog(f, endsOn("acordaba", 39), 39, ease.inOut);
  const firstTry = prog(f, firstTryAt - 13, 13, ease.in) * (1 - prog(f, firstTryAt, ERROR_DURATION));
  const lastTry = prog(f, endsOn("clave", 16), 16, ease.in);
  const lastBounce = lastTry * (1 - prog(f, cue("clave"), ERROR_DURATION));
  const quake = Math.sin((f - firstTryAt) * 1.27) * firstTry * 15 +
    Math.sin((f - cue("clave")) * .94) * lastBounce * 18;
  const fields = [0, 1, 2, 3].map((index) => {
    const build = 24 + (3 - index) * REGISTER_HEIGHT_DELAY;
    const from = stagger(endsOn("cuenta", 24 + REGISTER_HEIGHT_DELAY * 3), index, REGISTER_HEIGHT_DELAY);
    return prog(f, from, build - index * 2, ease.out);
  });
  const typing = prog(f, endsOn("acordaba", 34), 34, ease.out) -
    .52 * prog(f, firstTryAt + 6, 16) + .52 * lastTry;
  const productScale = 1.01 + focusProduct * .69 + split * .22;
  const numberOneAway = 1 - (1 - openForm) * (1 - firstLeft);
  const lensHit = (firstTry + lastBounce) * .69;
  const deskTilt = focusProduct * 12 - split * 19 + firstLeft * 11;
  const productAt = cue("compraba");
  const packageBounce = Math.sin((f - productAt) * .27) * prog(f, productAt - 8, 8, ease.in) *
    (1 - prog(f, productAt, 27, ease.out));
  const productSwing = Math.sin(focusProduct * Math.PI) * 18 + packageBounce * 13;

  return (
    <>
      <CheckoutHall sweep={sweep} gate={lensHit} energy={.37 + shot.luz * .43}
        vanishing={deskTilt * 13 + accountFocus * 95} />
      <CheckoutLens x={shot.x * .53 - focusProduct * 41 * (1 - split) + accountFocus * 39 + quake * .61}
        y={36 + shot.y * .61 + quake * .21 + packageBounce * 30}
        scale={shot.escala + focusProduct * .06 * (1 - split) + lastTry * .09}
        roll={shot.giro * .71 + quake * .19 + deskTilt * .23 + productSwing * .33}
        yaw={shot.inclinacion * .62 + split * 11 - accountFocus * 14} pitch={deskTilt}
        blur={shot.desenfoque * .7 + Math.abs(quake) * .085} safeTop={520}>
        <CheckoutWall closed={1} phase={sweep} open={.58 + walk * .42}
          style={{
            transformOrigin: "center 72%", opacity: 1 - walk,
            transform: `translate3d(${walk * -170}px,${108 + walk * 273}px,-124px) rotateY(${walk * -42}deg) rotateX(${walk * 62}deg)`,
          }} />
        <CheckoutQueue arrivals={QUEUE_READY} thirdLight={.05} sweep={sweep} step={phase * 1.1} spread={.27}
          style={{
            opacity: 1 - walk,
            transform: `translate3d(${walk * -541}px,${walk * 69}px,${-68 * walk}px) rotateY(${-19 * walk}deg)`,
          }} />
        <Shopper id="checkout-first-type" light={.76 + focusProduct * .2} step={phase * 1.5}
          pose="chaqueta" gesture={walk * (.65 + .31 * focusProduct) * (1 - openForm * .9)}
          stance={walk * .55 - openForm * .86}
          style={{
            position: "absolute", left: 99, top: 894, opacity: walk * (1 - firstLeft),
            transform: `translate3d(${36 - split * 209}px,${walk * -65 + openForm * 115}px,${54 + walk * 28}px) scale(${1.09 + focusProduct * .17}) rotateY(${-9 + walk * 24}deg)`,
          }} />
        <ProductBox style={{
          position: "absolute", left: 515 + split * 92, top: 960 + (1 - walk) * 230 - focusProduct * 146 + split * 88,
          width: BOX_WIDTH * productScale, height: BOX_HEIGHT * productScale,
          opacity: walk * (1 - firstLeft), transformOrigin: "left center",
          transform: `translate3d(${(1 - walk) * 171 + firstLeft * 590 - productSwing * 3}px,${-productSwing * 5}px,${120 - split * 76 + productSwing * 5}px) rotateZ(${-15 * (1 - walk) + split * 7 - productSwing * .42}deg) rotateY(${split * -11 + productSwing * 1.24}deg)`,
          filter: `drop-shadow(0 32px 24px #0c0504ac) drop-shadow(0 0 ${14 + focusProduct * 18}px #ff773b5c)`,
        }} />
        <Shopper id="checkout-second-type" light={.85 - lastTry * .35} step={phase * 1.3}
          pose="camisa" mirrored gesture={accountFocus * .68 * (1 - lastTry * .42)}
          phone={account * (1 - passwordMacro)} stance={accountFocus * .51 - lastTry * .71}
          style={{
            position: "absolute", left: 581, top: 865, opacity: account * (1 - lastTry * .55),
            transform: `translate3d(${(1 - account) * 517 + accountFocus * 128}px,${lastTry * 116}px,50px) rotateY(${52 * (1 - account) - accountFocus * 10}deg) scale(1.04)`,
          }} />
      </CheckoutLens>
      <CheckoutNumeral value={1} size={570} style={{
        top: 615 + shot.y * .22, left: 2 + walk * 109 + shot.x * .24,
        opacity: Math.min(1, one) * (1 - numberOneAway), transformOrigin: "center 68%",
        transform: `perspective(1450px) translate3d(${-42 * (1 - one)}px,${295 * (1 - one) + numberOneAway * 118}px,${27 + walk * 39}px) rotateX(${-67 * (1 - one) + numberOneAway * 66}deg) rotateZ(${-8 + walk * 6}deg) scale(${1.03 + focusProduct * .10})`,
      }} />
      <CheckoutForm mode="registro" fields={fields} focus={2}
        style={{
          left: 87 - split * 22 + shot.x * .13, top: 701 + split * 68 + shot.y * .16, width: 909 - split * 400,
          opacity: openForm * (1 - firstLeft), transformOrigin: "left center",
          transform: `perspective(1320px) translate3d(${(1 - openForm) * 88 - firstLeft * 500}px,${(1 - openForm) * 71 + firstLeft * 90}px,22px) rotateY(${-19 * (1 - openForm) - split * 5 - firstLeft * 61}deg) rotateZ(${shot.giro * .34 + split * 1.5}deg)`,
        }} />
      <CheckoutNumeral value={2} size={578} style={{
        top: 616 + shot.y * .2, left: 225 + shot.x * .27,
        opacity: showTwo * (1 - prog(f, accountFrom - 4, 4)), transformOrigin: "center 60%",
        transform: `perspective(1480px) translate3d(${(1 - two) * 641 - twoLeaves * 488}px,${twoLeaves * 249}px,${50 - twoLeaves * 193}px) rotateY(${(1 - two) * 83 - twoLeaves * 72}deg) rotateZ(${(1 - two) * 21 - twoLeaves * 32}deg) scale(${1.04 + .18 * two})`,
      }} />
      <CheckoutKeys visibility={accountFocus} macro={passwordMacro} phase={phase}
        typing={typing} error={Math.max(firstTry, lastTry)} />
      <CheckoutForm mode="clave" fields={[account * (1 - passwordMacro * .47), accountFocus]} typing={typing} focus={1}
        error={Math.max(firstTry, lastTry)} style={{
          left: 95 - accountFocus * 12 + shot.x * .21, top: 733 + accountFocus * 24 + shot.y * .29 + passwordMacro * 57,
          width: 885 - accountFocus * 58, opacity: account, transformOrigin: "42% 66%",
          transform: `perspective(1280px) translate3d(${254 * (1 - account) + quake}px,${117 * (1 - account)}px,${37 + lastTry * 31}px) rotateY(${(1 - account) * 58 - accountFocus * 5 + passwordMacro * 13}deg) rotateZ(${shot.giro * .43 + quake * .15 - passwordMacro * 6}deg) scale(${1 + lastTry * .06 + passwordMacro * .07})`,
        }} />
    </>
  );
};

Tipos.keep = true;
