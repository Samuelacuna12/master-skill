# Despliegue en un Claude nuevo

Cuando pidan instalar o «desplegar todo», hazlo tú y pregunta solo lo que únicamente la persona puede hacer.

1. Corre `bash instalar.sh` desde el repositorio clonado. Tarda varios minutos. Se puede repetir: no pisa nada.
2. Corre `bash ~/.claude/skills/master-skill/scripts/revisar.sh`. Arregla lo que marque FALTA.
3. **Reels estilo Full Visual:** si no hay carpeta Keyframes, pide el zip del pack comprado, descomprímelo en Documentos, sigue su `SETUP.md` y corre de nuevo `instalar.sh`: conecta la línea de producción, los 21 sonidos y tres reels de plantilla. Mientras tanto, usa `hyperframes`, que es gratis.
4. Pide, de a uno y explicando para qué sirve:
   - **ElevenLabs** (voz): se pone con el paso de voz de Keyframes.
   - **ChatGPT.app** con sesión iniciada: construye los reels. No lo reemplaza la API.
   - Opcionales: `OPENAI_API_KEY` en `~/Estudio-IA/chatgpt-mcp/.env`; `PIPEBOARD_API_TOKEN` en `~/Estudio-IA/meta-ads.env`; conectores Firecrawl y Shopify.
   La persona escribe las claves en el archivo. Nunca en el chat.
5. Pide abrir una sesión nueva en `~/Estudio-IA` y aprobar los servidores.
6. **Muestra qué puede hacer** con una prueba real: pregunta objetivo y público y entrega un guion con tres aperturas. Si Keyframes está listo, ofrece producir una plantilla.

## Producir una plantilla
Reels: `regla-5-minutos`, `boton-300-millones` y `producto-senuelo`. Traen guion, escenas y sonidos, sin la voz. Desde `<Keyframes>/engine/full-visual`:
```bash
export PATH="$HOME/Documents/Keyframes/.keyframes/bin:$PATH"
node ../../scripts/py.mjs scripts/voice.py regla-5-minutos
node ../../scripts/py.mjs scripts/tighten.py regla-5-minutos --cap 0.2
node ../../scripts/py.mjs scripts/align.py regla-5-minutos
node render.mjs regla-5-minutos --out salida.mp4
uv run -q --no-project --with numpy python reels/_control/mezclar.py regla-5-minutos salida.mp4
```
Generar la voz gasta créditos: avisa antes. En ElevenLabs, agrega la voz de `reel.json` a «Mis voces» o cambia su `id`. Los movimientos siguen las palabras, así que se acomodan a la voz nueva. `producto-senuelo` es una versión en revisión.
