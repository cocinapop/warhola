/* Escenas de la tele. Subí tus fotos, GIFs o videos cortos (.mp4/.webm, livianos) y listalos acá.
   Claves por edición: inicio (portada de la cata), a1..a6 (cada acto), todas (si falta uno).
   Si una lista está vacía, la tele usa las fotos que ya tiene la edición (hero, botella, etiqueta...). */
window.WARHOLA_ESCENAS={
  orange:{inicio:[],a1:[],a2:[],a3:[],a4:[],a5:[],a6:[],todas:[]}
};

/* Avatar guía (videos de Flow, horizontales 16:9). Guardalos en la carpeta avatar/ y escribí acá el nombre de cada archivo.
   acierto e impulso pueden ser una lista: la tele elige una distinta cada vez. Nombre vacío = ese momento solo con texto.
   También se puede pisar por edición: orange:{a1:"naranja-nariz.mp4"} */
window.WARHOLA_AVATAR={base:"avatar/",respira:"",inicio:"",a1:"",a2:"",a3:"",a4:"",a5:"",a6:"",a7:"",
  acierto:["acierto_01.mp4","acierto_02.mp4","acierto_03.mp4"],impulso:["impulso_01.mp4","impulso_02.mp4","impulso_03.mp4"]};

/* Sonido. La tele ya trae sonidos propios (notas, acordes, cambio de acto, cuenta regresiva, respiración).
   Si querés música de ambiente, subí un mp3 liviano a la carpeta audio/ y escribilo acá. vol va de 0 a 1. */
window.WARHOLA_AUDIO={musica:"",vol:.25};
