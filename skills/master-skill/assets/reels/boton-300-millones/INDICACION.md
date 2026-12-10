# EL BOTÓN DE 300 MILLONES

Reel `boton-300-millones`. Lee primero `../_control/ESTRUCTURA.md`: manda sobre todo lo demás. Guion en `script.txt`, tiempos en `words.json`.

## Objeto hilo
**El botón tapado.** Un botón enorme, con una cinta naranja encima que dice «¿CUÁL?», es el villano. Se arranca a medias en el gancho, se destapa cuando la voz dice «regístrate», se cambia en el truco y vuelve tapado al final.

## Hechos y límites
Lo cuenta Jared Spool, el consultor del caso. Etiqueta pequeña: «Caso contado por Jared Spool». No dijo qué tienda era: **no nombres ninguna** (nada de Amazon). Cifras reales y únicas: US$300 millones, 160.000 al día, 3 de cada 4, +45 %.

## Planos base (obligatorios)
Son el mínimo: complétalos en `beats.ts` hasta tener al menos uno por segundo. La columna «palabra» es el `cue()`; `#2` significa la segunda vez que se dice en esa escena. Ajusta la palabra si no existe en la escena.

| Escena | Palabra | Plano | Qué pasa | Texto en pantalla |
|---|---|---|---|---|
| hook | Si | macro | El botón tapado ya llena la pantalla y un dedo lo está hundiendo | ¿CUÁL? |
| hook | quítalo | primer | La mano jala la cinta y el botón se estira sin despegarse | QUÍTALO YA |
| hook | trescientos | full | Contador rojo que cae en picada | -US$300.000.000 |
| hook | año | full | El botón se sacude debajo del contador | AL AÑO |
| hook | cuál | macro | La cinta se levanta un poco, se alcanza a ver el borde y vuelve a caer |  |
| hook | segundos | macro | La cinta se vuelve cronómetro y la cámara lo atraviesa | 60 s |
| pantalla | carrito | primer | Un carrito se llena con cajas «Tu producto» | Carrito |
| pantalla | pagar | macro | El dedo toca Pagar | Pagar |
| pantalla | pantalla | full | Una pared baja de golpe y frena el carrito |  |
| pantalla | regístrate | macro | La cinta se arranca: por fin se ve el botón | Registrarme |
| pantalla | tres | full | Tres siluetas de clientes en fila frente a la pared |  |
| pantalla | cuenta | macro | La tercera silueta se queda sin luz |  |
| tipos | Uno | full | Número gigante que sale de la primera silueta | 1 |
| tipos | cuenta | primer | Formulario que crece campo tras campo hasta tapar al cliente |  |
| tipos | producto | split | De un lado el formulario, del otro la caja que el cliente quería |  |
| tipos | Dos | full | Número gigante, gira y entra por otro lado | 2 |
| tipos | clave | macro | Campo de clave que tiembla en rojo con cada intento | Clave incorrecta |
| tercero | tres | full | Se prende la tercera silueta y aparece el número | 3 |
| tercero | recuperar | primer | Toca «¿Olvidaste tu clave?» | ¿Olvidaste tu clave? |
| tercero | mil | full | Lluvia de sobres y contador | 160.000 AL DÍA |
| tercero | cuatro | split | Cuatro carritos: tres se vuelcan | 3 DE CADA 4 |
| tercero | compra | macro | El último carrito solo, los otros en rojo |  |
| truco | truco | macro | Todo se congela; la cámara rodea el botón |  |
| truco | registrarse | macro | Las letras del botón empiezan a girar como tablero de aeropuerto | Registrarme |
| truco | continuar | macro | Quedan en la palabra nueva y la pared se cae | Continuar |
| truco | cinco | full | Los carritos pasan en estampida y la cifra crece | +45 % |
| truco | gente | full | Zoom hacia atrás: fila larga de clientes comprando |  |
| remate | pagaste | primer | Una moneda entra al anuncio y sale un cliente | Anuncio |
| remate | puerta | split | El cliente camina a la caja, la puerta se está cerrando |  |
| remate | caja | macro | La puerta se abre de golpe y entra la luz naranja |  |
| cierre | tienda | primer | El video sale como mensaje reenviado | Enviar |
| cierre | registrarte | full | Atraviesa la pared del formulario |  |
| cierre | dile | macro | Choca contra el botón, que vuelve a estar tapado: cuadro 0 | ¿CUÁL? |
