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

## Actualización 2 (probado por el dueño: conecta y funciona)
Fotos verticales: se muestran enteras sobre fondo difuso. Sonido: efectos sintéticos (nota, acorde, cambio de acto, cuenta regresiva, respiración) tras un clic o tecla en la tele; música opcional en tv-escenas.js (WARHOLA_AUDIO). Momentos animados a pantalla completa al elegir una nota (foto del botánico), al descubrir un acorde (dos botánicos que se unen + partículas) y al cambiar de acto.

## Actualización 3
El botón 📺 de tv-sync.js ahora está siempre visible (arrastrable): abre un panel con la dirección de tv.html para copiar y un campo para escribir el código de sala, además del QR. Probado con un navegador simulado (abrir panel, conectar, desconectar).

## Actualización 4
Versión visible (tele v3) y aviso de sonido en la tele; los scripts se cargan con ?v=3 para evitar copias viejas en caché (subir el número en index.html, tv.html y control.html cuando se actualice). Sonido de confirmación al activar. Causa de la pastilla vieja en el celular: caché del navegador/GitHub Pages.

## Actualización 5 (v4)
Escaneo de QR con la cámara desde el panel 📺 (BarcodeDetector, o jsQR desde cdnjs como alternativa; requiere HTTPS y permiso de cámara; NO probado con cámara real). Selección de productos: foto grande 2,3 s, luego entra a un círculo central, y tras 6,5 s sin nuevas selecciones el círculo baja a la fila inferior; al cambiar de acto baja enseguida. Sonido más fuerte y el cartel de la tele muestra el estado del audio (running/suspended). Versión de scripts ?v=4.

## Actualización 6 (v5)
Introducción nueva al elegir una edición: portada con botella, título y tagline (3,8 s) y luego respiración corta (Inhalá/Exhalá, 3 s cada una). tv.html se recarga sola si cambia tv-version.txt (subir ese archivo con cada versión). control.html tiene un botón de demo que envía una cata de ejemplo (foto grande, círculo, acorde, cambio de acto) sin usar la app. En index.html la etiqueta VER pasó de v41 a v42 (es solo un texto visible, no una caché).

## Actualización 7 (v6)
Acceso corto a la tele: tv/index.html redirige a tv.html (se escribe .../warhola/tv). tv-sync.js muestra un botón grande 'Abrir la pantalla de tele' solo si detecta una tele (por el navegador: Android sin Mobile y sin pantalla táctil, Tizen, webOS, etc.) o con ?tele=1; probado con dispositivos simulados (celular y compu no lo muestran). Dirección de la app: https://cocinapop.github.io/warhola/

## Actualización 8 (v7)
Conexión honesta: tv.html envía un latido cada 15 s (fila sala+':tv' en tv_estado) y la app (tv-sync.js, vía W.peek en tv-comun.js) comprueba si hay una tele escuchando: 🟢 tele encontrada / 🔴 nadie con ese código / ⚠ sin Supabase. Antes el ícono se ponía verde con solo tener un código guardado. Si falla el QR (sin internet o sin la librería) la tele muestra un aviso en su lugar. Todo versionado como v7.

## Versión estable v8 (vuelta atrás pedida por el dueño)
Se retiraron las versiones 6 y 7 (dirección corta con detección de tele, chequeo de 'tele encontrada' con latido) porque no funcionaron bien al subirlas. v8 equivale a la v5 (conexión por QR o código desde el 📺, escaneo con cámara, círculo de productos, respiración corta tras la portada de la edición, demo en control.html) con los scripts numerados ?v=8. No agregar funciones nuevas hasta que el dueño confirme que esta versión funciona en su tele.

## v9
Corrección: tv.html ya no se 'conecta sola' mostrando el último estado guardado. Al abrirse genera un código de sala nuevo, reinicia su fila en tv_estado a 'portada' y recién después escucha, así siempre muestra la portada con el QR hasta que un celular se enlaza. (W.sala(true) en tv-comun.js). Causa: el código se guardaba en localStorage y Supabase conservaba el último estado de la cata anterior.

## v10
- Notas que se desmarcan: la tele ya no 'recuerda' para siempre las notas vistas; si se saca una nota y se vuelve a marcar, reacciona de nuevo (y la nota sacada desaparece del círculo y de la cola).
- Notas con más de una foto (p. ej. b5 de Orange, foto:['angelica','enebro']): se usa la primera.
- Swan (licor) y Vodka: licor.js y vodka.js exponen state() (paso, selecciones, opciones). tv-sync.js lo lee y envía paso, título, texto guía y aromas marcados (con foto si existe en img/botanicos/<nombre sin tildes>.webp). La tele muestra paso X de 7, el texto guía y arma el círculo con lo marcado. Clips de avatar por paso: claves s_pres, s_copa, s_vista, s_nariz, s_boca, s_final, s_cierre en tv-escenas.js (WARHOLA_AVATAR).
- Acto 5 (Huella sensorial): la tele dibuja el diagrama radar grande con los ejes de la edición (E.ejes) y los valores S.rd, animado, con el eje cambiado resaltado y un mensaje. 
- Probado corriendo index.html real en jsdom (Orange, Swan, Vodka) y pasando los estados capturados por tv-sync.js a tv.html. Pendientes: acto 2 (gustos S.gu, retrogusto), acto 3 (pirámide dibujada), acto 6 y 7 (cóctel y perfect serve) como pantallas más ricas.
- Archivos a subir: tv.html, tv-sync.js, index.html, licor.js, vodka.js, control.html, tv-version.txt. Versión 10.

## Producción de contenido
GUION-PRODUCCION-FLOW.md: inventario de imágenes/videos/avatar, formato 16:9, nombres de carpeta (escenas/<edicion>/<momento>-<n>.jpg, escenas/comun/..., avatar/<clave>.mp4), prioridades y plantilla de prompts. Pendiente técnico para Claude cuando haya material: soportar la lista común 'comun' en tv-escenas.js/tv.html y generar tv-escenas.js desde el repositorio.
