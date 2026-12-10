// Portal de descargas de Kayrelabs Games.
// Lee juegos.json y las Releases públicas de Game-APK (etiquetas <juego>-v<versión>).
const REPO = 'CaiRe111/Game-APK';
const RELEASES = `https://github.com/${REPO}/releases`;

document.getElementById('anio').textContent = new Date().getFullYear();

function compararVersion(a, b) {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d;
  }
  return 0;
}

function ultimaVersion(id, releases) {
  const prefijo = `${id}-v`;
  const lista = releases
    .filter(r => !r.draft && r.tag_name.startsWith(prefijo))
    .map(r => ({ r, ver: r.tag_name.slice(prefijo.length) }))
    .filter(x => /^\d+(\.\d+)*$/.test(x.ver))
    .sort((a, b) => compararVersion(b.ver, a.ver));
  return lista[0] || null;
}

function mb(bytes) {
  return (bytes / 1048576).toFixed(1).replace('.', ',') + ' MB';
}

function enlace(texto, url, clase) {
  const a = document.createElement('a');
  a.className = `boton ${clase}`;
  a.textContent = texto;
  if (url) a.href = url;
  return a;
}

function tarjeta(juego, ultima) {
  const n = document.getElementById('tpl-juego').content.cloneNode(true);
  n.querySelector('.portada').src = `img/${juego.id}-portada.jpg`;
  n.querySelector('.icono').src = `img/${juego.id}-icono.png`;
  n.querySelector('.nombre').textContent = juego.nombre;
  n.querySelector('.etiquetas').textContent = [juego.genero, juego.modo, juego.orientacion].filter(Boolean).join(' · ');
  n.querySelector('.descripcion').textContent = juego.descripcion;
  const acciones = n.querySelector('.acciones');
  const version = n.querySelector('.version');

  if (!ultima) {
    version.textContent = 'Próximamente';
    acciones.append(enlace('Sin descarga aún', null, 'desactivado'));
    return n;
  }
  const { r, ver } = ultima;
  const apk = r.assets.find(a => a.name.endsWith('.apk'));
  const zip = r.assets.find(a => a.name.endsWith('.zip'));
  const fecha = new Date(r.published_at).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
  version.textContent = `Versión ${ver} · ${fecha}` + (apk ? ` · ${mb(apk.size)}` : '');
  if (apk) acciones.append(enlace('Descargar APK', apk.browser_download_url, 'principal'));
  if (zip) acciones.append(enlace(apk ? 'ZIP' : 'Descargar ZIP', zip.browser_download_url, apk ? 'secundario' : 'principal'));
  if (!apk && !zip) acciones.append(enlace('Ver descarga', r.html_url, 'principal'));
  return n;
}

async function iniciar() {
  const cont = document.getElementById('juegos');
  try {
    const juegos = await (await fetch('juegos.json', { cache: 'no-cache' })).json();
    let releases = [];
    try {
      const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`);
      if (!res.ok) throw new Error(res.status);
      releases = await res.json();
    } catch (e) {
      cont.innerHTML = '';
      const p = document.createElement('p');
      p.className = 'error';
      p.innerHTML = `No se pudieron cargar las versiones. <a href="${RELEASES}">Ver descargas en GitHub</a>.`;
      cont.append(p);
      return;
    }
    cont.innerHTML = '';
    for (const j of juegos) cont.append(tarjeta(j, ultimaVersion(j.id, releases)));
  } catch (e) {
    cont.innerHTML = `<p class="error">Error al cargar la página. <a href="${RELEASES}">Ver descargas en GitHub</a>.</p>`;
  }
}

iniciar();
