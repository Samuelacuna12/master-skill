# Referencias y recursos

## Estudiar la referencia

Inspeccionar primero el archivo o enlace suministrado; no sustituirlo por una estética más fácil. Si requiere sesión, usar la conexión/navegador autorizado disponible. Si no se ve el contenido, decirlo y continuar con lo accesible.

Ver el conjunto y después secuencias densas a FPS nativo para medir cambios rápidos. Registrar en `04_project/reference-spec.md`:

| Intervalo | Elemento | Posición/capas | Fuente/color | Movimiento/curva | Frames/solapamiento | Adaptación |
|---|---|---|---|---|---|---|
| Tiempo de referencia | Persona/texto/objeto | Márgenes, delante/detrás | Observado vs estimado | Cámara, escala, blur | FPS y duración | Relación con nuevo diálogo |

No juzgar por la miniatura ni solo por inicio/final. El MP4 no revela el editor, shaders o nombre certificado de una fuente.

## YouTube y Pinterest

Buscar **referencias de movimiento** y, cuando corresponda, recursos incorporables. Consultas por mecanismo + sector + formato:

- `kinetic typography optical 3d text motion breakdown`
- `real estate editorial typography person occlusion vertical reel`
- `glass interface animation product launch motion design`
- `medical aesthetic clinic minimal typography reel animation`

En YouTube buscar piezas completas y breakdowns; registrar autor, URL, intervalo y mecanismo útil. En Pinterest abrir el pin y reproducir el video; localizar fuente/creador para mejor resolución. No confundir compresión del pin con calidad original.

Descargar mediante URL real observada, función normal del sitio o `yt-dlp` cuando el acceso y uso lo permitan; comprobar el archivo resultante. No extraer cookies del perfil ni eludir barreras de acceso/DRM. Una referencia no se convierte automáticamente en B-roll del cliente. Si no se obtiene, estudiar la vista accesible/copia suministrada; pedir otra copia solo cuando sea indispensable.

## Envato Elements y búsqueda web

1. Convertir el guion en necesidades por escena: producto, acción, fondo, transición, interfaz, sonido o música.
2. Preferir el conector disponible al navegador. Buscar acción + sujeto + encuadre + apariencia: `warehouse packing ecommerce real footage vertical`, `minimal architectural interior cinematic`, `soft short transition whoosh`.
3. Previsualizar pertinencia, calidad, duración, formato y compatibilidad. Una plantilla de After Effects no es un MP4 transparente ni se renderiza solo por tener el ZIP; revisar aplicación y dependencias.
4. Si el conector solo busca, descargar normalmente con la sesión autorizada. No afirmar descarga hasta ver un archivo local no vacío. Extraer ZIP e inspeccionar masters; previews con marca de agua no son entrega.
5. Buscar productos/logos preferentemente en fuentes oficiales; verificar identidad, alpha y resolución. Favorecer metraje/fotos reales cuando el brief lo pide.
6. Usar tantas piezas como necesite la narrativa: ni dos por comodidad ni veinte por cuota. Reutilizar assets pertinentes existentes e indicar su procedencia, sin afirmar que se descargaron hoy.

La sesión/suscripción del usuario puede autorizar descargas normales del encargo. No abrir aprobaciones legales rutinarias ni hacer compras/consumos nuevos de créditos sin autorización. Respetar condiciones de la fuente; no inventar licencias.

## Registro verificable

Mantener `03_recursos/assets-manifest.json`: `id`, `scene_or_time`, `narrative_role`, `query`, `source_url`, `author_or_provider`, `status`, `local_path`, `source_quality`, `probe_metadata`, `used_in`, `new_or_reused`.

Estados: `found` → `previewed` → `downloaded` → `used`, o `rejected` con motivo. Guardar URLs exactas observadas; no inventar IDs/CDN. Confirmar streams/duración/dimensiones con ffprobe; abrir imágenes y comprobar tamaño/alpha. Un resultado de búsqueda o clic en Download no prueba un master descargado.

## Archivo personal y ritmo de recursos

Para Google Fotos o archivos personales, usa la sesión y los medios disponibles con autorización. Abre las fotos candidatas en el visor completo. Verifica encuadre, dimensiones efectivas y detalle antes de usarlas. Obtén el original mediante las funciones autorizadas cuando esté disponible. Un archivo del visor puede ser útil si su tamaño y nitidez son suficientes. Registra su procedencia y resolución por separado. Respeta restricciones del proyecto sobre marcas, fechas, personas y contextos privados. Cuando la identidad importe, apóyate en el material indicado por el usuario, etiquetas verificadas o confirmación explícita. Anonimiza nombres, domicilios, códigos y otros datos privados de guías y documentos antes de componer.

Si el encargo pide una foto distinta cada segundo, calcula `ceil(duración / intervalo)` y verifica anticipadamente cuántos recursos únicos cubren esa línea de tiempo. Cuenta una sola vez un original y sus crops o recapturas, y distingue un clip reutilizado de recursos nuevos. Comprueba que el recurso aplique a la frase. Registra huecos y ajusta los intervalos según el encargo. Cuando el archivo quede corto, continúa con los medios pertinentes y comunica la cobertura real de forma clara. No des por verificado un ritmo que la secuencia final no cumple.
