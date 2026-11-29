# Warhola · TV sincronizada con la cata

Archivos (copiar al lado de index.html): tv.html, control.html, tv-comun.js, tv-sync.js, tv-escenas.js, supabase-tv.sql

1. Supabase > SQL Editor: correr supabase-tv.sql (crea/actualiza la tabla tv_estado).
2. Confirmar que tienda.js expone window.WARHOLA_TIENDA.supabase = {url, anonKey}. Si los nombres son otros, ajustar las dos primeras líneas de tv-comun.js.
3. En index.html, justo después de <script src="tienda.js"></script>, agregar:
   <script src="tv-comun.js"></script><script src="tv-sync.js"></script>
   No hay que tocar nada más: tv-sync.js mira window.S (S.a acto, S.n notas, S.P pirámide, S.ck coctel) y window.E (edición) cada 0,6 s.
4. Publicar todo junto. En la tele abrir tv.html: muestra un QR que abre index.html?tv=SALA. Al abrir la app así, aparece abajo a la izquierda una pastilla "Tele · SALA" (tocarla desconecta).
5. Probar: elegir una edición y avanzar por los actos. Verificar que S.n, S.b (boca) y S.rn (retronasal) contienen ids de notas (n1, n2...); la cata tiene 8 actos (S.a de 0 a 7) y S.ck el coctel; si no, ajustar la función snap() de tv-sync.js.
6. Escenas propias: subir archivos y listarlos en tv-escenas.js (inicio, a1..a6, todas). Videos .mp4/.webm cortos y livianos.

7. Puntos y acordes: tv-sync.js llama a las funciones globales xp(), lvl() y coll() de index.html (puntos, nivel y acordes descubiertos). Si alguna no existe en la versión publicada, la tele no muestra esos datos pero no se rompe.
8. Avatar (clips horizontales 16:9, ver PROMPTS-AVATAR-FLOW.md): videos en la carpeta avatar/, nombres en tv-escenas.js (ver PROMPTS-AVATAR-FLOW.md). El sonido se activa con el botón de la portada.

control.html sigue sirviendo como control remoto manual: tv.html?sala=XXXX / control.html?sala=XXXX.

Estado completo y pendientes: HANDOFF.md
