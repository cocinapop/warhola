# Warhola TV · estado del proyecto (para continuar en otra cuenta)

## Qué es
App web Warhola v41 (cata guiada de gin: 12 ediciones, 126 botánicos, 8 actos, acordes que definen cada gin, puntos y nivel). Nuevo: la tele como segunda persona que acompaña la cata, con Charlie (avatar del dueño en Flow, @me) como guía.

## Hecho (todo en este zip, probado solo con la lógica y datos reales de Orange; NO probado en tele ni con Supabase reales)
- tv.html: pantalla de tele. Portada con QR (abre index.html?tv=SALA) y botón de sonido; escenas por acto (fotos con zoom lento); respiración inicial de 24 s; cuenta regresiva de cronómetros; puntos, nivel y acordes; mensaje por nota y por acorde; empujón amable tras 50 s sin avanzar; avatar en video (una vez por acto, variantes sin repetir, mínimo 20 s entre acierto/impulso); vuelve a portada tras 10 min sin actividad. Acepta tele horizontal o girada.
- tv-sync.js: va en index.html; lee window.S, window.E, xp(), lvl(), coll() y avisa a la tele cada 0,6 s si algo cambia.
- tv-comun.js: envío/lectura de estado vía Supabase REST (tabla tv_estado, consulta cada 1,5 s) o BroadcastChannel para probar entre pestañas.
- control.html: control remoto manual (portada, carrusel, ediciones, botánicos).
- tv-escenas.js: listas de escenas por edición/acto y archivos del avatar.
- supabase-tv.sql, PROMPTS-AVATAR-FLOW.md (11 clips + variantes, 16:9).

## Pendiente
1. Otra cuenta (tiene tienda.js): correr el SQL, confirmar WARHOLA_TIENDA.supabase {url, anonKey}, agregar las dos líneas de script en index.html (ver PARA-LA-OTRA-CUENTA.md), publicar.
2. Confirmar que S.n/S.b/S.rn guardan ids de notas, que existen xp(), lvl(), coll() globales y que cada edición tiene acordes con nombre en [2].
3. Probar en la tele real (Android TV con Play Store, marca sin confirmar): autoplay, audio tras el botón, imágenes, cambio rápido de acto, desconexión. Probar también la tele del local, que está girada.
4. Generar clips del avatar (primero solo inicio.mp4), subir fotos/videos de escenas y listarlos en tv-escenas.js.
5. Opcional: botón "Ver en la tele" en la app, modo galería, dirección artística por acto (0 botella como objeto de diseño; 1 botánicos en macro; 2 líquido y copa sin tragos grandes; 3 capas de la pirámide; 4 parejas que se acercan; 5 abstracta de texturas; 6 coctel protagonista; 7 cierre personal, no puntaje frío).

## Decisiones
Una sola biblioteca de Charlie para las 12 ediciones. Charlie es un evento puntual, no un fondo permanente. Sin frases de "ganaste/apurate". Tabla tv_estado con escritura abierta por código de sala (suficiente para un local).

## Nota de integración (versión v42 del proyecto)
Esta carpeta ya trae las dos líneas agregadas a index.html (después de tienda.js). Verificado en el código: index.html usa window.WARHOLA_TIENDA.supabase.url y .anonKey (coincide con tv-comun.js); existen xp(), lvl() y coll() (coll devuelve los nombres de los acordes); S.a, S.n, S.b, S.rn, S.P, S.ck y S.tm existen; la edición actual sale de window.EID (parámetro ?edition= o ?e= de la URL). Falta solo tienda.js, que va en esta misma carpeta.
