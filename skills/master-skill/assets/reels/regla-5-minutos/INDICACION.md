# LA REGLA DE LOS 5 MINUTOS

Reel `regla-5-minutos`. Lee primero `../_control/ESTRUCTURA.md`: manda sobre todo lo demás. Guion en `script.txt`, tiempos en `words.json`.

## Objeto hilo
**El mensaje y el reloj.** Un solo mensaje de cliente («Hola, ¿precio?») y un solo reloj gigante acompañan todo el video. La "temperatura" del cliente es naranja encendido al inicio y se enfría a gris con cada minuto. El mensaje nunca se reemplaza: se parte, se enfría, vuelve.

## Hechos y límites
La cifra 21 sale del estudio de James Oldroyd (MIT) con InsideSales, 2007: contestar en 5 minutos contra 30. Etiqueta pequeña en pantalla: «Estudio Oldroyd, 2007». Es un chat genérico: no copies el logo de WhatsApp ni uses azul.

## Planos base (obligatorios)
Son el mínimo: complétalos en `beats.ts` hasta tener al menos uno por segundo. La columna «palabra» es el `cue()`; `#2` significa la segunda vez que se dice en esa escena. Ajusta la palabra si no existe en la escena.

| Escena | Palabra | Plano | Qué pasa | Texto en pantalla |
|---|---|---|---|---|
| hook | Acabas | macro | El mensaje ya tapa toda la pantalla y vibra como notificación | Hola, ¿precio? |
| hook | venta | full | El reloj salta de 4:59 a 5:00 detrás del mensaje | 5:00 |
| hook | contestaste | macro | El mensaje se parte en pedazos y cae un sello rojo con golpe de cámara | VENTA PERDIDA |
| hook | regla | full | Los pedazos se ordenan y forman el borde de un reloj | 5 MINUTOS |
| hook | segundos | macro | La aguja arranca y la cámara atraviesa el reloj |  |
| reloj | escriben | primer | El mensaje entero vuelve y cae en un celular |  |
| reloj | celular | split | Izquierda: mano del cliente con el celular. Derecha: tu celular sonando sin que nadie lo coja |  |
| reloj | ganas | macro | El mensaje se enciende naranja, caliente |  |
| reloj | reloj | full | El reloj crece detrás y empieza a comerse el brillo |  |
| minutos | uno | full | Número gigante, cae desde arriba | 1 |
| minutos | producto | primer | Dedo del cliente sobre la caja «Tu producto» | Tu producto |
| minutos | compra | macro | El dedo casi toca Comprar; el brillo está al máximo | Comprar |
| minutos | tres | full | Número gigante, entra de lado y empuja todo | 3 |
| minutos | otra | split | Se abre un segundo chat: el mismo mensaje sale hacia otra tienda | Otra tienda |
| minutos | compitiendo | full | Los dos chats chocan de frente |  |
| minutos | cinco | full | Número gigante, la cámara lo atraviesa | 5 |
| minutos | chat | primer | El chat se cierra y el celular cae boca abajo |  |
| minutos | enfriaron | macro | El naranja se apaga y el mensaje se congela en gris |  |
| mediahora | media | full | El reloj gira rápido hasta 30:00 | 30:00 |
| mediahora | nadie | macro | El reloj tapa algo, queda la duda |  |
| mediahora | veintiuna | full | Contador que se desploma hasta 21 | 21 VECES MENOS |
| mediahora | avance | full | Fila de 21 mensajes que caen como dominó y queda uno |  |
| truco | truco | macro | Frenazo: el reloj se detiene y todo se devuelve al minuto cinco |  |
| truco | cerrar | primer | El botón «Vender» sale tachado |  |
| truco | contestar | primer | Se escribe una respuesta en el chat | ¡Hola! Sí hay |
| truco | ciudad | macro | La pregunta se escribe grande y se envía | ¿Para qué ciudad sería el envío? |
| truco | conversando | full | El cliente responde, el mensaje se vuelve a encender naranja |  |
| remate | pagaste | primer | Una moneda entra al anuncio y sale convertida en el mensaje | Anuncio |
| remate | compre | split | Dos manos van por el mismo mensaje |  |
| remate | primero | macro | La primera se lo lleva; la otra se queda con el hueco |  |
| cierre | video | primer | El video se vuelve una miniatura con botón Enviar | Enviar |
| cierre | mensajes | full | Vuela de celular en celular |  |
| cierre | dile | macro | Llega como notificación y tapa la pantalla: cuadro 0 | Hola, ¿precio? |
