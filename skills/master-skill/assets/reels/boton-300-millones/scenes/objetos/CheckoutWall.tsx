import type { CSSProperties, ReactNode } from "react";
import { CE, cardShadow } from "../CeKit";

const WALL_WIDTH = 1220;
const WALL_HEIGHT = 1120;
const WALL_TOP = 524;
const WALL_TRAVEL = 1690;
const PAPER_INK = "#291c15";
const PAPER_LINE = "#c8aa94";
const PAPER_BRIGHT = "#fff2e2";
const METAL_LINE = "#a88267";
const FASTENERS = [21, 45, 69, 93] as const;

const fill: CSSProperties = { position: "absolute", inset: 0 };

type WallProps = {
  closed: number;
  open?: number;
  phase: number;
  children?: ReactNode;
  style?: CSSProperties;
};

export function CheckoutWall({ closed, open = 0, phase, children, style }: WallProps) {
  const bronze = `linear-gradient(165deg, #9b7258 0%, #3b2a21 9%, ${CE.bg} 30%, #38261d 72%, #8b5334 100%)`;
  return (
    <div style={{
      position: "absolute", left: -70, top: WALL_TOP, width: WALL_WIDTH, height: WALL_HEIGHT,
      transform: `translateY(${-(1 - closed) * WALL_TRAVEL}px)`, transformStyle: "preserve-3d",
      boxSizing: "border-box", pointerEvents: "none", ...style,
    }}>
      {[-1, 1].map((side) => (
        <div key={side} style={{
          position: "absolute", top: 0, width: "50.3%", height: "100%",
          left: side < 0 ? 0 : "49.7%",
          border: `4px solid ${METAL_LINE}`, boxSizing: "border-box",
          borderRadius: side < 0 ? "42px 2px 3px 32px" : "2px 42px 32px 3px",
          transform: `translateX(${side * open * WALL_WIDTH * .58}px) rotateY(${side * open * -22}deg)`,
          transformOrigin: side < 0 ? "left center" : "right center",
          background: bronze, boxShadow: "0 90px 110px #000a, inset 0 1px 14px #fff3",
        }}>
          <div style={{
            ...fill, opacity: .56,
            background: "repeating-linear-gradient(0deg, #0004 0 3px, transparent 3px 24px), repeating-linear-gradient(90deg, transparent 0 155px, #0004 156px 160px)",
          }} />
          <div style={{
            ...fill, inset: "11px 11px auto", height: 132, borderRadius: "28px 28px 14px 14px",
            background: `repeating-linear-gradient(0deg, #765d4411 0 1px, transparent 1.3px 4px), linear-gradient(173deg, ${PAPER_BRIGHT}, ${CE.paper} 71%, #a77a5c 100%)`,
            boxShadow: "inset 0 3px 8px #fff7, 0 15px 28px #0009",
          }}>
            {FASTENERS.map((top) => (
              <div key={top} style={{
                position: "absolute", top, left: side < 0 ? 38 : "auto", right: side < 0 ? "auto" : 38,
                height: 11, width: 53, borderRadius: 7, borderBottom: "2px solid #fff8",
                background: "linear-gradient(90deg,#6c4b35,#bd9675 65%,#94775c)", boxShadow: "inset 0 3px 4px #1008058a",
              }} />
            ))}
          </div>
          <div style={{
            position: "absolute", left: 0, right: 0, top: 139, height: 4,
            background: CE.orange, boxShadow: `0 0 25px ${CE.orange}, 0 11px 53px ${CE.orangeDeep}`,
            opacity: .64 + .36 * phase,
          }} />
          <div style={{
            position: "absolute", bottom: 50, left: 26, right: 26, height: 34, borderRadius: 8,
            background: `repeating-linear-gradient(-51deg, #503323 0 9px, #e28b4c 10px 17px, #553323 18px 26px)`,
            border: "2px solid #8d6246", opacity: .68,
          }} />
        </div>
      ))}
      <div style={{
        position: "absolute", inset: "164px 105px 70px", overflow: "hidden",
        borderRadius: 27, border: "4px solid #9b6c4b", boxSizing: "border-box",
        boxShadow: "inset 0 18px 44px #000, 0 14px 24px #0008",
        background: `radial-gradient(ellipse at 60% 100%, #6b321b 0%, ${CE.bg} 75%)`,
        opacity: 1 - open,
      }}>
        <div style={{
          ...fill, left: phase * 1080 - 640, right: undefined, width: 450,
          background: "linear-gradient(104deg, transparent 34%, #ffa76324 47%, transparent 59%)",
        }} />
        {children}
      </div>
    </div>
  );
}

