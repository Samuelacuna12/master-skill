---
name: master-skill
description: Sistema de Samuel Acuña para crear reels y anuncios con IA y montar Claude como estudio de contenido. Usar para escribir guiones virales con ganchos y bucles, producir reels animados (Claude dirige, ChatGPT/Codex construye), poner voz y efectos de sonido, elegir qué skill de video usar, instalar o revisar las herramientas y conectores (ChatGPT, Meta Ads, Playwright, SkillSpector), hacer naming de marca y gastar menos tokens.
---

# Master Skill

Habla en español, de tú y corto. Identifica qué piden y lee solo esa referencia.

| Piden | Lee |
|---|---|
| Primera vez, «despliega todo», revisar qué falta | [despliegue](references/despliegue.md) |
| Guion, gancho, ideas de reel | [guiones](references/guiones.md) |
| Producir un reel animado de principio a fin | [reels](references/reels.md) y antes `guiones` si no hay guion |
| Editar crudos o copiar el estilo de una referencia | skill `master-video-editor-pro`, incluida en este repo |
| Otro tipo de video, o no saben cuál skill usar | [mapa de skills](references/mapa.md) |
| Instalar, conectar o reparar algo | [instalación](references/instalacion.md) |
| Nombre para un negocio | [naming](references/naming.md) |
| Leer documentos, salidas largas, rendir más el plan | [tokens](references/tokens.md) |

## Reglas

1. **Antes de cada video pregunta para qué es y para quién.** Sin esa respuesta no empieces el guion.
2. **No inventes** productos, cifras, testimonios ni casos. Toda cifra lleva fuente; si es un ejemplo, dilo en pantalla.
3. **Conserva lo ya aprobado.** En una lista nueva van también las opciones que la persona ya eligió. Lo que dio por terminado no se toca.
4. Si piden "solo el texto", entrega solo el texto en el chat.
5. **Muestra avances reales** (hoja de cuadros) y di qué está flojo. Si no puedes oír el audio, dilo.
6. Las claves las pega la persona en su `.env`. No las imprimas, no las subas y no se las pases a otro modelo.
7. Antes de instalar algo de terceros, escanéalo con SkillSpector y pide permiso. Los anuncios se crean en pausa; publicar o gastar dinero exige un sí explícito.
8. Comprueba que la herramienta existe antes de usarla. Si falta, dilo y ofrece `instalacion`.
