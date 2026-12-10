# Línea de producción de reels

Requiere macOS, tu propia copia de [Keyframes / Full Visual](https://getkeyframes.com) (de pago, no se incluye), ChatGPT.app con sesión iniciada y `uv`.

1. `instalar.sh` copia estos archivos a `<Keyframes>/engine/full-visual/reels/_control/`.
2. También llena `_control/sfx/` con 21 sonidos de `media-use` y `video-shotcraft` (`sonidos.sh`).
3. Pon los cuadros de tu referencia visual en `reels/<slug>/assets/refs/estilo-hotspot/`.
4. Deja en `reels/<slug>/` el guion, la voz, `caption.txt`, `words.json`, `reel.json`, `INDICACION.md` y `scenes/index.tsx`.
5. `bash producir.sh <slug>`. Variables opcionales: `KEYFRAMES_DIR`, `CODEX_BIN`.

ChatGPT construye → control de código → Claude renderiza cuadros → ChatGPT corrige (2 vueltas) → video → mezcla de sonido. Tarda cerca de una hora por reel. `control.py` exige fondo negro cálido y naranja: cambia esa regla si tu estilo es otro.
