# Charlie, guía de la cata · prompts para Flow (versión 2, horizontal)

## Reglas (ajustadas con la devolución de ChatGPT)
- **Formato 16:9 horizontal.** La tele del local está girada: la página ya se acomoda sola a vertical, así que los clips horizontales sirven en las dos.
- **Avatar real:** usar @me (Charlie) sin cambiarle pelo ni aspecto, y la misma voz en todos los clips.
- **Frases de 10 a 15 palabras, máximo 8 segundos.** Tienen que sonar a conversación, no a guion, con una pausa antes o después.
- **Charlie es un evento, no el fondo:** habla al recibir, al cambiar de acto y al celebrar un acorde. Después la tele vuelve a las imágenes.
- **Nada de "ganaste", "sumaste puntos" ni "apurate".** Invitar a disfrutar con calma.
- Sin texto en pantalla ni subtítulos. Cada video, menos de 5 MB.

## Plantilla (pegar al principio de cada prompt)
Use @me (Charlie), exact same appearance as the reference avatar, do not change hair or features. Dim elegant tasting atelier, warm amber light, copper details, gin bottles softly out of focus. Cinematic, 16:9 horizontal, shallow depth of field, almost still camera. No on-screen text. Spoken Spanish (Argentina, rioplatense), warm and calm, natural pauses. Action: [ACCIÓN]. He/she says: "[FRASE]"

## Clips y frases
| Archivo | Momento | Acción | Frase |
|---|---|---|---|
| respira.mp4 | Respiración inicial | Closes eyes, breathes in slowly, opens eyes | "Antes de empezar, cerrá los ojos un segundo. Inhalá… y exhalá." |
| inicio.mp4 | Acto 0 Atelier | Warm welcome, small gesture toward the bottles | "Bienvenido al atelier de Warhola. Yo te acompaño en cada paso." |
| a1.mp4 | Acto 1 Nariz | Holds an imaginary glass near the nose, eyes half closed | "Acercá la nariz a la copa. Primero lo grande, después lo sutil." |
| a2.mp4 | Acto 2 Boca | Tiny sip, savors it | "Ahora la boca. Un sorbito chico, y dejá que se abra." |
| a3.mp4 | Acto 3 Pirámide | Draws rising layers in the air | "Lo liviano sale primero. Lo que persiste llega al final." |
| a4.mp4 | Acto 4 Acordes | Brings two fingers together, curious | "Probá combinar aromas. Cuando dos se llevan bien, se nota." |
| a5.mp4 | Acto 5 Huella | Looks at the viewer, proud nod | "Mirá tu huella: esto es lo que encontraste." |
| a6.mp4 | Acto 6 Revelación | Presents with an open hand | "Llegó la revelación: este es el coctel que armaste." |
| a7.mp4 | Acto 7 Tu sello | Soft smile, slow nod | "Este es tu sello. Gracias por esta cata." |
| acierto_01.mp4 | Acorde descubierto | Lights up, small gesture | "¡Ahí está! Encontraste una de las relaciones que hacen único a este gin." |
| acierto_02.mp4 | idem | Nods slowly | "Muy bien. Cuando dos aromas se encuentran, aparece algo nuevo." |
| acierto_03.mp4 | idem | Points lightly at the glass | "Exacto. Ese es uno de los acordes que buscábamos." |
| impulso_01.mp4 | Casi un minuto sin avanzar | Relaxed, gentle smile | "Tomate tu tiempo. A veces volver a oler descubre algo nuevo." |
| impulso_02.mp4 | idem | Open hand toward the glass | "No hay apuro. Volvé a la copa y fijate qué aroma aparece." |
| impulso_03.mp4 | idem | Calm pause, looks at camera | "La cata también tiene sus silencios. Seguí cuando quieras." |

Una sola biblioteca de Charlie sirve para las 12 ediciones. Las fotos, botánicos, acordes y cocteles cambian solos según el gin elegido.

## Sonido en la tele
Hay que apretar una vez "Activar sonido" en la portada con el control remoto. Si el navegador igual bloquea el audio, el video corre sin sonido en lugar de congelarse.

## Prueba chica antes de gastar créditos
1. Generar solo `inicio.mp4`. 2. Subirlo a `avatar/` y escribir `inicio:"inicio.mp4"` en `tv-escenas.js`. 3. Probarlo en la tele real. 4. Si anda, generar el resto.
