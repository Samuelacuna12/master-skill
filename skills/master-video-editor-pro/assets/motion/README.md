# Componentes de composición y movimiento

Usa cada componente en el editor o renderer del proyecto. Los módulos que dibujan en Canvas requieren un navegador con Canvas 2D. Compila TypeScript a JavaScript ESM y sirve los archivos de datos por HTTP local o con el servidor del renderer. Pasa segundos de salida o el número de fotograma según la interfaz. Resuelve la posición del clip y del alpha desde el mapa de montaje cuando haya cortes, remapeo o cambios de velocidad.

| Componente | Uso |
|---|---|
| [yapping-captions.ts](yapping-captions.ts) | Renderer de subtítulos Yapping preservado, con ruta de cues configurable. Crea `createCaptions({W, H, cuesUrl})`, espera `ready` y llama `draw(ctx, segundos)` en la capa frontal. `getState(segundos)` expone las posiciones y avisos. Usa el [ejemplo sintético](examples/caption-cues.json) para probar el formato y genera cues nuevos con el audio final. Helvetica Neue Light y Bold requieren acceso a la fuente en el sistema. Si utilizas la alternativa del sistema, revisa medidas, saltos de línea y márgenes. |
| [premium-type.ts](premium-type.ts) y [motion-kit.js](motion-kit.js) | Titulares ópticos finos y bold en hueso, superficies con perspectiva, curvas, resortes y blur ligado a la velocidad. Define palabras, tamaños y tiempos con la referencia visual y el diálogo nuevo. |
| [reference-globe.ts](reference-globe.ts) | Globo azul con costas geográficas y rotación esférica. `await createReferenceGlobe(topologyUrl)` devuelve `frame(segundos)`, que dibuja sobre un canvas reutilizable. La [geografía](data/land-110m.topojson) y su [procedencia](data/world-atlas-source.json) están incluidas. Si el bundle sale a otro directorio, publica el archivo allí o pasa su URL explícita. |
| [person-foreground.ts](person-foreground.ts) y [depth-compositor.mjs](depth-compositor.mjs) | Composición detrás y delante de la persona. Prepara antes un matte real por fotograma con su mismo formato, orientación y mapa temporal. Componer `RGB → fondo de efectos → sujeto con alpha → primer plano → texto esencial`. Aplicar exactamente la misma cámara al RGB y al sujeto. |
| [zoom-bank.mjs](zoom-bank.mjs) | Diez recetas de zoom con encuadre, entradas y salidas suaves. Escoge el preset que responda al gesto o a la acción. Las funciones son deterministas y reciben el final del intro protegido del proyecto. |
| [narrative-overlays.mjs](narrative-overlays.mjs) | Escenas SVG por fotograma de gráfico de datos, interfaz flotante y ruptura del marco. Mantén la etiqueta de demostración para datos sintéticos. Si usas cifras reales, registra su fuente. |
| [three-scene.ts](three-scene.ts) | Demostración 3D de cristal con extrusión, teléfono, luz y órbita. Requiere `three@0.186.1`, WebGL y un renderer. Incluye la [tipografía de prueba Helvetiker Bold](fonts/PROVENANCE.json) con su [licencia](fonts/LICENSE). Pasa `fontUrl` o `fontData` si el bundle se sirve desde otra ubicación o si dispones de una tipografía con permiso. |

## Apertura Shopify para reto100dias y Samuel 1

[shopify-sales-blueprint.js](shopify-sales-blueprint.js) e [intro-title-blueprint.js](intro-title-blueprint.js) son recetas de composición. Reutiliza el proyecto o intro aprobado del cliente cuando esté disponible. Si hace falta reconstruirlo, usa estas recetas para adaptar la coreografía al encuadre y verifica la adaptación frente al original.

- `createShopifySales({shopifyApp}, {start, end, step, lifetime})` requiere un icono oficial autorizado que el proyecto pueda cargar, junto con Inter. Invoca `behind(ctx, segundos, W, H)` antes de recomponer el sujeto. La tarjeta conserva el mensaje neutro de pedido de la receta. Una notificación ilustrativa requiere contexto claro y las ventas reales requieren datos verificados.
- `drawIntroTitle(ctx, segundos, W, H, {targetNumber})` ejemplifica el odómetro y la entrada de una meta editorial en primer plano. Usa Poppins e Inter. Adapta contador, meta, etiquetas y duración al brief. Ajusta el tramo protegido según la línea de tiempo nueva.
- Prepara fuente, alpha, fuentes tipográficas y recursos permitidos en el proyecto. El gráfico y los subtítulos requieren un renderer para producir video.

Los datos de Natural Earth se distribuyen como dominio público. TopoJSON usado según [licencia de World Atlas](data/LICENSE-world-atlas). [Condiciones de Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/).
