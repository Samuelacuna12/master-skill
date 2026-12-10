# Producir un reel animado

**Claude es el cerebro** (investigación, guion, voz, estructura, control y render). **ChatGPT construye** las escenas en código con Codex. Motor: Keyframes / Full Visual (Remotion, 1080×1920, 60 fps). Es de pago y cada quien usa su copia; sin ella, usa `hyperframes` o `remotion-best-practices` con estas mismas reglas.

## Pasos
1. **Pregunta** objetivo y público.
2. **Guion** aprobado ([guiones](guiones.md)).
3. **Voz.** ElevenLabs con la voz que elija la persona (referencia: «Fernando Martínez - Rapid, Persuasive», Eleven v4). El plan Starter usa `mp3_44100_128`; 192 kbps exige Creator. Gratis y local: VoiceStudio con Kokoro en español. Revisa la licencia de cada voz antes de un uso comercial. Transcribe cada toma y compárala con el guion. Ritmo: 3,3 a 3,5 palabras por segundo.
4. **Indicación del reel** (`INDICACION.md`): objeto hilo, hechos y límites, y una tabla Escena / Palabra / Plano / Qué pasa / Texto, con unos 30 planos por minuto.
5. **Producción** con `scripts/reels/producir.sh` ([cómo montarlo](../scripts/reels/README.md)). Entrégale [ESTRUCTURA](../scripts/reels/ESTRUCTURA.md): es el contrato completo.
6. **Muestra** una hoja con un cuadro por segundo en cada vuelta, con lo mejor y lo flojo.
7. **Sonido y entrega**: MP4 con efectos bajo la voz.

## Lo que más cambió la calidad
- **Nunca medio segundo quieto.** En cada segundo: la cámara viaja, el objeto principal hace algo y algo más reacciona. Golpe fuerte cada 2 o 3 segundos.
- **Llenar la pantalla.** Objetos al 85-130 % del ancho que se salen por los bordes. El error típico es todo pequeño, oscuro y centrado.
- **Variar el encuadre** cada segundo. Nada repetido.
- **Todo cae en su palabra**, imagen y sonido.
- **Un objeto hilo** que se transforma; sin cortes entre tarjetas.
- **El último cuadro es igual al primero.**
- Personas con cara y gestos, o un primer plano de la mano. Nunca muñecos.
- Números gigantes que no tapen los subtítulos.
- Look de referencia: negro cálido `#0C0A09`, naranja `#FF7A1A` como único acento, rojo solo para pérdidas.

## Canal con ChatGPT
`codex exec -s workspace-write --skip-git-repo-check -C <carpeta del reel>`, con el CLI que viene en ChatGPT.app. El MCP de ChatGPT solo devuelve texto, no sirve para construir. Chrome no abre dentro de ese entorno: Claude renderiza y le devuelve los cuadros. Trabaja dentro de la carpeta del reel, sin acceso a claves. El Mac debe quedar prendido.

## Si falla
- whisper.cpp no compila → `voicestudio transcribe <archivo> --language es`.
- Falta numpy → `uv run -q --no-project --with numpy python ...`.
- Voz lenta → `atempo` uniforme (1.05) y escala los tiempos igual.
- Error 402 de ElevenLabs → el plan gratis no permite voces de la biblioteca.
