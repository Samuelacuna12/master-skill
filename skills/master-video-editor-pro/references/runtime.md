# Herramientas y ejecución

Ejecuta `python3 <skill>/scripts/check_environment.py` para verificar el entorno cuando el encargo requiere archivos o render. Consulta también la configuración del proyecto si una herramienta está fuera de PATH. Usa las capacidades disponibles y el editor elegido por el usuario.

| Entorno o necesidad | Ruta de trabajo |
|---|---|
| Claude web o escritorio | Analiza capturas y fotogramas con normalidad. Si el entorno no puede abrir el MP4, usa un storyboard con tiempos, los fotogramas del tramo crítico y audio o transcripción si están disponibles. Entrega un diagnóstico, receta o fuentes editables según lo que puedas comprobar. |
| Claude Code con acceso local | Lee las rutas proporcionadas y usa FFmpeg/ffprobe para metadatos, escucha/reproducción cuando sea accesible, extracción, montaje y exportación. Los conectores y apps dependen de la sesión y del sistema. |
| Editor solicitado | Usa CapCut, DaVinci Resolve u otro editor indicado si tienes acceso y la operación es posible. Confirma qué partes serán editables en el editor y dónde quedan gráficos compuestos externamente. |
| Motion por código | Usa Remotion para React/TypeScript, el renderizador existente para Canvas/HTML o Three.js/R3F para 3D real. Conduce GSAP y animaciones por el tiempo de render. |
| ASR, matting y audio | Aprovecha ASR y matting locales instalados, FFmpeg y el motor del proyecto. Para un proveedor de pago, verifica acceso, coste y autorización aplicable. |

Samuel pidió excluir Descript en sus proyectos. Conserva explícitamente el editor indicado por el cliente. Las fuentes comerciales, cuentas, recursos protegidos, dependencias de render y medios se resuelven en el proyecto.

## Extraer evidencia

- Para una vista general, `python3 <skill>/scripts/media_qc.py video.mp4 --output 06_qa/referencia --frames 12` produce fotogramas, hoja de contacto y un informe técnico. Abre las imágenes. Identifica los tramos que contienen los mecanismos centrales.
- Para un tramo crítico a cadencia nativa, `python3 <skill>/scripts/reference_frames.py video.mp4 --output 06_qa/motion --start 2.0 --end 2.6`. Consulta `--help` para configurar los binarios. Lee los tiempos de presentación guardados en el informe y usa el FPS de la fuente cuando sea constante.
- Para una referencia web instrumentable o una comparación sistemática, lee [Reanimate](../vendor/reanimate/METHOD.md). Las utilidades son opcionales. `bash <skill>/vendor/reanimate/scripts/setup.sh` requiere Bun y descarga dependencias y Chromium. La [procedencia y licencia](../vendor/reanimate/NOTICE.md) acompañan el código.

## Comparar y reproducir el movimiento

Selecciona fidelidad por encargo. Para una adaptación con persona o copy nuevo, alinea eventos equivalentes y compara área, trayectoria, ritmo y orden de capas. Usa comparación de píxeles sólo cuando las dos imágenes sean comparables en metraje, tamaño y encuadre, y la fidelidad exacta esté justificada. Los umbrales de Reanimate son objetivos de trabajo. Una traza de GPU requiere una página instrumentable. En un MP4 sólo es observable el resultado.

Las muestras de overview no certifican el momento exacto de un cambio. Usa fotogramas a cadencia nativa en entradas, cruces y salidas. Prueba una escena renderizada antes del render largo. Cuando el entorno limite la reproducción o captura, entrega lo que sí hayas podido verificar y especifica las medidas pendientes.

[Recetas de composición y movimiento](motion-production.md). [Revisión del archivo final](quality.md).
