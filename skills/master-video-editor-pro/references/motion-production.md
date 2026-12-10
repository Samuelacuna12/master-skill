# Capas y movimiento para edición

## Reloj y continuidad

Ancla cada escena a una frase o acción. Registra efecto, propósito, entrada, estado legible y salida. Usa frames de salida para cámara y decoración. Usa el mapa de montaje para buscar el frame fuente de RGB y alpha y el instante de voz y subtítulo. Si un corte quita la palabra ancla, vuelve a ubicar la acción en una palabra conservada o retírala.

Compón base RGB, capas posteriores, sujeto original con alpha real, capas anteriores e información esencial. Mantén el mismo crop, escala y transformación en el RGB y el alpha. Revisa cabello, manos, gafas, micrófono y bordes en movimiento. El zoom de un corte conserva continuidad a ambos lados. Una prueba que reproduce los mismos frames en orden A → B → A debe producir el mismo estado en A.

Distingue el motion de un plano tipográfico, la perspectiva simulada y la extrusión con espesor real. El cristal refractivo necesita el fondo real dentro de la misma composición. Verifica la nitidez durante la lectura. Usa desenfoque breve ligado a velocidad y efectos de textura únicamente cuando aporten a la escena. Respeta revelados de opacidad si son propios de la referencia.

## Elegir la acción

| Acción | Integración |
|---|---|
| Ruptura del marco | Encaja el objeto al interior de un recorte y transfiérelo a una capa exterior al cruzar el borde. Conserva la continuidad de cámara y sombra. |
| Atravesar la escena | Traza posición y profundidad por frame. Cambia escala y oclusión mientras cruza el plano del presentador. |
| Cristal y texto con volumen | Usa geometría y material apropiados cuando el pedido implique profundidad física. Observa luz, contraste del texto y coste de transparencia. |
| Órbita breve | Cuando el estilo lo contemple, separa objetos anteriores y posteriores por profundidad y protege el rostro. En Samuel 1 y reto100dias el uso es opcional y se limita a una secuencia breve. |
| Interfaces | Muestra estados y resultados concretos. Una búsqueda obtiene resultados, una calculadora resuelve valores y un pedido se confirma. |
| Datos | Vincula barras, curvas y cifras a datos aportados. Rotula las demostraciones ilustrativas. |
| Producto o teléfono | Da al producto una trayectoria y una acción visible. Conserva nítida la pantalla y su información. |
| Zoom | Mantén punto focal estable. Aplica la misma transformación sobre máscara y base y verifica los límites del cuadro. |

Si existe una introducción protegida, registra su límite en la línea de tiempo del proyecto. Restringe ajustes y capas nuevos a los intervalos correspondientes. Prueba las combinaciones difíciles con una muestra que incluya transición, plano de lectura, alpha y máxima velocidad. El resto del montaje utiliza el mismo reloj y los mismos parámetros de color.

Los [módulos de motion incluidos](../assets/motion/README.md) traen subtítulos Yapping, tipografía y globo de reto100dias, composición por profundidad, zoom y recetas de apertura Shopify. Lee los requisitos de cada módulo antes de integrarlo.
