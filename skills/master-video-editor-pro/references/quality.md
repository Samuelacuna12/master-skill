# Revisar el MP4 entregado

1. **Contenido:** frases únicas preservadas, orden/CTA/cifras correctos y recursos relacionados. Contrastar original/salida en cortes relevantes.
2. **Movimiento:** reproducir transiciones a velocidad normal; estudiar secuencias en blur, oclusión y zooms. Comparar pasajes equivalentes con mismo FPS/escala, incluidas curvas intermedias.
3. **Diseño:** fuentes cargadas, márgenes, ojos/cifras protegidos, alpha registrado, espacio útil y legibilidad móvil. No confundir decoración con dirección.
4. **Audio:** escuchar voz, ruido, música, efectos, cortes y cola; medir picos/loudness. Comprobar sync en inicio/centro/final y puntos alterados. ASR no equivale a escuchar.
5. **Archivo:** dimensiones/orientación/FPS, duración/streams, decodificación completa, color y primer/último frame. Vertical habitual 1080×1920 si se pidió, H.264 compatible/AAC y parámetros adecuados al material; no formatos extra no solicitados.
6. **Evidencia:** diferenciar reproducción completa, inspección de fotogramas y mediciones. Si el entorno impide escuchar/reproducir, usar evidencia disponible y declarar la parte pendiente. No afirmar revisión que no ocurrió.

```bash
python3 <skill>/scripts/media_qc.py <video-final.mp4> --output <carpeta-qa> --ffmpeg <binario> --ffprobe <binario>
```

Flags de binario opcionales si están en PATH. Informe/contact sheet no certifican dirección creativa ni voz. Ajustar timeout al tamaño. No repetir pruebas pasadas sin cambios/dudas nuevos.

Entregar MP4 verificado, fuentes editables, mapa de tiempo y recursos usados. Registrar diferencias con la referencia sin promesas grandilocuentes. Ampliar 720p a 1080p no crea detalle capturado. No garantizar recodificación de redes sin revisar su versión publicada.
