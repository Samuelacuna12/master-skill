# Estructura obligatoria de los reels

Claude entrega guion, voz y estructura. **Tú (ChatGPT) produces el video completo en código**, a nivel de estudio. Todo lo que dice "obligatorio" se revisa con un programa (`reels/_control/control.py`): si algo falla, el trabajo se te devuelve con la lista de fallas.

Motor: Remotion, 1080x1920, 60 fps. Público: dueños de ecommerce en Colombia. Todo animado, sin presentador. El guion, la voz, `caption.txt` y `words.json` están aprobados: **no los toques**.

## 1. Estructura del video (obligatoria)
| Parte | Qué tiene que lograr en pantalla |
|---|---|
| Gancho, 0 a 3 s | El cuadro 0 ya está lleno y en movimiento. Tres golpes: uno por segundo. Se entiende sin sonido. Prohibido el fundido desde negro o la pantalla casi vacía |
| Promesa «60 segundos» | El gancho se transforma en un cronómetro y la cámara lo atraviesa |
| «Mira lo que pasa» | Abre la pregunta: deja algo visible sin resolver (un espacio vacío, algo tapado) |
| Desarrollo | Una idea por plano. Los números (uno, dos, tres) entran gigantes y cada uno por un camino distinto |
| «Y ahí está el truco» | Reenganche: cambio brusco de escala, luz o ángulo. Es el giro del video |
| Remate | La imagen más limpia y grande del video |
| Cierre | La cámara vuelve al cuadro 0. **El último cuadro es igual al primero** |

