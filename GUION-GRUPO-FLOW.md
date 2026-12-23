# Clips opcionales de Charlie para la cata en grupo y el Rosco

La tele ya usa **dos clips que tenés**: al tocar "Empezar" en un grupo suena `respira.mp4` (a pantalla completa, saltable) y antes del final suena `disfrute.mp4` (el "¡Salud!"). Los clips de abajo son **opcionales**: si el archivo no existe, simplemente no pasa nada.

Todos son **cortos (4 a 6 segundos)**, horizontales 16:9, con voz, menos de 3 MB. Aparecen en un cuadrito en la esquina de la tele, sin cortar el juego. Charlie (@me), misma ropa y luz que los otros clips.

| Archivo | Cuándo suena | Frase sugerida |
|---|---|---|
| g_trampa.mp4 | Alguien elige un aroma falso | "¡Te la hice! Ese aroma no estaba en la copa." |
| g_lider.mp4 | Alguien pasa al primer puesto | "¡Ojo! Alguien se está escapando en el ranking." |
| g_acorde.mp4 | Alguien descubre un acorde | "¡Ahí está! Acaban de descubrir un acorde." |
| g_brindis.mp4 | En el brindis del grupo (Momento Charlie) | "¡Levanten las copas! Un brindis por esta cata." |
| r_carta.mp4 | Sale una Carta Charlie en el Rosco | "¡Carta Charlie! A ver qué les toca…" |
| r_fin.mp4 | Termina el Rosco | "¡Se terminó el rosco! Qué partidazo." |

Para evitar que sea pesado, la tele no repite estos clips más de uno cada 20 segundos.

## Plantilla de prompt para Flow
Use @me (Charlie), exact same appearance as the reference avatar, do not change hair or features. Dim elegant tasting atelier, warm amber light. Cinematic, 16:9 horizontal, medium close-up, almost still camera. He looks at the camera with a playful, warm smile and says in Argentine Spanish: "[FRASE]". 4 to 6 seconds. No on-screen text.

## Cómo se activan
1. Generá los clips y guardalos en la carpeta `avatar/` de GitHub con esos nombres.
2. En `tv-escenas.js`, completá el nombre en la línea correspondiente (por ejemplo `g_trampa:"g_trampa.mp4"`), o pasale a Claude la lista de archivos y lo completa.