type FormProps = {
  fields: readonly number[];
  mode: "registro" | "clave" | "recuperar";
  focus?: number;
  error?: number;
  typing?: number;
  press?: number;
  fold?: number;
  style?: CSSProperties;
};

const fieldLabels: Record<FormProps["mode"], readonly string[]> = {
  registro: ["Nombre", "Correo", "Clave", "Confirmar clave"],
  clave: ["Correo", "Clave"],
  recuperar: ["Correo"],
};

const headlines: Record<FormProps["mode"], string> = {
  registro: "Crear una cuenta",
  clave: "Inicia sesión",
  recuperar: "Recuperar clave",
};

export function CheckoutForm({ fields, mode, focus = 0, error = 0, typing = 0, press = 0, fold = 0, style }: FormProps) {
  return (
    <div style={{
      position: "absolute", left: 60, top: 700, width: 894, padding: "34px 40px 42px",
      boxSizing: "border-box", borderRadius: 30, overflow: "hidden",
      background: `linear-gradient(165deg, ${PAPER_BRIGHT}, ${CE.paper} 53%, #e0c3a8)`,
      color: PAPER_INK, border: "3px solid #fff3e6", boxShadow: `${cardShadow}, 0 34px 95px #070505`,
      fontFamily: "Inter, system-ui, sans-serif", ...style,
    }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        paddingBottom: 23, marginBottom: 18, gap: 22, borderBottom: `2px solid ${PAPER_LINE}`,
      }}>
        <span style={{ fontSize: 47, lineHeight: 1.04, letterSpacing: "-.05em", fontWeight: 850 }}>
          {headlines[mode]}
        </span>
        <span style={{
          width: 58, height: 55, flex: "0 0 58px", display: "grid", placeItems: "center",
          borderRadius: 15, border: `2px solid ${PAPER_LINE}`, background: "#eddbc6",
        }}>
          <svg width="28" height="30" viewBox="0 0 28 30" fill="none">
            <path d="M7 13V9a7 7 0 0 1 14 0v4m-9 9 4-5M4 13h20v15H4z" stroke={PAPER_INK} strokeWidth="2.3" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      {fields.map((amount, index) => {
        const label = fieldLabels[mode][index];
        const isPassword = label === "Clave" || label === "Confirmar clave";
        const isError = isPassword ? error : 0;
        return (
          <div key={label} style={{
            height: 93 * amount, opacity: amount, overflow: "hidden", marginBottom: 10 * amount,
            transform: `translate(${(1 - amount) * 36}px, ${(1 - amount) * -18}px)`,
          }}>
            <div style={{
              height: 77, boxSizing: "border-box", borderRadius: 14, padding: "0 19px",
              border: `2px solid ${isError > 0 ? CE.loss : index === focus ? CE.orangeDeep : PAPER_LINE}`,
              boxShadow: `0 0 0 ${7 * isError}px rgba(240,68,58,${.24 * isError}), inset 0 3px 12px #916b5322`,
              background: isError > 0 ? "#ffe6dc" : "#fff9f1", fontSize: 30, fontWeight: 700,
              display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              {isError > .23 ? "Clave incorrecta" : label}
              {isPassword && typing > 0 ? (
                <span style={{ display: "flex", gap: 10 }} aria-hidden>
                  {Array.from({ length: 8 }, (_, i) => (
                    <i key={i} style={{
                      width: 10, height: 10, borderRadius: "50%", background: PAPER_INK,
                      opacity: Math.max(0, Math.min(1, typing * 9 - i)),
                    }} />
                  ))}
                </span>
              ) : null}
            </div>
          </div>
        );
      })}
      {mode === "recuperar" ? (
        <div style={{
          height: 81, borderRadius: 15 + fold * 13, boxSizing: "border-box", padding: "15px 26px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: `linear-gradient(160deg, #ffc18a, ${CE.orange})`, border: "2px solid #e76516",
          fontSize: 36, fontWeight: 850,
          transform: `perspective(660px) translateY(${press * 7 - fold * 44}px) rotateX(${fold * -82}deg) scale(${1 - press * .044 - fold * .36})`,
          transformOrigin: "center top",
          boxShadow: `0 ${8 * (1 - press)}px 0 #763415, 0 22px 34px #98614854`,
        }}>
          ¿Olvidaste tu clave?
          <svg aria-hidden width="42" height="32" viewBox="0 0 42 32" fill="none">
            <path d="M4 16h32M24 4l13 12-13 12" stroke={PAPER_INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ) : null}
    </div>
  );
}

export function CheckoutTouch({ x, y, reach, squeeze, ripple, opacity }: {
  x: number;
  y: number;
  reach: number;
  squeeze: number;
  ripple: number;
  opacity: number;
}) {
  return (
    <div aria-hidden style={{ position: "absolute", left: x, top: y, zIndex: 2, opacity }}>
      <div style={{
        position: "absolute", left: -21, top: -21, width: 42, height: 42, borderRadius: "50%",
        opacity: (1 - ripple) * squeeze, border: "3px solid #ffdfbd",
        transform: `scale(${.8 + ripple * 3.8})`, boxShadow: `0 0 27px ${CE.orange}`,
      }} />
      <svg width="307" height="365" viewBox="0 0 307 365" style={{
        position: "absolute", left: -5, top: -3, overflow: "visible",
        transformOrigin: "10px 8px",
        transform: `translate(${(1 - reach) * 240}px,${(1 - reach) * 120}px) rotate(${(1 - reach) * 28 - squeeze * 4}deg) scale(${.92 + reach * .08 - squeeze * .067})`,
        filter: "drop-shadow(16px 20px 21px #1c0b06bd)",
      }}>
        <defs>
          <linearGradient id="checkout-recovery-finger" x2=".82" y2="1">
            <stop stopColor="#ffebd5" />
            <stop offset=".28" stopColor="#e8b28c" />
            <stop offset=".65" stopColor="#9c624a" />
            <stop offset="1" stopColor="#6b392c" />
          </linearGradient>
        </defs>
        <path d="M303 354c-94-5-159-25-194-68-25-33-40-70-42-105-2-22-14-53-32-78L10 67
          C-14 30-1 1 23 3c17 1 24 13 35 28l49 60 25 43 19 29
          c11-25 33-28 51-6 19-17 39-10 47 10 18-9 35 2 42 21l14 42Z"
          fill="url(#checkout-recovery-finger)" stroke="#c99574" strokeWidth="3.2" />
        <path d="M13 19c6-12 21-11 33 5l23 30-25 16-24-27c-7-8-11-15-7-24Z"
          fill="#f5d1ba" stroke="#fff2df" strokeWidth="2" />
        <path d="M55 57c29 37 48 61 64 94 10 20 18 49 29 65m57-42 15 37m29-29 11 25m-129 66c40 41 111 64 171 65"
          stroke="#81402b" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".53" />
        <path d="m29 63 14-9m24 55 21-11m9 66 15-6" stroke="#ffdfc0" strokeWidth="3" opacity=".58" strokeLinecap="round" />
      </svg>
    </div>
  );
}
