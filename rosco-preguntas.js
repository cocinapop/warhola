/* WARHOLA · Rosco Warhola: banco de preguntas. Cada letra tiene 2 preguntas (cada equipo recibe una distinta).
   k: "e" = empieza con la letra, "c" = contiene la letra.  a: respuesta (la ve solo el anfitrión).
   Las preguntas sobre ediciones salen de los textos de la propia app; las de cultura del gin son datos generales.
   REVISÁ TODAS ANTES DE USARLAS EN EL LOCAL. */
window.WARHOLA_ROSCO_DATA={
letras:["A","B","C","D","E","F","G","H","I","J","L","M","N","Ñ","O","P","Q","R","S","T","U","V","X","Y","Z"],
preg:{
A:[{k:"e",q:"Raíz aromática de la familia de las umbelíferas, muy usada en el gin como fijador de aromas.",a:"Angélica"},{k:"e",q:"En la edición Orange, la naranja se combina con esta hierba fresca de aroma anisado.",a:"Albahaca"}],
B:[{k:"e",q:"Nombre general de las plantas, frutas, raíces y semillas que le dan aroma y sabor al gin.",a:"Botánicos"},{k:"e",q:"Fruta amarilla que, en la edición Old Tom Teddy, aporta un aroma dulce y cremoso.",a:"Banana"}],
C:[{k:"e",q:"Semilla muy usada en el gin, de aroma cítrico y especiado. También se la conoce como coriandro.",a:"Cilantro (o coriandro)"},{k:"e",q:"Especia de la corteza de un árbol que, en la edición Coke, aporta notas de cola.",a:"Canela"}],
D:[{k:"e",q:"Proceso de calentar un líquido y condensar sus vapores para obtener un alcohol más concentrado.",a:"Destilación"},{k:"e",q:"En el estilo London ___, significa que no tiene dulzor agregado.",a:"Dry"}],
E:[{k:"e",q:"Es el botánico imprescindible del gin: sin él no hay gin.",a:"Enebro"},{k:"e",q:"Familia aromática a la que pertenecen la canela, el clavo de olor y la pimienta.",a:"Especias"}],
F:[{k:"e",q:"Fruta roja de la edición Play, que además lleva mandarina, melón y menta.",a:"Frutilla"},{k:"e",q:"Los botánicos como la angélica o el lirio cumplen este rol: ayudan a que los aromas duren más.",a:"Fijador"}],
G:[{k:"e",q:"Antepasado holandés del gin, hecho con enebro y destilado de cereales.",a:"Genever"},{k:"e",q:"Cóctel clásico de gin y lima.",a:"Gimlet"}],
H:[{k:"e",q:"Edición Warhola que lleva lúpulo y recuerda al pomelo y a las hierbas frescas.",a:"Hop"},{k:"e",q:"Imprescindible en un gin tonic bien servido: cuanto más, mejor.",a:"Hielo"}],
I:[{k:"e",q:"País donde los ingleses del siglo XIX tomaban tónica con quinina contra la malaria, origen del gin tonic.",a:"India"},{k:"e",q:"Proceso de dejar los botánicos en contacto con el alcohol para que cedan su aroma.",a:"Infusión"}],
J:[{k:"e",q:"Raíz picante y cítrica que se combina con el gin en tragos largos con ginger ale.",a:"Jengibre"},{k:"e",q:"Otro nombre en español del enebro, el arbusto de las bayas del gin.",a:"Junípero"}],
L:[{k:"e",q:"Fruta verde y ácida que se usa en el gimlet y en muchos gin tonic.",a:"Lima"},{k:"e",q:"Planta de flores moradas y aroma floral que aparece en la edición Superstar.",a:"Lavanda"}],
M:[{k:"e",q:"Cóctel icónico de gin y vermut seco, con aceituna o twist de limón.",a:"Martini"},{k:"e",q:"Hierba fresca y refrescante de la edición Play, famosa también en el mojito.",a:"Menta"}],
N:[{k:"e",q:"Cóctel de partes iguales de gin, vermut rojo y bitter, de color rojo intenso.",a:"Negroni"},{k:"e",q:"Cítrico protagonista de la edición Orange.",a:"Naranja"}],
"Ñ":[{k:"c",q:"Se dice de un destilado que reposó tiempo en barrica. Es el caso de Old Tom Teddy.",a:"Añejo (o añejado)"},{k:"c",q:"País donde se popularizó servir el gin tonic en copa balón.",a:"España"}],
O:[{k:"e",q:"Estilo de gin ligeramente dulce, antepasado del London Dry. Una edición Warhola lleva su nombre.",a:"Old Tom"},{k:"e",q:"Fruto del olivo, adorno clásico del Martini.",a:"Oliva"}],
P:[{k:"e",q:"Cítrico de cáscara rosada que aparece en las ediciones Hop y Velvet Bitter.",a:"Pomelo"},{k:"e",q:"Ciudad inglesa que da nombre a un estilo de gin con denominación de origen.",a:"Plymouth"}],
Q:[{k:"e",q:"Sustancia amarga de la tónica, extraída de la corteza de un árbol.",a:"Quinina"},{k:"e",q:"Árbol cuya corteza da la quinina de la tónica. Su nombre científico es cinchona.",a:"Quina"}],
R:[{k:"e",q:"Raíz dulce de aroma anisado que se usa en el gin; también en golosinas negras.",a:"Regaliz"},{k:"e",q:"Flor de la edición Rose Cucumber Almond.",a:"Rosa"}],
S:[{k:"e",q:"Edición Warhola de limón, lavanda y pepino.",a:"Superstar"},{k:"e",q:"Agua con gas, sin sabor, que lleva el Tom Collins.",a:"Soda"}],
T:[{k:"e",q:"Bebida con quinina que acompaña al gin en el clásico gin & ___.",a:"Tónica"},{k:"e",q:"Fruta roja que protagoniza la edición Bloody.",a:"Tomate"}],
U:[{k:"e",q:"Familia botánica de la angélica, el cilantro y el hinojo: sus flores tienen forma de paraguas.",a:"Umbelíferas"},{k:"e",q:"Fruta que se fermenta para hacer vino; el gin, en cambio, se destila a partir de cereales.",a:"Uva"}],
V:[{k:"e",q:"Vino aromatizado con hierbas que lleva el Martini y el Negroni.",a:"Vermut"},{k:"e",q:"Edición Warhola de bitter artesanal con naranja, pomelo y canela.",a:"Velvet"}],
X:[{k:"c",q:"El arte de preparar cócteles.",a:"Mixología"},{k:"c",q:"Lo que se hace con medio limón para sumar su jugo a un trago.",a:"Exprimir"}],
Y:[{k:"e",q:"Cítrico japonés de aroma floral que se usa en algunos gins.",a:"Yuzu"},{k:"c",q:"Edición Warhola de estilo japonés con mandarina, melón, frutilla y menta.",a:"Play"}],
Z:[{k:"e",q:"Piel de un cítrico, rallada o en tira, que se usa para perfumar un trago.",a:"Zeste (o ralladura)"},{k:"e",q:"En España se le dice así al jugo exprimido de una fruta.",a:"Zumo"}]
},
oro:[
{q:"¿Qué edición Warhola combina naranja recién exprimida y albahaca fresca?",a:"Orange"},
{q:"¿Qué edición lleva tomate, apio y pimienta?",a:"Bloody"},
{q:"¿Qué edición lleva lima, coco y vainilla?",a:"Pure Soap"},
{q:"¿Qué edición lleva rosa, pepino y almendra?",a:"Rose Cucumber Almond"},
{q:"¿Qué edición es un Old Tom en barrica, con banana, cacao y café?",a:"Old Tom Teddy"},
{q:"¿Qué edición tiene notas de cola: canela, anís y vainilla?",a:"Coke"},
{q:"¿Qué edición lleva limón, lavanda y pepino?",a:"Superstar"},
{q:"¿Qué edición es un bitter de naranja, pomelo y canela?",a:"Velvet Bitter"},
{q:"¿Cuál es el botánico imprescindible del gin?",a:"El enebro"},
{q:"¿Qué sustancia amarga de la tónica se extrae de la corteza de la quina?",a:"La quinina"}
],
retos:[
"Describí lo que tenés en la copa en una sola palabra, sin decir «rico».",
"Hacé tu mejor cara de catador durante 5 segundos.",
"Nombrá tres aromas de tu copa en 10 segundos.",
"Decí «gin tonic» cinco veces rápido sin trabarte.",
"Inventá un nombre para un cóctel nuevo y presentalo como si fueras Charlie.",
"Mimá un botánico, sin hablar: ¡que lo adivine tu equipo!",
"Elogiá al otro equipo durante 10 segundos.",
"Describí el sabor de tu bebida como si fuera una película.",
"Imitá el sonido de un hielo cayendo en la copa.",
"Dale un apodo a cada integrante de tu equipo, con un aroma de nombre.",
"Hacé un brindis de 10 segundos en otro idioma.",
"Contá en una frase tu mejor momento con amigos y un buen gin."
],
brindis:[
"Brindis cruzado: choquen las copas con el otro equipo. ¡Con calma!",
"¡Brindis! Un aplauso para el otro equipo, y seguimos.",
"Momento de respirar: un brindis con agua o con lo que tengan, y a seguir jugando."
],
lineas:{
ok:["¡Eso es!","¡Muy bien!","¡Sabía que lo sabías!","¡Qué nariz!","¡Brillante!"],
no:["Uy… casi.","¡Ay, ay, ay!","No era por ahí.","Charlie se ríe con cariño.","Esta se la debías."],
pasa:["Pasapalabra… la guardamos.","Con calma, que ya vuelve.","Esa queda pendiente."]
}
};
