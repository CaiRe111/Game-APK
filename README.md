# Game-APK · Kayrelabs Games

Página pública de descarga de los juegos para Android de **Kayrelabs Games**.

🌐 **https://game.kayrelabs.com**

## Juegos

| Juego | Género | Modo |
|---|---|---|
| Instinto Feroz | Peleas 2D | Un jugador |
| Zona Cero: Defensa | Shooter de oleadas | Un jugador |
| Zona Cero: Supervivencia | Supervivencia | Un jugador |

Las descargas están en [Releases](https://github.com/CaiRe111/Game-APK/releases): cada versión tiene la etiqueta `<juego>-v<versión>` e incluye el `.apk` (para instalar directo) y el `.zip`.

## Cómo instalar

1. Desde el celular Android, abre https://game.kayrelabs.com y toca **Descargar APK**.
2. Abre el archivo descargado. Si lo pide, permite **"Instalar apps de origen desconocido"** para el navegador.
3. Toca **Instalar**. Para actualizar, instala la versión nueva encima.

Son versiones de desarrollo: pueden tener errores.

## Cómo funciona este repo

- **No editar aquí:** todo el contenido se genera automáticamente desde el repo privado de desarrollo (carpeta `portal/`) y los cambios manuales se sobrescriben.
- La página (`index.html`, `app.js`, `estilos.css`, `juegos.json`, `img/`) se publica con **GitHub Pages** desde la rama `main`, con el dominio `game.kayrelabs.com` (archivo `CNAME`; DNS en Cloudflare: `CNAME game → caire111.github.io`, modo *DNS only*).
- `app.js` lee los juegos de `juegos.json` y la última versión de cada uno desde las Releases de este repo.
- Cada versión nueva de un juego se compila en el repo privado y se publica aquí automáticamente con GitHub Actions (secreto `GAME_APK_TOKEN` en el repo privado).
