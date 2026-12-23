/* Escenas de la tele. Subí tus fotos, GIFs o videos cortos (.mp4/.webm, livianos) y listalos acá.
   Claves por edición: inicio (portada de la cata), a1..a6 (cada acto), todas (si falta uno).
   Si una lista está vacía, la tele usa las fotos que ya tiene la edición (hero, botella, etiqueta...). */
window.WARHOLA_ESCENAS={
  orange:{inicio:[],a1:[],a2:[],a3:[],a4:[],a5:[],a6:[],todas:[]}
};

/* Avatar guía (videos de Flow, 16:9, con voz). Archivos en la carpeta avatar/.
   inicio: video de presentación de Warhola (intro + saludo de Charlie). Suena una sola vez, apenas se conecta el celular, y se puede saltear con un toque. a1: al llegar a la Nariz (clip "respira").
   rec_<edicion>: video corto de Charlie recomendando esa edición (rec_orange:"rec-orange.mp4"); suena en el sello, antes del cierre, si el perfil la recomienda. disfrute: cuando se le pone la tónica (botón "Poner la tónica" de la Pirámide). cine: video cinematográfico opcional (botón de la pantalla principal de la app). cierre: al generar el sello.
   Swan y Vodka (cata de 7 pasos): s_pres, s_nariz y s_cierre usan los mismos clips.
   acierto e impulso todavía no tienen video: se muestran solo con texto. Nombre vacío o lista vacía = solo texto.
   También se puede pisar por edición: orange:{a1:"naranja-nariz.mp4"} */
window.WARHOLA_AVATAR={base:"avatar/",respira:"",inicio:"presentacion.mp4",a1:"respira.mp4",a2:"",a3:"",a4:"",a5:"",a6:"",a7:"",
  cine:"cine.mp4","rec_bloody":"","rec_coke":"","rec_hop":"","rec_orange":"","rec_play":"","rec_pure-soap":"","rec_rose-cucumber-almond":"","rec_superstar":"","rec_teddy":"","rec_velvet":"",disfrute:"disfrute.mp4",cierre:"cierre.mp4",s_pres:"presentacion.mp4",s_nariz:"respira.mp4",s_cierre:"cierre.mp4",acierto:[],impulso:[],g_inicio:"respira.mp4",g_final:"disfrute.mp4",g_trampa:"",g_lider:"",g_acorde:"",g_brindis:"",r_carta:"",r_fin:""};

/* Sonido. La tele ya trae sonidos propios (notas, acordes, cambio de acto, cuenta regresiva, respiración).
   Si querés música de ambiente, subí un mp3 liviano a la carpeta audio/ y escribilo acá. vol va de 0 a 1. */
window.WARHOLA_AUDIO={musica:"",vol:.25};
