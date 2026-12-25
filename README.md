# Game-APK · Kayrelabs Games

Página pública de los juegos de **Kayrelabs Games**: se juegan en el navegador (PC o celular) o se descargan como APK para Android.

🌐 **https://game.kayrelabs.com**

## Juegos

| Juego | Género | Modo |
|---|---|---|
| Instinto Feroz | Peleas 2D | Un jugador |
| Zona Cero: Defensa | Shooter de oleadas | Un jugador |
| Zona Cero: Supervivencia | Supervivencia | Un jugador |
| Dos Mundos | Plataformas 2D | Un jugador |
| Pixel Live | Mascota virtual y gestión | Un jugador |
| WarDrone | Combate de drones 3D | Un jugador |
| Zona Cero: Última Torre (realidad aumentada, solo APK) | Defensa en realidad aumentada | Un jugador |
| Zona Cero: Brecha (realidad aumentada, solo APK) | Shooter en realidad aumentada | Un jugador |

Las descargas están en [Releases](https://github.com/CaiRe111/Game-APK/releases): cada versión tiene la etiqueta `<juego>-v<versión>` e incluye el `.apk` (para instalar directo) y el `.zip`.

## Cómo jugar

**En el navegador (PC o celular):** abre https://game.kayrelabs.com y toca **▶ Jugar en web** (o entra a `https://game.kayrelabs.com/jugar/<juego>/`). En PC se juega con teclado y mouse.

**En Android (APK):**

1. Desde el celular Android, abre https://game.kayrelabs.com y toca **Descargar APK**.
2. Abre el archivo descargado. Si lo pide, permite **"Instalar apps de origen desconocido"** para el navegador.
3. Toca **Instalar**. Para actualizar, instala la versión nueva encima.

Son versiones de desarrollo: pueden tener errores.

## Cómo funciona este repo

**No editar aquí.** Todo el contenido se genera automáticamente desde el repo privado de desarrollo (carpeta `portal/`); los cambios manuales se sobrescriben.

```
Repo privado (desarrollo)                         Este repo (Game-APK)
 portal/ cambia en main ── portal.yml ──────────►  index.html, app.js, estilos.css, juegos.json, img/
 version.txt de un juego ── build-apk.yml ──────►  Releases <juego>-v<versión> (APK + ZIP)
                                                    y jugar/<juego>/ (versión web)
                                                    │
                                                    └─ GitHub Pages (main) ─► game.kayrelabs.com
```

| Archivo | Función |
|---|---|
| `index.html` | Estructura de la página y plantilla de cada tarjeta de juego |
| `estilos.css` | Estilos (adaptados a celular) |
| `app.js` | Lee `juegos.json` y pide a la API de GitHub las Releases de este repo; muestra la versión más alta de cada juego con sus botones de descarga |
| `juegos.json` | Lista de juegos (nombre, categoría, género, modo, orientación, descripción) |
| `generos.json` | Categorías y su orden (se genera desde la lista de géneros del repo privado); la página las usa para etiquetar y filtrar los juegos |
| `jugar/<juego>/` | Versión web de cada juego (la escriben los workflows; `version.txt` indica la versión) |
| `img/` | Logo, favicon, ícono (192×192) y portada (960×540, captura del juego) de cada juego |
| `CNAME` | Dominio `game.kayrelabs.com` |
| `.nojekyll` | Publica los archivos tal cual |

- **Hosting:** GitHub Pages desde la rama `main` (carpeta raíz). Página estática: HTML, CSS y JavaScript sin frameworks ni compilación.
- **Dominio:** DNS en Cloudflare, `CNAME game → caire111.github.io`, modo *DNS only*.
- **Publicación:** GitHub Actions del repo privado con el secreto `GAME_APK_TOKEN` (token fine-grained con `Contents: Read and write` sobre este repo).
