# Cuestionario de primera activación

Leer primero mensaje, archivos, referencias y perfil. No preguntar datos respondidos ni entrevistar al creador de la skill sobre un proyecto inexistente. Usar el idioma del cliente. Agrupar preguntas faltantes en dos o tres bloques breves; aceptar respuestas libres y opciones. Continuar análisis independiente mientras llegan respuestas.

## Preguntas al cliente

Empieza por **tipo de video y objetivo**, **referencia y grado de fidelidad** y **crudo o proyecto disponible**. Pregunta por las demás decisiones sólo si afectan el resultado y siguen abiertas. Los siguientes puntos son un banco para agrupar lo necesario, no una entrevista fija.

1. **¿Qué video quieres y para quién?** Reel personal, anuncio, educativo, producto, remodelaciones, estética u otro; objetivo y acción final.
2. **¿Qué referencia seguimos y qué quieres copiar?** Archivo/enlace; ritmo, animaciones, fuentes, colores y composición. ¿Reproducir fielmente o usar como inspiración?
3. **¿Dónde están los clips y en qué orden van?** Plataforma, duración objetivo y frases/secciones que conservar. Inferir orientación y datos técnicos del archivo cuando sea posible.
4. **¿Cómo apareces?** Persona visible la mayor parte, alternar con recursos o solo motion; voz original o narración, idioma y tono.
5. **¿Cómo quieres los textos?** Subtítulos, tamaños, fuentes/marca disponibles, colores y ejemplos de lo que no le gusta. Distinguir subtítulos de titulares.
6. **¿Qué puedo corregir?** Silencios/errores, tolerancia a recortes y zooms, color ya aprobado, ruido, apertura o piezas protegidas.
7. **¿Música y efectos?** Sin música, discreta o protagonista; preferencias y límites. No añadirla si pidió solo voz.
8. **¿Con qué recursos y entrega contamos?** Carpeta de assets, cuentas conectadas, editor elegido, MP4/proyecto editable y destino. Plazo solo si afecta decisiones reales.

## Convertir respuestas en un brief

- Priorizar objetivo, referencia y material; no obligar a responder ocho campos si el resto está claro.
- Si la referencia está pendiente, analizar el crudo sin inventar haberla estudiado. Si el cliente autoriza avanzar sin ella, registrar la dirección inferida como provisional.
- Si dice «hazlo tú», resolver elecciones reversibles. Las aprobaciones previas siguen vigentes; no pedir acceso o permiso por rutina.
- Confirmar la dirección en una frase cuando ayude, sin bloquear en una aprobación adicional.
- Guardar preferencias duraderas en `client-profile.json` con fuente y fecha; datos del video actual en `project-brief.json`. Actualizar solo lo cambiado. No mezclar clientes.
- Un perfil local no garantiza memoria universal entre chats/máquinas: localizarlo en el proyecto o recibir su ruta. Guardar `null` para lo desconocido e identificar inferencias. No almacenar sesiones ni claves API.

Brief operativo: `objective`, `audience`, `reference` (ruta/URL y alcance), `raw_media`, `sequence`, `format`, `duration_target`, `person_visibility`, `captions`, `motion_direction`, `color`, `audio`, `protected_sections`, `resources`, `editor`, `deliverables`.
