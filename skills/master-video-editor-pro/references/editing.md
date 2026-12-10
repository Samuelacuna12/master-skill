# Montaje, audio y motion narrativo

## Del crudo al montaje

- Inventariar duración, FPS racional, resolución, orientación y audio; detectar duplicados antes de transcribir. El nombre no prueba que sea un video nuevo.
- Transcribir con ASR local disponible; API solo con acceso y consumo autorizados. La transcripción localiza frases, no prueba por sí sola límites de audio.
- Identificar promesa, explicación, demostración y CTA sin inventar afirmaciones. Preservar el orden pedido. Si se pidió guion previo, aprobarlo antes de producir; si ya se autorizó editar, avanzar.
- Proponer cortes con VAD/volumen y verificar consonantes, respiración, intención y continuidad. Eliminar silencios/errores confirmados conservando información única. No convertir toda la voz en habla atropellada.
- Suavizar saltos con encuadre, continuidad, J/L cuts de ambiente o B-roll adecuado. Una transición visual no arregla un salto de frase ni labios desincronizados. No disolver indiscriminadamente a la persona.

## Relojes e integridad

Guardar mapa fuente→salida con segmentos semiabiertos `[in, out)` en frames y FPS racional; audio por muestras. Voz, RGB, subtítulos y máscaras resuelven el mismo instante. Si cambia el B-roll para mostrar el sustantivo correcto, registrar un mapa visual separado sin reordenar la locución accidentalmente.

Para oclusión, usar matting por fotograma y comparar RGB/alpha en cabello, brazos, cabeza y bordes. Aplicar idéntica cámara/crop/escala a ambos. No afirmar «detrás de mí» usando un rectángulo o máscara estática desregistrada.

## Diseño y movimiento

Jerarquía de escena: sujeto → acción significativa → titular → contexto. Mantener ojos, números esenciales y producto legibles; aprovechar espacio negativo real sin llenar todo. Si el cliente autorizó tapar subtítulos puntualmente, no extenderlo a un tapado permanente.

Comprobar fuentes instaladas y su render. Subtítulos y titulares pueden contrastar en peso/ancho; la referencia decide familia, proporción y color. Variar composición según función, no por azar.

Programar motion determinista por tiempo/frame: resortes para asentamiento, Bézier/expo para recorridos; escalonar capas cuando ayude a leer. Anotar qué entra, qué lidera, qué permanece y qué sale. Encadenar formas, posiciones, perspectiva y dirección de cámara para evitar golpes sin conexión. Blur sigue la velocidad y vuelve a cero durante lectura. Los descansos forman parte del ritmo.

Para órbitas, texto 3D, celulares, UI, gráficas o ruptura del marco, elegir técnica según la acción. No inventar datos comerciales reales: los ilustrativos representan la idea, no resultados certificados. No copiar cifras/marcas irrelevantes de la referencia. Usar semilla para aleatoriedad y tiempo de salida para render reproducible.

## Color y audio

Comparar original/referencia: balance de blancos, piel, exposición, luces creativas y coherencia entre clips. Respetar «ya tiene colorización»; no imponer LUT como sustituto de corrección concreta.

Voz al frente; reducción de ruido moderada, comprobada para evitar sonido acuático/metálico. Conservar voz aprobada; no sintetizar otra por comodidad. Música/SFX según brief, con ducking y sin cubrir consonantes. Alinear el pico útil del punch/whoosh con la acción, no solo el inicio del archivo.

Mezclas intermedias float y picos controlados antes/después de codificación; bajar volumen después no repara clipping impreso. Medir loudness/true peak y escuchar. No afirmar una cifra universal para todas las plataformas.

## Iterar y entregar

Implementar primero un pasaje representativo con movimiento complejo, persona y transición. Revisar internamente su relación con la referencia y extender. Conservar piezas anteriores útiles y secciones protegidas; una revisión no implica borrar todo.

Completar el trabajo autorizado con decisiones reversibles. Entregar MP4/fuentes editables, cambios, verificaciones reales y límites relevantes. No confundir entrega local con publicación o subida a Drive.
