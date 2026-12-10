export type Plano = "macro" | "primer" | "split" | "full";
export type SceneId = "hook" | "juego" | "tercera" | "truco" | "tienda" | "remate" | "cierre";

export type Beat = {
  readonly id: string;
  readonly cue: string;
  readonly nth?: number;
  readonly plano: Plano;
  readonly accion: string;
  readonly texto?: string;
};

export const beats = {
  hook: [
    { id: "impacto", cue: "Pon", plano: "macro", accion: "Tres tarjetas ya caen hacia el lente. Los cien puntos se abren en abanico." },
    { id: "roce", cue: "tienda", plano: "primer", accion: "La cara clara pasa junto al lente. Su borde barre los puntos hacia los lados." },
    { id: "abanico", cue: "producto", plano: "split", accion: "Las esquinas chocan con el mostrador. La del medio toma el eje." },
    { id: "vacia", cue: "nadie", plano: "primer", accion: "Los puntos esquivan el centro. Una telaraña gris se tensa sobre el borde.", texto: "0 VENTAS" },
    { id: "choque", cue: "comprar", plano: "macro", accion: "La cámara roza la tarjeta sin ventas. El canto rebota contra la cara de al lado." },
    { id: "fulcro", cue: "hacer", plano: "split", accion: "El canto de la tarjeta central se engancha por debajo de la cara." },
    { id: "palanca", cue: "vender", plano: "full", accion: "La del medio baja como palanca y lanza a la cara hacia arriba.", texto: "VENDES MÁS" },
    { id: "cara", cue: "caro", plano: "macro", accion: "La cara se acerca iluminada en naranja. Los puntos salen por su borde." },
    { id: "aro", cue: "probar", plano: "primer", accion: "El cero gira hacia el centro y aparecen corona y marcas." },
    { id: "reloj", cue: "segundos", plano: "macro", accion: "El cero se vuelve un cronómetro. El lente atraviesa el aro por dentro.", texto: "60 s" },
  ],
  juego: [
    { id: "baraja", cue: "Juega", plano: "full", accion: "Las mismas tarjetas se cruzan como una baraja sobre el mostrador." },
    { id: "lomo", cue: "vendo", plano: "macro", accion: "Los cantos alineados se apilan como un lomo y descubren el papel." },
    { id: "revista", cue: "revista", plano: "primer", accion: "Se arma y abre una revista sin nombre con hojas en profundidad.", texto: "Experimento de Dan Ariely" },
    { id: "digital", cue: "Digital", plano: "macro", accion: "Una hoja pivota sobre su canto y se vuelve la pantalla digital." },
    { id: "pantalla", cue: "cincuenta", plano: "split", accion: "El vidrio pasa de canto a cara y deja ver la edición digital." },
    { id: "primera", cue: "nueve", plano: "primer", accion: "La primera tarjeta encaja de golpe. Los puntos rebotan sobre el mostrador.", texto: "Digital · US$59" },
    { id: "segunda-alza", cue: "Impresa", plano: "full", accion: "La segunda tarjeta sube desde el borde con las hojas abiertas." },
    { id: "doble", cue: "digital", nth: 2, plano: "macro", accion: "La pantalla se desliza por encima de las hojas y quedan visibles los dos soportes." },
    { id: "empareja", cue: "ciento", plano: "primer", accion: "Las hojas se pliegan detrás de la pantalla. El segundo canto gira de frente." },
    { id: "segunda", cue: "veinticinco", plano: "split", accion: "La segunda tarjeta cae al lado de la digital.", texto: "Impresa + digital · US$125" },
    { id: "elige", cue: "escoges", plano: "macro", accion: "La elección suspende los puntos entre las dos tarjetas. Cuenta atrás en tres direcciones.", texto: "¿CUÁL?" },
    { id: "caida", cue: "dijiste", plano: "primer", accion: "Los puntos arrancan en diagonal y abren dos corrientes." },
    { id: "barata", cue: "barata", plano: "full", accion: "La mayoría de los puntos cae hacia la opción de menor precio." },
    { id: "apila", cue: "como", plano: "primer", accion: "Las corrientes se compactan desde el pie de las tarjetas." },
    { id: "antes", cue: "ocho", plano: "full", accion: "Los cien puntos se apilan en barras con 68 y 32.", texto: "68 · 32" },
    { id: "separa", cue: "cien", plano: "split", accion: "Las dos tarjetas se separan y dejan un espacio visible entre ellas." },
  ],
  tercera: [
    { id: "pregunta", cue: "mira", plano: "macro", accion: "La cámara se acerca al hueco que dejaron las tarjetas." },
    { id: "sombra", cue: "pasa", plano: "split", accion: "Una sombra vertical cae dentro del hueco. Los puntos lo bordean." },
    { id: "tercera", cue: "tercera", plano: "full", accion: "La tercera tarjeta cae al centro y empuja a las otras dos." },
    { id: "giro", cue: "Solo", plano: "macro", accion: "La tarjeta central pivota y comienza a enseñar la cara impresa." },
    { id: "lamina", cue: "ciento", plano: "split", accion: "La cara impresa alinea su canto con el precio del paquete." },
    { id: "impresa", cue: "veinticinco", plano: "primer", accion: "La tarjeta aterriza sobre el canto y revela el mismo valor del paquete.", texto: "Solo impresa · US$125" },
    { id: "regla", cue: "Vale", plano: "macro", accion: "Los dos precios se acercan por lados opuestos a la misma altura." },
    { id: "mismo-precio", cue: "completa", plano: "split", accion: "Las caras impresa y completa quedan pegadas para comparar el mismo valor." },
    { id: "desgarro", cue: "menos", plano: "macro", accion: "El borde de la opción del medio se despega y cae como papel rasgado." },
    { id: "duda", cue: "escogieron", plano: "full", accion: "Los cien puntos se levantan y dudan sobre el mostrador." },
    { id: "cero", cue: "Cero", plano: "macro", accion: "Un cero lleno toma la pantalla. El centro queda sin puntos.", texto: "0" },
    { id: "impulso", cue: "más", plano: "primer", accion: "La cara inclina el haz de luz. Los puntos anticipan el despegue." },
    { id: "cara", cue: "cara", plano: "full", accion: "Los puntos salen disparados hacia el paquete completo." },
    { id: "avance", cue: "pasó", plano: "macro", accion: "El lente sigue el chorro de puntos que toma el carril de la opción completa." },
    { id: "base", cue: "dos", plano: "split", accion: "Se marca la altura de salida, 32, frente a la barra ascendente.", texto: "32" },
    { id: "despues", cue: "cuatro", plano: "full", accion: "La barra del paquete toca 84. Las otras terminan en 16 y 0.", texto: "32 → 84" },
  ],
  truco: [
    { id: "vuelco", cue: "ahí", plano: "split", accion: "La cámara se mete junto al canto de la tarjeta que quedó vacía." },
    { id: "reverso", cue: "truco", plano: "macro", accion: "Cambio de ángulo y luz: por detrás la tarjeta es cartón con un palo." },
    { id: "soporte", cue: "producto", plano: "primer", accion: "El apoyo de madera abre un triángulo y la luz rasante recorre el cartón." },
    { id: "palo", cue: "no", plano: "macro", accion: "El pie de madera cruza el primer plano y toca el mostrador." },
    { id: "cartel", cue: "venderse", plano: "primer", accion: "El reverso gira de vuelta y presenta el cartel de señuelo.", texto: "SEÑUELO" },
    { id: "lazo", cue: "para", nth: 2, plano: "split", accion: "Dos cabos de cinta salen por el canto hacia la opción cara." },
    { id: "moño-alza", cue: "caro", plano: "macro", accion: "La cinta envuelve las revistas y levanta dos orejas." },
    { id: "regalo", cue: "regalo", plano: "full", accion: "El moño naranja se tensa sobre la cara y lanza un reflejo hacia el mostrador." },
  ],
  tienda: [
    { id: "superficie", cue: "Hazlo", plano: "macro", accion: "La cámara baja con el reflejo y ve el mostrador desplegarse como papel." },
    { id: "tienda", cue: "tienda", plano: "full", accion: "El mostrador se levanta y sus rieles cierran el marco de una vitrina en el aire.", texto: "Tu tienda" },
    { id: "sencillo", cue: "sencillo", plano: "primer", accion: "La tarjeta sencilla cae sobre su bandeja, rebota y se asienta.", texto: "Sencillo" },
    { id: "completo", cue: "completo", plano: "primer", accion: "La completa gira desde el otro lado y desplaza la sencilla.", texto: "Completo" },
    { id: "mitad", cue: "mitad", plano: "macro", accion: "Se abre una grieta naranja en el hueco oscuro del medio." },
    { id: "etiquetas", cue: "cueste", plano: "primer", accion: "Asoman dos etiquetas neutras desde el borde superior." },
    { id: "casi", cue: "mismo", plano: "split", accion: "Las dos etiquetas suben, chocan y se alinean sin cifras." },
    { id: "referencia", cue: "completo", nth: 2, plano: "macro", accion: "La cámara se acerca a la etiqueta de la opción completa y vuelve al hueco." },
    { id: "encaja", cue: "traiga", plano: "primer", accion: "La tarjeta central se acerca siguiendo la guía del hueco." },
    { id: "menos", cue: "menos", plano: "full", accion: "El señuelo cae en el hueco, expulsa dos cajas y el completo crece hacia cámara.", texto: "Señuelo" },
  ],
  remate: [
    { id: "solo", cue: "solo", plano: "primer", accion: "Las opciones se recogen detrás de una sola tarjeta." },
    { id: "precio", cue: "precio", plano: "split", accion: "La tarjeta sola se enfrenta a la competencia sobre el mostrador." },
    { id: "duelo", cue: "comparan", plano: "primer", accion: "Los dos cantos se enfrentan y los puntos cruzan el espacio entre tarjetas." },
    { id: "competencia", cue: "competencia", plano: "macro", accion: "La placa de competencia gira de frente y ocupa el lado opuesto.", texto: "Competencia" },
    { id: "empuje", cue: "Con", nth: 3, plano: "split", accion: "Los cantos de tus tres tarjetas se abren y hacen el primer contacto con la competencia." },
    { id: "tres", cue: "tres", plano: "full", accion: "Las tres tarjetas se abren como un abanico y echan a la competencia fuera de cuadro.", texto: "3" },
    { id: "adentro", cue: "comparan", nth: 2, plano: "split", accion: "Las líneas de comparación giran hacia las tres opciones propias." },
    { id: "mismo", cue: "mismo", plano: "macro", accion: "Las tres se miran entre ellas. La cara se ilumina y ocupa el primer plano." },
  ],
  cierre: [
    { id: "alcance", cue: "Quieres", plano: "full", accion: "Las tres tarjetas se despegan del mostrador y encaran el giro." },
    { id: "agarre", cue: "probarlo", plano: "primer", accion: "La espiral junta las tres tarjetas y arrastra los puntos alrededor de sus cantos." },
    { id: "carga", cue: "hoy", plano: "split", accion: "Las tres tarjetas cierran el giro sobre su centro y ganan profundidad antes de soltarse." },
    { id: "lanza", cue: "Entonces", plano: "macro", accion: "Las tres tarjetas vuelan hacia la cámara y recuperan el cuadro inicial exacto." },
  ],
} as const satisfies Record<SceneId, readonly Beat[]>;

export type BeatId<S extends SceneId> = (typeof beats)[S][number]["id"];
