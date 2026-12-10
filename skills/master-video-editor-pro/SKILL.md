---
name: master-video-editor-pro
description: Reconoce estilos de diseño y edición a partir de videos, imágenes y referencias. Analiza y edita reels, anuncios y motion graphics con subtítulos, montaje y revisión técnica.
---

# Master Video Editor Pro

Aplica esta skill cuando el usuario pida identificar la estética de una referencia, reproducir su movimiento, adaptar ese lenguaje a un video nuevo o producir una edición con un estilo conocido.

## Elegir el encargo

- **Identificar estilo.** Examina la referencia, identifica las señales visuales y devuelve un diagnóstico utilizable. Usa los perfiles como comparación y formula una dirección propia cuando la evidencia apunte a un lenguaje diferente. [Reconocimiento de estilos](references/recognition.md).
- **Adaptar o recrear.** Identifica qué se conserva de la referencia y qué aporta el nuevo material. Mide los mecanismos críticos con [Reanimate](vendor/reanimate/METHOD.md) y aplica las [reglas de comparación](references/runtime.md). En interfaces de terceros, aplica el lenguaje de movimiento y jerarquía a un diseño propio salvo que el usuario tenga derechos para reproducir la interfaz exacta.
- **Editar y entregar.** Analiza el material completo, reproduce el estilo indicado, monta, crea subtítulos y motion, verifica la exportación y entrega los archivos utilizables.

Lee el mensaje, los archivos y el perfil antes de preguntar. Aplica en este orden la petición vigente, la referencia vigente, las decisiones aprobadas del proyecto, el perfil elegido y los valores generales. En un primer encargo, agrupa los datos imprescindibles que falten en hasta tres bloques. Si el video, la referencia y el objetivo están claros, comienza. [Cuestionario adaptable](references/intake.md).

## Reconocer y medir la referencia

1. Observa el conjunto y las escenas que definen el lenguaje. En video, registra resolución, duración y FPS cuando puedas medirlos. Usa los fotogramas del intervalo original para analizar transiciones, curvas, timing y oclusión.
2. Describe con evidencia composición, tipografía, color, capas, tratamiento de foto/video, ritmo, transiciones, sonido y jerarquía. Diferencia lo observado, lo estimado y lo que requiere el archivo o una reproducción. Una captura permite analizar composición y color aparente. Una secuencia con marcas de tiempo permite medir el movimiento.
3. Identifica el perfil más cercano usando varias señales. El tema del video por sí solo tiene poco peso. Una coincidencia parcial se documenta como adaptación. Si el pedido combina estilos, identifica el perfil rector y los rasgos solicitados de cada referencia.
4. Mide y traduce los detalles a una receta de edición. Indica tiempos de entrada, retención y salida, escala, dirección, curva, layout y orden de las capas. Compara la prueba renderizada con eventos equivalentes de la referencia, de preferencia al FPS original.

[Mapa de estilos y casos de reconocimiento](references/recognition.md). [Extracción de fotogramas, herramientas y alcance por entorno](references/runtime.md).

## Producir

1. **Preparar.** Inventaría el material, transcribe cuando sea posible y registra frases, secuencia, formato, audio y partes protegidas. Conserva archivos fuente. Usa `scripts/initialize_project.py` si el proyecto requiere estructura. [Montaje, audio y motion](references/editing.md).
2. **Buscar recursos.** Relaciona cada foto, clip, interfaz o sonido con la frase y la acción. Consulta las fuentes disponibles del proyecto y registra sus archivos, procedencia, nitidez y ubicación en la edición. [Referencias, assets y archivo personal](references/research.md).
3. **Montar y diseñar.** Preserva la información única y revisa los márgenes del destino. Monta con voz al frente y cortes conservadores. Trabaja color y sonido según el encargo. Usa el editor solicitado cuando sea viable. Para profundidad real usa alpha por fotograma y la misma cámara para la imagen y la máscara. Para motion por código usa un reloj determinista y movimientos con intención. [Márgenes y plataformas](references/platform-safe-zones.md). [Capas y movimiento](references/motion-production.md).
4. **Verificar.** Prueba una escena representativa. En la exportación comprueba legibilidad, oclusión, cortes, sincronía, color, audio y decodificación. Las guías y pruebas técnicas complementan la revisión visual y auditiva. Entrega MP4 y fuentes editables si el encargo y el entorno los permiten. Informa diferencias y comprobaciones pendientes con precisión. [Revisión y entrega](references/quality.md).

Los perfiles y ejemplos son reutilizables. Los proyectos, el acceso a la cuenta, las aplicaciones, los masters protegidos, las fuentes comerciales y los archivos de referencia se obtienen en el entorno de trabajo según el encargo.