## 2. Estructura visual (obligatoria)
- **Un cambio claro por segundo**: alterna pantalla completa, dividida, primer plano y macro. Nunca dos segundos seguidos con el mismo encuadre.
- **ANIMACIÓN CONSTANTE: es lo más importante para retener.** Nunca hay un instante quieto, ni medio segundo. En cada segundo pasan mínimo tres cosas a la vez: (1) la cámara siempre viaja (avanza, gira, se acerca); (2) el objeto principal hace una acción nueva (entra, se parte, se voltea, se transforma, choca); (3) algo secundario reacciona (fichas, partículas, contador, sombra, luz, rebote). Al terminar un movimiento ya arrancó el siguiente. Cada 2 a 3 segundos, un golpe fuerte: zoom brusco, giro, explosión o cambio de escala.
- **Un solo objeto hilo** que cruza todo el video y se transforma. Está en la indicación de cada reel.
- **Nada de cortes ni de tarjetas que aparecen y desaparecen**: un objeto del plano se vuelve el siguiente. Cada movimiento tiene anticipación, golpe y rebote corto. Cámara con profundidad (perspective, capas en Z, desenfoque al moverse).
- **Todo cae en su palabra**: el objeto termina de llegar cuando suena la palabra.
- **Look Hotspot 10X** (`assets/refs/estilo-hotspot/*.jpg`, míralos): casi negro cálido, brillo naranja, naranja como único acento, números enormes en itálica, interfaces reales redibujadas con detalle y sombra. Rojo solo para plata o ventas perdidas. Nada azul.
- **LLENA LA PANTALLA.** El objeto principal ocupa del 85 al 130 % del ancho y la imagen baja hasta y 1920: fondos, objetos y cámara sangran por los bordes. Prohibido el objeto pequeño flotando en el centro con medio cuadro negro.
- **El fondo siempre es negro cálido (#0C0A09) con brillo naranja**, como en la referencia Hotspot. Prohibido pintar todo el fondo de café, terracota o beige: la pantalla se llena con OBJETOS grandes y luz, no con un fondo de color. Prohibida la franja oscura detrás de los subtítulos.
- **Que se vea en un celular con brillo bajo**: nada oscuro sobre oscuro. Interfaces claras (papel, blanco cálido) o naranja encendido, bordes iluminados, contraluz fuerte. Al menos un cuarto de los planos con un objeto claro o naranja que se sale por los bordes.
- Zonas solo para TEXTO: subtítulos en y 300 a 500 (nada los tapa); textos que se leen entre y 520 y 1450; a la derecha, de y 1100 a 1700, 130 px sin texto.
- Texto en pantalla: solo el de la tabla del reel, palabras del guion o textos de interfaz obvios (Pagar, Enviar, Carrito). Mínimo 28 px. Español de Colombia.
- **No inventes** productos, marcas, precios, porcentajes ni testimonios. Un producto es una caja neutra «Tu producto». Ninguna marca ni logo real.

## 3. Estructura del código (obligatoria)
```
scenes/
  beats.ts        contrato: lista tipada de planos { id, cue, nth?, plano, accion, texto? } por escena. Mínimo 1 por segundo
  mundo.ts        estado del objeto hilo calculado desde el cuadro actual: posición, escala, cuánto va lleno
  objetos/*.tsx   piezas reutilizables (recibo, chat, botón, moneda...). Reciben props, no conocen la voz
  <Escena>.tsx    una por escena del index; solo coreografía: qué pieza, cuándo y cómo se mueve
  Subtitulos.tsx  subtítulos; si Claude ya lo entregó, no lo rehagas
  CeKit.tsx       colores CE, bigNum, CeGlow, cardShadow
  index.tsx       mapa de escenas; __overlay para el objeto hilo si vive encima de todas
```
Reglas de código:
1. **Puro**: todo sale de `f` (useScene / useCurrentFrame). Prohibido useState, useEffect, setTimeout, Math.random, Date, y las propiedades CSS `transition` y `animation`: en el render salen mal.
2. **Tiempos por palabra**: `cue("palabra")`, `cueEnd`, `endsOn`, `scene.from`. Prohibido comparar `f` con números fijos.
3. TypeScript estricto: sin `any`, sin `@ts-ignore`, sin TODO ni código muerto.
4. Archivos de máximo 300 líneas. Medidas y colores repetidos, en constantes con nombre. Nada copiado dos veces: hazlo componente.
5. No importes de otros reels: copia y adapta.
6. Movimiento con las curvas del motor (`src/engine/moves.ts`: prog, pop, blurIn, stagger, countTo, draw). Nada lineal salvo relojes y contadores.
7. Cada escena con `keep = true`: la siguiente arranca en el mismo cuadro exacto en que termina esta.
8. Cada pieza tiene detalle de verdad: luz, borde, sombra, textura, estados. Un rectángulo con texto no es una animación.

## 5. Sonidos (obligatorio)
Todo lo que se mueve fuerte suena: zooms, golpes, giros, cosas que caen, se rompen, se abren, se escriben o se envían. No mezclas tú: escribes `sonidos.json` en la carpeta del reel y Claude lo mezcla debajo de la voz. El golpe del sonido cae en la palabra.
```json
[{ "escena": "hook", "palabra": "venta", "nth": 1, "ajuste": -0.05, "sonido": "golpe", "fuerza": 1 }]
```
`ajuste` son segundos para alinearlo con el golpe visual (negativo = antes). `fuerza` de 0.5 a 1.2. Sonidos que existen:
- Movimiento: `zoom` `zoom-rapido` `zoom-fuerte` (zooms y cámara), `paso` (algo pequeño que cruza), `viaje` (atravesar algo, cambio de escena)
- Golpes: `golpe` `golpe-grave` `golpe-cine` (números gigantes, sellos, choques)
- Interfaz: `notificacion` `clic` `clic-suave` `pop` `ping` `escribir` `tecla` `camara`
- Emoción: `subida` (justo antes de una revelación), `error` y `falla` (algo se pierde o se rompe), `brillo` y `campana` (algo se gana)

Cantidad: entre un efecto cada dos segundos y uno por segundo. Al menos nueve sonidos distintos, nunca el mismo dos veces seguidas. Los golpes fuertes solo en los momentos grandes: si todo pega duro, nada pega.

## 4. Cómo trabajas
1. Lee esto, la indicación del reel, los scenes que ya existen, `src/engine/` y los cuadros de referencia.
2. Escribe `beats.ts` completo (un plano por segundo como mínimo, usando la tabla del reel como base).
3. Construye las piezas, luego las escenas. Todas: no entregues escenas a medias ni de relleno.
4. Revísate contra las secciones 1 a 3 como si fueras a rechazar el trabajo, y corrige.
5. Corre `python3 ../_control/control.py codigo <slug>` desde la carpeta del reel y deja TODO en verde.
6. Cierra con un mensaje de máximo cinco líneas.

Solo puedes escribir dentro de la carpeta de tu reel. No intentes renderizar (Chrome está bloqueado en tu entorno): Claude renderiza y te devuelve los cuadros. No leas `.env.local` ni busques llaves. Sin internet y sin paquetes nuevos.
