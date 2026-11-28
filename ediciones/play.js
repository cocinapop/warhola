/* WARHOLA GIN · Edición Play (datos). Se abre con index.html?edition=play
   BORRADOR: textos de cata, acordes, maridajes y cócteles armados a partir de lo que contó el autor.
   Revisar y ajustar con el paladar. */
window.WARHOLA_EDICIONES=window.WARHOLA_EDICIONES||{};
window.WARHOLA_EDICIONES["play"]={
 "id": "play",
 "marca": "Play",
 "nombre": "Warhola Gin",
 "sub": "Play",
 "tagline": "Japanese style gin · Temporada 1999",
 "venta": "Gin al estilo japonés con mandarina, melón, frutilla y menta. Frutal, fresco y divertido.",
 "lema": "Presioná Play.",
 "accent": "#e8318a",
 "intro": "Tenés en tus manos Warhola Play, un gin de espíritu arcade y noventoso, con diseño japonés y estética kawaii. Es fresco, frutal y muy veraniego: melón, frutilla, mandarina y un toque de lima sobre una base clásica de enebro, coriandro, angélica y regaliz, con tres tipos de menta, jengibre y una vainilla muy por debajo. Está pensado como un perfume: los aromas se disparan en distintos momentos y se abren mientras lo tomás. Descubrilo por capas, como quien pasa de nivel.",
 "imgBase": "img/play/",
 "imagenes": {
  "hero": "hero.jpg",
  "bottle": "bottle.jpg",
  "ingredients": "ingredients.jpg",
  "label": "label.jpg",
  "promo": "promo.jpg"
 },
 "musica": {
  "titulo": "WARHOLA PLAY",
  "spotify": "https://open.spotify.com/playlist/3ohFcePZ3PnuvcwJrHKLpH"
 },
 "tema": {
  "dark": {
   "--bg": "#0a0820",
   "--card": "#130f33",
   "--card2": "#1b1545",
   "--line": "#352b78",
   "--ink": "#f5f1ff",
   "--mute": "#b3abdc",
   "--ac": "#e8318a",
   "--acs": "rgba(232,49,138,.24)",
   "--gold": "#7cf0b8",
   "--golds": "rgba(124,240,184,.14)",
   "--green": "#5fd49a",
   "--bgimg": "radial-gradient(ellipse at 50% -8%,rgba(232,49,138,.30),transparent 58%),radial-gradient(ellipse at 50% 108%,rgba(124,240,184,.12),transparent 55%),linear-gradient(rgba(232,49,138,.10) 1px,transparent 1px),linear-gradient(90deg,rgba(124,240,184,.08) 1px,transparent 1px)",
   "--bgsz": "auto,auto,34px 34px,34px 34px"
  },
  "light": {
   "--bg": "#f4f0ff",
   "--card": "#ffffff",
   "--card2": "#ebe4ff",
   "--line": "#d2c7f5",
   "--ink": "#1b1340",
   "--mute": "#50467a",
   "--ac": "#c01f6e",
   "--acs": "rgba(192,31,110,.10)",
   "--gold": "#17714f",
   "--golds": "rgba(23,113,79,.12)",
   "--green": "#17714f",
   "--bgimg": "radial-gradient(ellipse at 50% -8%,rgba(232,49,138,.18),transparent 58%),linear-gradient(rgba(120,90,200,.10) 1px,transparent 1px),linear-gradient(90deg,rgba(120,90,200,.08) 1px,transparent 1px)",
   "--bgsz": "auto,34px 34px,34px 34px"
  }
 },
 "bocaIntro": "Acá cambia todo: la fruta madura, el frescor de las mentas y el cosquilleo del jengibre se sienten en la lengua más de lo que se huelen. Aparecen en el medio de la boca y se alargan.",
 "ritual": [
  [
   "La copa Sphere",
   "Servilo en copa Sphere, la de forma de pelota: un globo amplio que concentra los aromas y deja ver la fruta, las hojas y el hielo. Acá la idea es jugar."
  ],
  [
   "Hielo, fruta y menta",
   "Hielo abundante, un cubo de melón, una frutilla y una hoja de menta aplaudida entre las manos para liberar su aroma."
  ],
  [
   "Presioná Play",
   "Servilo, un giro suave y acercá la nariz antes del primer sorbo: el juego empieza."
  ]
 ],
 "familias": [
  {
   "id": "cit",
   "m": "n",
   "nm": "Cítrico",
   "c": "#ff9a3d",
   "h": "algo cítrico, de mandarina, brillante y dulce"
  },
  {
   "id": "fru",
   "m": "n",
   "nm": "Frutal",
   "c": "#ff6fa8",
   "h": "algo de fruta fresca, de melón o de frutilla"
  },
  {
   "id": "men",
   "m": "n",
   "nm": "Menta",
   "c": "#6df0b4",
   "h": "algo verde, helado y mentolado"
  },
  {
   "id": "esp",
   "m": "n",
   "nm": "Jengibre y vainilla",
   "c": "#e9c46a",
   "h": "algo cálido, picante o cremoso"
  },
  {
   "id": "res",
   "m": "n",
   "nm": "Resina y raíz",
   "c": "#caa055",
   "h": "algo de bosque, de semilla seca o de raíz"
  },
  {
   "id": "dul",
   "m": "b",
   "nm": "Dulzor",
   "c": "#ff9ec7",
   "h": "un dulzor de fruta madura, suave y redondo"
  },
  {
   "id": "fre",
   "m": "b",
   "nm": "Frescura",
   "c": "#7fe3b5",
   "h": "una frescura jugosa, helada o mentolada"
  },
  {
   "id": "cue",
   "m": "b",
   "nm": "Picor y fondo",
   "c": "#b9a6ff",
   "h": "un cosquilleo cálido o lo que queda al final"
  }
 ],
 "notas": [
  {
   "id": "n1",
   "foto": "enebro",
   "m": "n",
   "f": "res",
   "l": "Pino y resina",
   "a": "una ramita de pino, el bosque después de llover",
   "t": "Es la base clásica del gin: fresca, limpia y un poco punzante. Aunque la fruta llegue primero, el enebro sostiene todo.",
   "r": "Enebro",
   "i": "pino",
   "p": "Pensá en un bosque de pinos o en un limpiador de pino. Si no sale, buscá algo resinoso, fresco y un poco punzante.",
   "g": "london"
  },
  {
   "id": "n2",
   "foto": ["mandarina", "lima"],
   "m": "n",
   "f": "cit",
   "l": "Mandarina y lima",
   "a": "una mandarina recién pelada y un toque de lima, con el aceite en los dedos",
   "t": "Un cítrico brillante, dulce y jugoso, con un destello verde de lima, que sube primero y se va rápido.",
   "r": "Mandarina y lima",
   "i": "citrico",
   "p": "Imaginá pelar una mandarina y exprimir apenas una cáscara de lima: dulce, jugoso y con un destello verde y ácido."
  },
  {
   "id": "n3",
   "foto": "melon",
   "m": "n",
   "f": "fru",
   "l": "Melón maduro",
   "a": "una rodaja de melón bien frío, fresca y acuosa",
   "t": "Una fruta acuosa, suave y fresca que le da el aire de verano al gin.",
   "r": "Melón",
   "i": "fruta",
   "p": "Pensá en un melón bien maduro y frío, recién cortado: un aroma suave, acuoso y dulce."
  },
  {
   "id": "n4",
   "foto": "frutilla",
   "m": "n",
   "f": "fru",
   "l": "Frutilla",
   "a": "frutillas recién lavadas, dulces y un poco ácidas",
   "t": "Una fruta roja, dulce y perfumada que aparece después del cítrico.",
   "r": "Frutilla",
   "i": "cereza",
   "p": "Imaginá un bol de frutillas frescas: dulces, un poco ácidas y muy perfumadas."
  },
  {
   "id": "n5",
   "foto": "menta",
   "m": "n",
   "f": "men",
   "l": "Menta fresca y mentolada",
   "a": "hojas de menta frotadas entre las manos",
   "t": "Verde, helada y mentolada. Es la primera ráfaga de frescor.",
   "r": "Las mentas",
   "i": "hoja",
   "p": "Frotá mentalmente una hoja de menta: un aroma verde, helado y muy limpio."
  },
  {
   "id": "n6",
   "foto": "hierbabuena",
   "m": "n",
   "f": "men",
   "l": "Menta verde y dulce",
   "a": "un caramelo de menta, suave y verde",
   "t": "Una menta más dulce y redonda, que se asoma detrás de la más mentolada.",
   "r": "Las mentas",
   "i": "hoja",
   "p": "Buscá una menta más suave y dulce, como la de un helado o un té: verde, cálida y redonda."
  },
  {
   "id": "n7",
   "foto": "jengibre",
   "m": "n",
   "f": "esp",
   "l": "Jengibre",
   "a": "una rodaja de jengibre fresco, picante y cítrico",
   "t": "Un picor cálido y luminoso que le suma energía al centro del gin.",
   "r": "Jengibre",
   "i": "raiz",
   "p": "Pensá en rallar jengibre fresco: un aroma picante, cítrico y un poco terroso."
  },
  {
   "id": "n8",
   "foto": "vainilla",
   "m": "n",
   "f": "esp",
   "l": "Vainilla suave",
   "a": "un dejo de vainilla, cálido y cremoso, muy atrás",
   "t": "Una nota muy sutil y lejana, cremosa y cálida, que redondea la fruta.",
   "r": "Vainilla",
   "i": "vaina",
   "p": "Es la más difícil de encontrar: un dejo cremoso y cálido, como el fondo de un postre. Si no sale, es normal: está muy atrás."
  },
  {
   "id": "n9",
   "foto": ["angelica", "coriandro"],
   "m": "n",
   "f": "res",
   "l": "Raíz y semilla seca",
   "a": "una raíz seca y limpia, con un toque de cáscara",
   "t": "Un fondo seco, terroso y elegante que aparece cuando el gin se abre en la copa.",
   "r": "Angélica y coriandro",
   "i": "raiz",
   "p": "Buscá algo seco y terroso, como una raíz o una semilla tostada. No es dulce: da profundidad."
  },
  {
   "id": "b1",
   "foto": ["melon", "frutilla"],
   "m": "b",
   "f": "dul",
   "l": "Fruta madura",
   "a": "melón y frutillas, jugosos y dulces",
   "t": "El centro de la boca se llena de fruta: jugosa, dulce y suave.",
   "r": "Melón y frutilla",
   "i": "fruta",
   "p": "Fijate si en la boca aparece una fruta jugosa y madura, más dulce que ácida.",
   "g": "dulzor"
  },
  {
   "id": "b2",
   "foto": ["mandarina", "lima"],
   "m": "b",
   "f": "fre",
   "l": "Mandarina y lima jugosas",
   "a": "un gajo de mandarina con unas gotas de lima",
   "t": "Un chispazo cítrico, jugoso y algo ácido que levanta la fruta y la vuelve ligera.",
   "r": "Mandarina y lima",
   "i": "citrico",
   "p": "Buscá un destello jugoso y un poco ácido, como un gajo de mandarina con unas gotas de lima."
  },
  {
   "id": "b3",
   "foto": ["menta", "hierbabuena"],
   "m": "b",
   "f": "fre",
   "l": "Frescor mentolado",
   "a": "un caramelo de menta, frío en la lengua",
   "t": "Una frescura helada que recorre la boca y limpia el paladar.",
   "r": "Las mentas",
   "i": "hoja",
   "p": "Tragá y fijate si queda una sensación fría y mentolada en la lengua, como después de un caramelo de menta."
  },
  {
   "id": "b4",
   "foto": "jengibre",
   "m": "b",
   "f": "cue",
   "l": "Cosquilleo de jengibre",
   "a": "un picor cálido y suave en la garganta",
   "t": "Un calorcito picante que aparece después de tragar y le da carácter al final.",
   "r": "Jengibre",
   "i": "raiz",
   "p": "Prestá atención a la garganta: ¿hay un cosquilleo cálido y suave, como el de un caramelo de jengibre?"
  },
  {
   "id": "b5",
   "foto": "vainilla",
   "m": "b",
   "f": "cue",
   "l": "Vainilla de fondo",
   "a": "un dejo cremoso y cálido que se queda",
   "t": "Al final, un recuerdo suave y cremoso que redondea el trago.",
   "r": "Vainilla",
   "i": "vaina",
   "p": "Quedate quieto diez segundos. Si queda un dejo cálido y cremoso, es la vainilla.",
   "g": "retrogusto"
  },
  {
   "id": "b6",
   "foto": "regaliz",
   "m": "b",
   "f": "dul",
   "l": "Dulzor de regaliz",
   "a": "un caramelo de regaliz suave, apenas anisado",
   "t": "Un dulzor profundo y redondo que no se huele pero se siente en el medio de la boca.",
   "r": "Regaliz",
   "i": "raiz",
   "p": "Pensá en un caramelo de regaliz o en la raíz masticada: dulzor suave, profundo y un poco anisado."
  }
 ],
 "acordes": [
  [
   "n3",
   "n4",
   "Melón y frutilla",
   "Dos frutas frescas juntas: acuosa y dulce, como un helado de verano."
  ],
  [
   "n2",
   "n5",
   "Mandarina mentolada",
   "Cítrico brillante de mandarina y lima con frescor de menta: como un caramelo helado."
  ],
  [
   "n3",
   "n5",
   "Melón con menta",
   "Un melón helado con hojas de menta: acuoso, verde y refrescante."
  ],
  [
   "n5",
   "n6",
   "Jardín de mentas",
   "Las mentas juntas: una fresca, otra dulce y verde a la vez."
  ],
  [
   "n2",
   "n7",
   "Mandarina y jengibre",
   "Un cítrico de mandarina y lima con picor: una limonada picante y luminosa."
  ],
  [
   "n4",
   "n8",
   "Frutilla con crema",
   "Frutilla y vainilla: un postre suave, redondo y dulce."
  ],
  [
   "n6",
   "n8",
   "Menta con vainilla",
   "Un helado de menta y vainilla: verde, fresco y cremoso."
  ],
  [
   "n1",
   "n9",
   "Esqueleto clásico",
   "Resina y raíz seca: la base del gin en una sola nota."
  ],
  [
   "b1",
   "b3",
   "Fruta helada",
   "Fruta madura con frescor de menta: casi un granizado."
  ],
  [
   "b2",
   "b4",
   "Mandarina picante",
   "El gajo jugoso y el cosquilleo del jengibre."
  ],
  [
   "b4",
   "b5",
   "Picor cremoso",
   "Jengibre y vainilla: calor y dulzura de postre."
  ]
 ],
 "piramide": [
  {
   "k": "Salida",
   "s": "Olfato",
   "tm": "Primeros 10 segundos",
   "t": "Acercá la nariz mientras sube la burbuja. Lo más liviano y brillante escapa primero.",
   "n": [
    "n2",
    "n5",
    "n3",
    "n1"
   ],
   "seg": 10
  },
  {
   "k": "Corazón",
   "s": "Olfato",
   "tm": "Después de 30 segundos",
   "t": "Girá el vaso de nuevo y esperá. El centro se ordena y aparecen la fruta, la menta dulce y el jengibre.",
   "n": [
    "n4",
    "n6",
    "n7",
    "n8",
    "n9"
   ],
   "seg": 30
  },
  {
   "k": "Boca",
   "s": "Paladar",
   "tm": "Primer sorbo con tónica",
   "t": "Tomá un sorbo y dejá que la burbuja recorra toda la boca. La tónica suma burbuja y un amargor suave: fijate qué se siente primero y cómo cambia el gin. Después tragá, cerrá la boca y exhalá suave por la nariz: ¿aparece algo que no habías olido?",
   "n": [
    "b2",
    "b1",
    "b3"
   ],
   "seg": 10
  },
  {
   "k": "Fondo",
   "s": "Paladar",
   "tm": "Después de tragar",
   "t": "Tragá y quedate quieto. Seguí lo que queda en la boca y en la garganta.",
   "n": [
    "b4",
    "b6",
    "b5"
   ],
   "seg": 10
  }
 ],
 "ejes": [
  [
   "Frutal",
   "melón, frutilla, mandarina y lima"
  ],
  [
   "Fresco",
   "las tres mentas"
  ],
  [
   "Especiado",
   "jengibre y vainilla"
  ],
  [
   "Resina",
   "enebro, coriandro y angélica"
  ],
  [
   "Dulzor",
   "la fruta y el regaliz"
  ]
 ],
 "serve": {
  "nombre": "Play & Tonic en copa Sphere",
  "proporciones": [
   [
    "1 de gin + 2 de tónica",
    "más cuerpo: la fruta y el regaliz se sienten más"
   ],
   [
    "1 de gin + 3 de tónica",
    "más burbuja y más frescura: la menta y la mandarina se abren primero"
   ]
  ],
  "garnish": [
   [
    "Un cubo de melón",
    "refuerza la fruta y lo acuoso"
   ],
   [
    "Una frutilla y una hoja de menta",
    "suman color y perfume (aplaudí la menta antes)"
   ],
   [
    "Twist de mandarina o de lima",
    "aceites cítricos que se huelen antes de tomar"
   ]
  ]
 },
 "climax": "Lo que acabás de decodificar en tu vaso es Warhola Play.",
 "alquimia": "Un gin complejo y juguetón. Enebro, coriandro, angélica y regaliz arman la base clásica; sobre ella se suman la fruta (melón, frutilla, mandarina y un toque de lima), tres tipos de menta, jengibre y una vainilla muy por debajo. Está pensado como un perfume, con acordes que se disparan en distintos momentos: el gin se va abriendo a medida que lo tomás.",
 "historia": {
  "titulo": "Insertá la moneda",
  "personaje": "El gin para jugar",
  "relato": "Esta edición no cuenta la historia de una persona: cuenta un espíritu. Es el gin que tomaría alguien que se pasa las tardes en el arcade, con el Street Fighter y el Mortal Kombat de fondo, en los noventa. De ahí viene el nombre: Play invita a jugar, a volver un poco a la adolescencia, a sentir ese costado más punzante y rebelde. La estética mezcla cosas que parecen no tener nada que ver: la ola de las estampas japonesas, el neón de Tokio, el sumo y el kabuki, un bonsái, juguetes kawaii y una cantimplora japonesa con charms de estrella, cohete y chupetín. Juntas funcionan, igual que la fruta y la menta sobre un fondo clásico de enebro. Y la música acompaña: la playlist va por el punk y el rock de los noventa, con Ramones, Green Day y un poco de grunge.",
  "notaAutor": "Temporada 1999 · Japanese style gin · Edición limitada · 40% vol."
 },
 "maridaje": [
  [
   "Sushi y sashimi",
   "La menta y el cítrico limpian el paladar entre bocado y bocado."
  ],
  [
   "Melón con jamón crudo",
   "Un clásico: lo dulce y fresco del melón con lo salado."
  ],
  [
   "Frutillas con ricota o queso crema",
   "Frutilla y vainilla, suaves y cremosas."
  ],
  [
   "Postres de vainilla",
   "Un helado o un flan: la vainilla del gin se junta con la del postre."
  ]
 ],
 "cocteleriaTitulo": "Salón de arcade",
 "cocteleria": [
  {
   "nombre": "Play & Tonic",
   "tag": "El Perfect Serve",
   "cristaleria": "Copa Sphere con abundante hielo",
   "ingredientes": [
    "50 ml Warhola Gin · Play",
    "150 ml Tónica neutra premium",
    "Espacio para oxigenación"
   ],
   "garnish": "Un cubo de melón, una frutilla, una hoja de menta aplaudida y un twist de lima",
   "metodo": "Servir el gin sobre el hielo, sumar la fruta y la menta, y verter la tónica deslizándola por la cuchara para conservar la burbuja.",
   "perfil": "Fresco, frutal y mentolado, con un fondo de jengibre."
  },
  {
   "nombre": "Player One",
   "tag": "Verde y Fresco",
   "cristaleria": "Vaso corto con hielo",
   "ingredientes": [
    "50 ml Warhola Gin · Play",
    "20 ml Jugo fresco de lima",
    "15 ml Almíbar simple",
    "4 cubos de melón",
    "6 hojas de menta"
   ],
   "garnish": "Una hoja de menta y un cubo de melón",
   "metodo": "Presionar suavemente el melón y la menta en la coctelera, sumar el resto con hielo, agitar con energía y colar fino sobre hielo nuevo.",
   "perfil": "Melón helado, menta y un cítrico que lo despierta."
  },
  {
   "nombre": "Power Up",
   "tag": "Frutal y Picante",
   "cristaleria": "Vaso largo con hielo",
   "ingredientes": [
    "50 ml Warhola Gin · Play",
    "25 ml Jugo fresco de limón",
    "15 ml Almíbar simple",
    "2 frutillas",
    "2 rodajas finas de jengibre",
    "Soda para completar"
   ],
   "garnish": "Una frutilla y una rodaja fina de jengibre",
   "metodo": "Presionar las frutillas y el jengibre en la coctelera, sumar el gin, el limón y el almíbar con hielo, agitar, colar sobre hielo nuevo y completar con soda.",
   "perfil": "Frutilla jugosa con un cosquilleo de jengibre y mucha frescura."
  }
 ],
 "glosario": {
  "dulzor": {
   "t": "¿Dulce sin azúcar?",
   "d": "El dulzor de un gin puede venir de aromas que el cerebro interpreta como dulces, como la fruta, la vainilla o el regaliz, aunque no haya azúcar. Por eso un gin seco puede sentirse jugoso y redondo.",
   "tip": "Probá tapándote la nariz un segundo: si el dulzor se apaga, era aroma."
  },
  "london": {
   "t": "¿Qué es un London Dry?",
   "d": "Es un estilo de gin seco en el que el aroma viene de botánicos destilados, con el enebro como protagonista. «Contemporáneo» quiere decir que al enebro clásico se le suman botánicos nuevos, como la fruta o la menta.",
   "tip": "Fijate que, aun con tanta fruta, el enebro sigue ahí: esa es la firma clásica."
  }
 }
};
