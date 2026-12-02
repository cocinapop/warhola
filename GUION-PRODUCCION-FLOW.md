# Warhola TV · Guion de producción para Flow

## Resumen para ChatGPT (pegar o subir esto)
La app Warhola es una cata guiada de gin en el celular. La tele del local (pantalla horizontal 16:9; la del negocio está girada, vertical) es la "segunda persona": cambia de escena según lo que la persona hace en el celular, muestra los aromas que marca, un diagrama de su perfil sensorial y un avatar guía (Charlie, el dueño, avatar @me en Flow). Necesitamos **imágenes horizontales, loops cortos y clips del avatar** para que la tele sea una experiencia, no una presentación. Este documento dice qué hace falta, en qué formato y con qué nombre.

## 1. Cómo se usa lo que generemos
La tele ya funciona sola: si no hay material propio, muestra las fotos que ya tiene cada edición (hero, botella, etiqueta, historia, promo) con un zoom lento. Todo lo que generemos **se suma** y reemplaza esas fotos en el momento indicado. Se puede empezar con una sola edición.

Flujo: guion → Flow → comprimir y nombrar → subir a GitHub → Claude arma la lista (`tv-escenas.js`) → la tele lo muestra en su momento.

## 2. Especificaciones
- **Imágenes:** horizontales 16:9, 1920×1080 (1280×720 alcanza). JPG o WEBP, idealmente 300 KB o menos cada una.
- **Videos de escena (opcional, loops):** MP4, 5 a 8 segundos, sin audio, 5 MB o menos. Mejor pocos y buenos: las imágenes ya se mueven con un zoom lento.
- **Clips del avatar:** MP4 horizontal 16:9, 6 a 8 segundos, con voz, 5 MB o menos, con la misma cara y voz en todos. (Frases en PROMPTS-AVATAR-FLOW.md.)
- **Sin texto, logos inventados ni subtítulos dentro de la imagen.** El texto lo pone la app.
- **Nombres, siempre en minúscula y sin tildes:** `escenas/<edicion>/<momento>-<n>.jpg`, por ejemplo `escenas/orange/inicio-1.jpg`. Escenas para todas las ediciones: `escenas/comun/<momento>-<n>.jpg`. Videos: `escenas/orange/revelacion-1.mp4`. Avatar: `avatar/<clave>.mp4`.

## 3. Qué se ve encima de la imagen (para componer bien)
- **Abajo:** barra de progreso, título del acto y mensajes del guía. Dejar el tercio inferior tranquilo y algo oscuro.
- **Centro (actos 1 a 4):** se arma el círculo con las fotos de los aromas que la persona elige. Evitar un sujeto grande justo en el centro.
- **Acto 5:** el diagrama grande ocupa casi toda la pantalla. La escena de ese acto tiene que ser abstracta, calmada y oscura.
- **Fotos verticales:** se muestran enteras sobre un fondo difuso, pero conviene generar todo en horizontal.

## 4. Momentos y dirección artística
Gins (10 ediciones): clave de archivo → qué mostrar.

| Momento | Archivo | Dirección |
|---|---|---|
| Acto 0 Atelier | `inicio` | La botella de la edición como objeto de diseño: luz lenta, texturas y detalles reales del producto. |
| Acto 1 Nariz | `a1` | Botánicos en macro (cáscaras, hojas, flores, semillas), movimientos muy suaves, como si la cámara descubriera aromas. |
| Acto 2 Boca | `a2` | El líquido, la copa, reflejos y textura. Sin gente tomando grandes tragos: la atención está en la percepción. |
| Acto 3 Pirámide | `a3` | Los botánicos ordenados en capas (salida, corazón, boca, fondo). Composición gráfica y sensorial. |
| Acto 4 Acordes | `a4` | Dos elementos separados que se acercan y se combinan en una composición. |
| Acto 5 Huella | `a5` | Abstracta: texturas, luces y sombras, con el color de la edición. Oscura en el centro. |
| Acto 6 Revelación | `a6` | El coctel protagonista: preparación visual, ingredientes, copa y presentación final. |
| Acto 7 Tu sello | `a7` | Cierre personal, cálido. No un puntaje frío. |

Swan (licor) y Vodka tienen una cata propia de 7 pasos. Mismos nombres de archivo: `inicio` = presentación, `a1` = el servicio, `a2` = vista, `a3` = aromas, `a4` = boca, `a5` = el final, `a6` = cierre. Los clips del avatar de esos pasos se llaman `s_pres`, `s_copa`, `s_vista`, `s_nariz`, `s_boca`, `s_final`, `s_cierre`.

## 5. Plan por prioridades (para cuidar créditos)
**Nivel 0, piloto con una sola edición (Orange).** 8 momentos × 2 imágenes = 16 imágenes + el clip `inicio` del avatar. Con eso probamos todo en la tele real antes de gastar más.
**Nivel 1, biblioteca común para las 12 ediciones.** 7 momentos × 3 imágenes = unas 21 imágenes neutras (atelier, botánicos, líquido, capas, abstracta, coctel genérico, cierre). Hoy cada edición tiene su propia lista; Claude agrega que exista una lista común (`comun`) cuando haya material.
**Nivel 2, por edición.** `inicio` (2 imágenes) y `a6` revelación (2 imágenes) específicas de cada gin: 12 × 4 = 48 imágenes. Acá importa la fidelidad del producto.
**Nivel 3, avatar.** Los 11 clips base + 3 variantes de acierto y de impulso (15 clips). Se puede empezar solo con `inicio`, `respira` y un `acierto`.
**Nivel 4, extras.** Loops en video para `inicio` y `a6`. No antes de que lo demás funcione.

