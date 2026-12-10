# Instalación y conectores

`bash instalar.sh`, en la raíz del repositorio, instala todo; con `--solo-skills`, solo las dos propias. Nunca reemplaza lo existente. Pasos: [despliegue](despliegue.md).

## Qué hay
| Pieza | Para qué | Origen |
|---|---|---|
| MarkItDown | Documentos a texto | github.com/microsoft/markitdown |
| RTK | Recorta salidas de terminal | github.com/rtk-ai/rtk |
| SkillSpector | Revisa skills antes de instalarlas | github.com/NVIDIA/SkillSpector |
| Earshot y Real Sound | Sonido | github.com/Leonxlnx/earshot |
| Graphify | Mapa de conocimiento | github.com/Graphify-Labs/graphify |
| Ponytail | Código mínimo | github.com/DietrichGebert/ponytail |
| Lemo Opuscar | Estilos de animación | github.com/lemomo-ai/lemo-opuscar |
| Real SFX | Efectos reales (sin licencia publicada) | github.com/Clipwing/skills |
| Meta Ads MCP | Leer y crear anuncios | github.com/pipeboard-co/meta-ads-mcp |
| Keyframes / Full Visual | Motor de reels, de pago | getkeyframes.com |
| VoiceStudio, ElevenLabs | Voz | Cada quien con su cuenta |

Evita ECC si no programas: agrega cientos de skills. FreeLLMAPI sobra si ya tienes Claude y OpenAI.

## Conectores (MCP)
El instalador crea `~/Estudio-IA/.mcp.json` con ChatGPT, Meta Ads, SkillSpector y Playwright. Se activan al abrir una sesión en esa carpeta y aprobarlos.

- **ChatGPT**: la API de OpenAI se paga aparte del plan y no lee el historial de chats. Clave en `~/Estudio-IA/chatgpt-mcp/.env`.
- **Meta Ads**: token de pipeboard.co en `~/Estudio-IA/meta-ads.env`.

Desde el catálogo de Claude, con clic en Conectar: Firecrawl (investigar webs), Shopify y PostHog, solo si los usa.

## Problemas conocidos
- Herramienta "no encontrada": agrega `~/.local/bin` al PATH.
- El antivirus da falsos positivos con pruebas y protecciones: lee el hallazgo antes de decidir.
