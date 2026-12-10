import type { FC } from "react";
import { useScene } from "../../../src/engine/context";
import { ease, prog, stagger } from "../../../src/engine/moves";
import { CART_HEIGHT, CART_WIDTH, CheckoutCart } from "./objetos/CheckoutCart";
import { CheckoutHall, CheckoutLens, CheckoutQueue, Shopper } from "./objetos/CheckoutScenery";
import { CheckoutSlip } from "./objetos/CheckoutSlip";
import { CheckoutForm, CheckoutWall } from "./objetos/CheckoutWall";
import { toma } from "./ritmo";

const CART_FULL = 1.68;
const WALL_IMPACT = 34;
const FINGER_IMPACT = 12;
const CONTACT_RELEASE = 26;

export const Pantalla: FC & { keep?: boolean } = () => {
  const { f, fps, scene, cue, cueEnd, endsOn } = useScene();
  const shot = toma(f, fps, "pantalla", cue);
  const phase = (f - scene.from) / fps;
  const sweep = (Math.sin(phase * 2.8 - .6) + 1) / 2;
  const unmask = prog(f, endsOn("pasaba", 38), 38, ease.inOut);
  const cartEntry = prog(f, endsOn("cliente", 49), 49, ease.out);
  const addFirst = prog(f, endsOn("llenaba", 23), 23, ease.back);
  const addSecond = prog(f, endsOn("carrito", 24), 24, ease.back);
  const cartShown = prog(f, endsOn("carrito", 32), 32, ease.out);
  const payPush = prog(f, endsOn("pagar", FINGER_IMPACT), FINGER_IMPACT, ease.inOut);
  const press = payPush * (1 - prog(f, cue("pagar"), CONTACT_RELEASE, ease.out));
  const payPull = prog(f, endsOn("pagar", 32), 32, ease.inOut);
  const track = prog(f, endsOn("salía", 37), 37, ease.inOut);
  const wallAt = cue("pantalla");
  const closure = prog(f, endsOn("pantalla", WALL_IMPACT), WALL_IMPACT, ease.in);
  const impact = prog(f, wallAt - 8, 8, ease.in) * (1 - prog(f, wallAt, 23));
  const rebound = Math.sin((f - wallAt) * .47) * impact * .017;
  const formReveal = prog(f, endsOn("inicia", 30), 30, ease.out);
  const formFocus = prog(f, endsOn("sesión", 22), 22, ease.inOut);
  const unlock = prog(f, endsOn("regístrate", 31), 31, ease.inOut);
  const wallSide = prog(f, endsOn("Ahí", 31), 52, ease.inOut);
  const crowdAt = endsOn("tres", 31);
  const arrivals = [0, 1, 2].map((i) =>
    prog(f, stagger(crowdAt - 18, i, 9), 50, ease.back),
  );
  const spread = prog(f, endsOn("clientes", 40), 40, ease.inOut);
  const third = prog(f, endsOn("tercero", 37), 37, ease.inOut);
  const suspense = prog(f, endsOn("nadie", 42), 42, ease.inOut);
  const blackout = prog(f, endsOn("cuenta", 14), 14, ease.in);
  const aisle = prog(f, endsOn("tres", 48), 48, ease.inOut) * (1 - spread);
  const disperse = third * (.38 + suspense * .57);
  const cartVelocity = cartEntry * 2 + 2 * payPull + phase * .34 * (1 - closure);
  const showCart = cartEntry * (1 - closure);
  const cartScale = CART_FULL + cartShown * .24 + payPull * .39 - track * .19;
  const cartAngle = -11 * (1 - cartShown) + payPull * 19 - track * 8;

  return (
    <>
      <CheckoutHall sweep={sweep} gate={press + impact} energy={.37 + shot.luz * .46}
        vanishing={cartAngle * 10 - wallSide * 133 + aisle * 228 + third * 150} />
      <CheckoutLens x={shot.x * .65 + aisle * 72 - third * 101 + suspense * 74}
        y={19 + shot.y * .69 + impact * 35 - aisle * 115 + third * 26}
        scale={shot.escala - cartShown * .035 + aisle * .13 + third * .15 - suspense * .09}
        roll={shot.giro * .62 - impact * 1.8 - aisle * 13 + spread * 8 - third * 9}
        yaw={shot.inclinacion * .54 + cartAngle * .61 - aisle * 27 + spread * 14 + third * 11}
        pitch={8 * (1 - unmask) - payPull * 11 + closure * 17 + aisle * 16 - spread * 21 + suspense * 8}
        blur={shot.desenfoque * .62 + impact * 2.5} safeTop={520}>
        <CheckoutSlip contents={cartShown} pressing={press} sweep={sweep} style={{
          transform: `translateY(${324 * (1 - unmask) + closure * 890}px) translateZ(${-65 + payPull * 25}px) rotateX(${19 * (1 - unmask) + 42 * closure}deg) rotateY(${-13 * (1 - unmask)}deg)`,
          opacity: 1 - Math.min(1, closure), filter: `blur(${impact * 4}px)`,
        }} />
        <Shopper id="checkout-cart-client" light={.79} step={phase * 1.35} pose="chaqueta"
          gesture={cartEntry * (.79 + press * .18)}
          style={{
            position: "absolute", left: -163, top: 786, opacity: showCart * (1 - payPull * .81),
            transform: `translate3d(${(1 - cartEntry) * -245 + payPull * -53}px,${closure * 112}px,64px) rotateY(${22 + closure * 35}deg) scale(1.18)`,
          }} />
        <CheckoutCart id="checkout-main-cart" labels
          boxes={[Math.min(1, addFirst), Math.min(1, addSecond)]} travel={cartVelocity}
          tilt={-5 + Math.sin(phase * 5.3) * 1.4 + press * 10 - impact * 36}
          style={{
            position: "absolute", left: -53 - cartShown * 105 + (1 - cartEntry) * 702,
            top: 926 - cartShown * 86 - payPull * 35 + closure * 430,
            width: CART_WIDTH * cartScale, height: CART_HEIGHT * cartScale, opacity: showCart,
            transform: `translateZ(${94 + 106 * payPull}px) rotateY(${5 + 16 * (1 - cartEntry) + cartAngle}deg)`,
            filter: "drop-shadow(4px 15px 18px #22110db9)",
          }}
        />
        <CheckoutWall closed={closure + rebound} phase={sweep} open={wallSide * .58 + spread * .24}
          style={{ opacity: 1 - disperse * .62 }} />
        <CheckoutForm mode="clave" fields={[formFocus, 0]} typing={0} style={{
          left: 127, top: 746, width: 826,
          opacity: formReveal * (1 - wallSide),
          transform: `translate3d(${48 * (1 - formReveal)}px,${144 * (1 - formReveal) - unlock * 54}px,18px) rotateY(${-18 * (1 - formReveal)}deg)`,
        }} />
        <CheckoutQueue arrivals={arrivals} thirdLight={.94 - blackout * .89} sweep={sweep}
          step={(f - cueEnd("regístrate")) / (fps * .82)} spread={spread * .53}
          depart={disperse} focusThird={third * (.43 + blackout * .27)}
          style={{ transform: `translateX(${55 * aisle - third * 35}px) rotateY(${suspense * -11}deg)` }} />
      </CheckoutLens>
    </>
  );
};

Pantalla.keep = true;
