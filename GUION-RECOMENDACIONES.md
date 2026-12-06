# Videos cortos de recomendación (uno por edición)

## Para qué sirven
Al generar el sello, la tele hace esto: "Charlie está leyendo tus elecciones…" → muestra el perfil → reproduce el video de la edición que recomienda → después el video de cierre.
Los videos son **generales por edición** (no cambian según la persona): dicen "Mi recomendación para vos: [edición]" y la presentan en una frase. Se necesitan 10, uno por cada gin con cata.

## Formato (igual que los otros clips de Charlie)
Horizontal 16:9, 6 a 8 segundos, con voz, menos de 5 MB, mismo avatar @me, misma ropa y luz. Sin texto en pantalla.
Nombre del archivo: `avatar/rec-<edicion>.mp4`, por ejemplo `avatar/rec-orange.mp4`.

## Frases (10 a 15 palabras cada una)
| Archivo | Frase de Charlie |
|---|---|
| rec-bloody.mp4 | "Mi recomendación para vos: Bloody. Un Bloody Mary hecho gin, con tomate maduro, apio y pimienta tibia." |
| rec-coke.mp4 | "Mi recomendación para vos: Coke. Un gin cristalino que recuerda a una cola, con canela, anís y vainilla." |
| rec-hop.mp4 | "Mi recomendación para vos: Hop. Gin con lúpulo Cascade de la Patagonia: pomelo, hierba fresca y final seco." |
| rec-orange.mp4 | "Mi recomendación para vos: Orange. Naranja recién exprimida y albahaca fresca. Un London Dry fresco, cítrico y herbal." |
| rec-play.mp4 | "Mi recomendación para vos: Play. Un gin estilo japonés con mandarina, melón, frutilla y menta. Frutal y divertido." |
| rec-pure-soap.mp4 | "Mi recomendación para vos: Pure Soap. Lima, coco y vainilla. Un gin limpio y suave, ideal con tónica." |
| rec-rose-cucumber-almond.mp4 | "Mi recomendación para vos: Rose Cucumber Almond. Rosa, pepino y almendra, con un toque de miel de tilo." |
| rec-superstar.mp4 | "Mi recomendación para vos: Superstar. Limón recién cortado, lavanda y pepino. Fresco, floral y muy pop." |
| rec-teddy.mp4 | "Mi recomendación para vos: Old Tom Teddy. Un Old Tom en barrica, golosito: banana, cacao, café y miel." |
| rec-velvet.mp4 | "Mi recomendación para vos: Velvet Bitter. Un bitter artesanal de naranja, pomelo y canela. Amargo y especiado." |

## Plantilla de prompt (adaptar con ChatGPT)
Use @me (Charlie), exact same appearance as the reference avatar, do not change hair or features. Dim elegant tasting atelier, warm amber light, copper details. Cinematic, 16:9 horizontal, medium close-up, almost still camera. He holds up a bottle of [EDICIÓN] (use the attached reference photo of the real bottle: do not change the label, cap or liquid color) and says in Argentine Spanish, calm and warm: "[FRASE]". No on-screen text.

Importante: usar la foto real de cada botella (carpeta img/<edicion>/) como referencia. Si Flow deforma la etiqueta, descartar el clip.

## Cómo se conectan
1. Generar los clips que quieras (no hace falta tener los 10: si falta uno, la tele pasa directo al cierre).
2. Subirlos a la carpeta `avatar/` de GitHub.
3. En `tv-escenas.js`, completar el nombre del archivo en la línea de esa edición, por ejemplo:  "rec_orange":"rec-orange.mp4"
   (o pasale a Claude la lista de archivos y la completa).

Nota: la recomendación sale de comparar los ejes de sabor de cada edición con lo que la persona puntuó. Por ahora el sistema puede recomendar cualquiera de las 10.