Cuántos créditos gasta cada cosa en Flow y qué límites tiene, no lo sé: conviene mirarlo en la herramienta antes de empezar.

## 6. Plantilla de prompt para imágenes (adaptar con ChatGPT)
Cinematic still, 16:9 horizontal, [ESCENA], color palette based on [COLOR DE LA EDICION], warm low light, shallow depth of field, subject placed off-center, calm dark area at the bottom third, no text, no logos, no people drinking.

**Producto fiel:** cuando aparezca una botella o etiqueta real, usar la foto de referencia de `img/<edicion>/` y pedir que *no se modifique* la botella, la etiqueta, la tapa ni el color del líquido. Si Flow la deforma, se descarta.

## 7. Ediciones (datos reales de la app)
| Archivo | Nombre | Color | Aromas clave | Acordes que la definen | Coctel |
|---|---|---|---|---|---|
| bloody | Edición Bloody | #b3261e | Pino y resina / Cáscara seca / Hoja frotada / Tallo crujiente | Verde luminoso / Bosque cítrico / Jugo floral / Salinidad profunda / Calor umami | Bloody Red Snapper de Autor |
| rose-cucumber-almond | Rose Cucumber Almond | #d9617a | Pino y resina / Cáscara seca / Raíz y tierra suave / Pétalos de rosa | Bosque cítrico / Ramo floral / Jardín fresco / Agua cítrica / Perfume de tocador / Infusión de tilo / Confitería de rosas / Rosa y mazapán | Rose & Tonic de la Casa |
| superstar | Superstar | #4b3fd0 | Pino y resina / Limón recién cortado / Lavanda / Pepino fresco | Bosque cítrico / Agua de colonia / Jardín fresco / Agua cítrica / Perfume de tocador / Dulce y cítrico / Dulce y amargo / Raíz que vuelve | Superstar & Tonic |
| orange | Orange | #e05500 | Pino y resina / Naranja recién exprimida / Aceite de cáscara / Albahaca fresca | Naranja y albahaca / Naranja entera / Cáscara y anís / Verde anisado / Bosque cítrico / Naranja fresca / Caramelo de naranja / Naranja amarga / Raíz que vuelve | Orange & Tonic de la Casa |
| play | Play | #e8318a | Pino y resina / Mandarina y lima / Melón maduro / Frutilla | Melón y frutilla / Mandarina mentolada / Melón con menta / Jardín de mentas / Mandarina y jengibre / Frutilla con crema / Menta con vainilla / Esqueleto clásico / Fruta helada / Mandarina picante / Picor cremoso | Play & Tonic |
| coke | Coke | #d1241f | Pino y resina / Naranja / Limón y lima / Canela | Cítricos de cola / Especias de cola / Canela y vainilla / Naranja y canela / Anís y vainilla / Lima y cilantro / Esqueleto clásico / Cola recién abierta / Especias y nuez / Dulce y seco | Coke & Tonic de la Casa |
| hop | Hop | #4f8a2f | Pino y resina / Cono de lúpulo / Pomelo / Cáscara de naranja | Lúpulo y pomelo / Lúpulo en flor / Cítricos al sol / Pomelo y limón / Bosque verde / Campo y flor / Flor sobre raíz / Frescura resinosa / Amargo y dulce / Final amargo y seco | Hop & Tonic de la Casa |
| pure-soap | Pure Soap | #168a9c | Pino y resina / Lima fresca / Coco rallado / Vainilla | Coco y lima / Coco y vainilla / Lima y jengibre / Vainilla y azahar / Flor limpia / Jabón de coco / Lima y azahar / Esqueleto clásico / Cremoso y fresco / Calor y flor | Pure Soap & Tonic de la Casa |
| velvet | Velvet Bitter | #cc2a24 | Naranja / Pomelo / Limón / Canela | Cítricos rojos / Pomelo amargo / Especias de invierno / Naranja y canela / Amargo y dulce / Hierba cítrica / Equilibrio de bitter / Cítrico amargo / Especias y final | Velvet & Tonic |
| teddy | Old Tom Teddy | #b8742e | Banana madura / Vainilla / Cacao / Café | Banana y vainilla / Cacao y café / Miel y caramelo / Caramelo de barrica / Vainilla de barrica / Banana caramelizada / Chocolate con miel / Café y madera / Crema y banana / Dulce y amargo / Tostado y roble | Teddy on the Rocks |
| vodka | Vodka · Vera Orlova | #c8401f | - | - | - |
| swan | Licor · Almendra, naranja y cacao | #c98a3c | - | - | - |

Las fotos de cada aroma ya existen en `img/botanicos/` (130 archivos): se pueden usar de referencia para los macros.

## 8. Cuidado con el alcohol
Imágenes de disfrute con calma: nada de excesos, brindis desmedidos, personas ebrias, menores, ni mensajes que inviten a tomar más. Revisar también las normas de publicidad de alcohol que correspondan a tu país.

## 9. Cómo seguimos
1. Elegir la edición piloto (propongo Orange) y generar sus 16 imágenes + el clip `inicio`.
2. Comprimirlas, nombrarlas como en la sección 2 y subirlas a GitHub.
3. Pasarle a Claude el link del repositorio (si es público) o la lista de archivos: arma `tv-escenas.js` y lo probamos en la tele.
4. Con el piloto aprobado, seguir con el Nivel 1 y el Nivel 2.
