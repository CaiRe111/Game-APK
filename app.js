// Portal de descargas de Kayrelabs Games.
// Lee juegos.json, generos.json (se genera desde generos.md del repo privado)
// y las Releases públicas de Game-APK (etiquetas <juego>-v<versión>).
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

function tarjeta(juego, ultima, generos) {
  const n = document.getElementById('tpl-juego').content.cloneNode(true);
  n.querySelector('.juego').dataset.categoria = juego.categoria || '';
  n.querySelector('.categoria').textContent = generos[juego.categoria] || juego.genero || '';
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

// Nombre de cada categoría por ID, en el orden de generos.md
async function cargarGeneros() {
  try {
    const lista = await (await fetch('generos.json', { cache: 'no-cache' })).json();
    return Object.fromEntries(lista.map(g => [g.id, g.nombre]));
  } catch (e) {
    return {};
  }
}

// Botones para elegir categoría: "Todos" + las categorías que tienen juegos
function filtros(juegos, generos) {
  const nav = document.getElementById('filtros');
  const orden = Object.keys(generos);
  const pos = id => (orden.indexOf(id) + 1) || 999;
  const usadas = [...new Set(juegos.map(j => j.categoria).filter(Boolean))].sort((a, b) => pos(a) - pos(b));
  if (usadas.length < 2) return;
  const elegir = (id, boton) => {
    nav.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === boton));
    document.querySelectorAll('.juego').forEach(t => { t.hidden = id && t.dataset.categoria !== id; });
  };
  for (const id of ['', ...usadas]) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = id ? (generos[id] || id) : 'Todos';
    b.addEventListener('click', () => elegir(id, b));
    nav.append(b);
  }
  elegir('', nav.firstChild);
  nav.hidden = false;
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
    const generos = await cargarGeneros();
    cont.innerHTML = '';
    for (const j of juegos) cont.append(tarjeta(j, ultimaVersion(j.id, releases), generos));
    filtros(juegos, generos);
  } catch (e) {
    cont.innerHTML = `<p class="error">Error al cargar la página. <a href="${RELEASES}">Ver descargas en GitHub</a>.</p>`;
  }
}

iniciar();
