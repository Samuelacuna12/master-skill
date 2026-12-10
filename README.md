# Master Skill

El estudio de contenido de Samuel Acuña, listo para instalar en otro Claude: guiones que retienen, reels animados, edición, voz, sonido, conectores y ahorro de tokens.

## Instalar

Pégale esto a Claude Code:

> Clona https://github.com/Samuelacuna12/master-skill, corre `bash instalar.sh` y despliega todo siguiendo `skills/master-skill/references/despliegue.md`. Hazlo tú y pregúntame solo lo que necesites de mí.

O en la terminal:

```bash
git clone https://github.com/Samuelacuna12/master-skill.git && cd master-skill && bash instalar.sh
```

Tarda varios minutos. No usa contraseña de administrador ni reemplaza lo que ya tengas. Probado en Mac con Apple Silicon.

## Qué queda listo

| Parte | Contenido |
|---|---|
| Guiones y naming | El método, los ganchos y las reglas |
| Video | Editor Pro, HyperFrames, Remotion, Reanimate, Video Shotcraft, Kinetic Reel, Motion B-roll, Lemo Opuscar y tres de animación |
| Sonido | Earshot, Real Sound, Real SFX y 21 efectos |
| Línea de reels | Claude dirige, ChatGPT construye, un control revisa, más tres reels con su código como plantilla |
| Conectores | ChatGPT, Meta Ads, SkillSpector y Playwright, en `~/Estudio-IA` |
| Ahorro | MarkItDown, RTK, Graphify y Ponytail |

## Qué pones tú

- **Para los reels estilo Full Visual:** tu copia de [Keyframes](https://getkeyframes.com) (de pago), ElevenLabs para la voz y ChatGPT.app con tu sesión. Sin eso, los videos se hacen con HyperFrames.
- **Opcional:** clave de OpenAI y token de Meta Ads.

Para ver qué te falta:

```bash
bash ~/.claude/skills/master-skill/scripts/revisar.sh
```

## Probar

«Hazme un guion viral para tiendas online» · «Produce este reel» · «Edita este video como esta referencia» · «¿Qué me falta instalar?»

## Créditos

`master-video-editor-pro` incluye [Reanimate](https://github.com/NiazMorshed2007/reanimate) (MIT), datos de world-atlas y la fuente Helvetiker, con sus licencias. Lo demás se descarga de sus autores, con sus propias licencias: revísalas antes de un uso comercial.
