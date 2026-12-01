/* Chukulat · motor de la presentación */
(() => {
const C = { papel:'#F7EEDD', verde:'#062A12', borgona:'#6A1111', oro:'#DD9E37', terra:'#B74821' };

/* química: átomos en tinta sobre papel */
const at = (x, y, el) => el === 'O'
  ? `<circle cx="${x}" cy="${y}" r="25" fill="${C.borgona}"/><text x="${x}" y="${y + 8}" class="sim">O</text>`
  : `<circle cx="${x}" cy="${y}" r="22" fill="${C.verde}"/><text x="${x}" y="${y + 8}" class="sim">C</text>`;
const enlace = (a, b, doble) => doble
  ? `<path d="M${a[0]} ${a[1] - 6}L${b[0]} ${b[1] - 6}M${a[0]} ${a[1] + 6}L${b[0]} ${b[1] + 6}" stroke="${C.verde}" stroke-width="3"/>`
  : `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${C.verde}" stroke-width="3.5"/>`;
const anillo = (() => {
  const pts = [...Array(6)].map((_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return [Math.cos(a) * 92, Math.sin(a) * 92]; });
  let s = '';
  pts.forEach((p, i) => s += enlace(p, pts[(i + 1) % 6]));
  s += enlace(pts[4], [pts[4][0] + 40, pts[4][1] - 72]);
  [[pts[0], 50, 30], [pts[1], 0, 62], [pts[2], -55, 30], [pts[3], -60, -20]].forEach(([p, dx, dy]) => {
    s += enlace(p, [p[0] + dx * .7, p[1] + dy * .7]);
    s += `<text x="${p[0] + dx}" y="${p[1] + dy + 9}" class="oh">OH</text>`;
  });
  pts.forEach((p, i) => s += at(p[0], p[1], i === 5 ? 'O' : 'C'));
  s += at(pts[4][0] + 40, pts[4][1] - 72, 'C');
  return s;
})();
const etanol = `${enlace([-80, 0], [0, -20])}${enlace([0, -20], [80, 0])}${at(-80, 0, 'C')}${at(0, -20, 'C')}${at(80, 0, 'O')}`;
const co2 = `${enlace([-74, 0], [0, 0], true)}${enlace([0, 0], [74, 0], true)}${at(-74, 0, 'O')}${at(0, 0, 'C')}${at(74, 0, 'O')}`;
const quimica = `
<style>
  .sim{font:600 22px var(--sans);text-anchor:middle;fill:${C.papel}}
  .oh{font:italic 30px var(--serif);text-anchor:middle;fill:${C.borgona}}
  .nm{font:600 15px var(--sans);letter-spacing:.32em;text-anchor:middle;fill:rgba(6,42,18,.6)}
  #quimica .m{transition:transform 1.4s var(--suave),opacity 1s ease;transform-box:view-box}
  #quimica .glu{transform-origin:420px 570px}
  #quimica.p1 .glu{transform:translate(540px,0) scale(.42)}
  #quimica.p2 .glu{transform:translate(540px,0) scale(.1);opacity:0}
  #quimica .cel{opacity:0;transform:scale(.6);transform-origin:960px 570px}
  #quimica.p1 .cel{opacity:1;transform:none}
  #quimica .sale{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.2)}
  #quimica.p2 .eta, #quimica.p3 .dio{opacity:1;transform:none}
  #quimica .respira{animation:respira 6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
  #quimica .late{animation:late 3s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
  @keyframes respira{50%{transform:translateY(-10px) rotate(3deg)}}
  @keyframes late{50%{transform:scale(1.04)}}
</style>
<g class="m glu"><g transform="translate(420 570)"><g class="respira">${anillo}</g><text y="200" class="nm">GLUCOSA</text></g></g>
<g class="m cel"><g class="late">
  <ellipse cx="960" cy="570" rx="170" ry="140" fill="${C.oro}" fill-opacity=".12" stroke="${C.oro}" stroke-width="2.5"/>
  <ellipse cx="1112" cy="452" rx="58" ry="46" fill="${C.oro}" fill-opacity=".1" stroke="${C.oro}" stroke-width="2"/>
  <circle cx="920" cy="610" r="30" fill="${C.oro}" fill-opacity=".35"/></g>
  <text x="960" y="755" class="nm">LEVADURA · SIN OXÍGENO</text></g>
<g class="m sale eta" style="--dx:-530px;--dy:110px;transform-origin:1490px 470px"><g transform="translate(1490 470)"><g class="respira">${etanol}</g><text y="70" class="nm">ETANOL</text></g></g>
<g class="m sale eta" style="--dx:-560px;--dy:-100px;transition-delay:.25s;transform-origin:1520px 670px"><g transform="translate(1520 670)"><g class="respira" style="animation-delay:-2s">${etanol}</g><text y="70" class="nm">ETANOL</text></g></g>
<g class="m sale dio" style="--dx:-340px;--dy:180px;transform-origin:1300px 380px"><g transform="translate(1300 380)"><g class="respira" style="animation-delay:-1s">${co2}</g></g></g>
<g class="m sale dio" style="--dx:-620px;--dy:200px;transition-delay:.25s;transform-origin:1580px 350px"><g transform="translate(1580 350)"><g class="respira" style="animation-delay:-3s">${co2}</g><text x="-140" y="-50" class="nm">DIÓXIDO DE CARBONO</text></g></g>`;

/* plantillas */
const escenaEl = document.getElementById('escena');
escenaEl.innerHTML = escenaEl.innerHTML
  .replace('<div class="capa mast" aria-label="Chukulat"></div>',
    '<div class="capa mast" aria-label="Chukulat">' + [...'Chukulat'].map((l, i) => `<span style="transition-delay:${.2 + i * .07}s">${l}</span>`).join('') + '</div>')
  .replace('{{quimica}}', quimica);

/* fotos reales: si existe fotos/<nombre>.jpg|png|jpeg|webp, se muestra encima */
document.querySelectorAll('[data-foto]').forEach(m => {
  const exts = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG'];
  const prueba = (i) => {
    if (i >= exts.length) return;
    const img = new Image();
    img.onload = () => { img.className = 'real'; m.appendChild(img); };
    img.onerror = () => prueba(i + 1);
    img.src = `${m.dataset.foto}.${exts[i]}`;
  };
  prueba(0);
});

/* escalado */
const ajustar = () => {
  const m = document.getElementById('marco');
  const s = Math.min(m.clientWidth / 1920, m.clientHeight / 1080);
  escenaEl.style.transform = `translate(-50%,-50%) scale(${s})`;
};
addEventListener('resize', ajustar); ajustar();

/* navegación */
const secs = [...document.querySelectorAll('section')];
let i = 0, paso = 0, ocupado = false;
const captura = location.search.includes('captura');
if (captura) { const st = document.createElement('style'); st.textContent = '*{transition:none!important;animation:none!important}'; document.head.appendChild(st); }
const pasosDe = s => +s.dataset.pasos || 0;

function aplicar(s, p) {
  s.dataset.paso = p;
  for (let k = 1; k <= 6; k++) s.classList.toggle('p' + k, p >= k);
  s.querySelectorAll('[data-p]').forEach(e => e.classList.toggle('on', +e.dataset.p <= p && (s.id !== 'proceso' || +e.dataset.p === p)));
  s.querySelectorAll('[data-ver]').forEach(e => { const [a, b] = e.dataset.ver.split('-').map(Number); e.classList.toggle('vis', p >= a && p <= b); });
  s.querySelectorAll('.pasos li').forEach(li => { const n = +li.dataset.n; li.classList.toggle('ahora', n === p); li.classList.toggle('hecho', n < p); });
  s.querySelectorAll('.ecuacion span').forEach((e, k) => e.classList.toggle('on', k <= p));
  vida[s.id]?.paso?.(p);
}
function mostrar(n, p) {
  const s = secs[n];
  secs.forEach(o => { if (o !== s) { o.classList.remove('activa'); setTimeout(() => o.classList.contains('activa') || o.classList.remove('dentro'), 950); vida[o.id]?.stop?.(); } });
  s.classList.remove('dentro');
  s.classList.add('activa');
  aplicar(s, p);
  void s.offsetWidth;
  if (captura) s.classList.add('dentro');
  else requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add('dentro')));
  vida[s.id]?.start?.();
  i = n; paso = p;
  history.replaceState(null, '', '#' + (n + 1));
  document.getElementById('notas').textContent = s.dataset.notas || '';
}
function ir(n, p = 0) {
  if (n < 0 || n >= secs.length || n === i || ocupado) return;
  ocupado = true; mostrar(n, p); setTimeout(() => ocupado = false, 500);
}
const sig = () => { if (ocupado) return; const s = secs[i]; if (paso < pasosDe(s)) aplicar(s, ++paso); else ir(i + 1); };
const ant = () => { if (ocupado) return; const s = secs[i]; if (paso > 0) aplicar(s, --paso); else if (i > 0) ir(i - 1, pasosDe(secs[i - 1])); };

let num = '';
addEventListener('keydown', e => {
  const k = e.key;
  if (['ArrowRight', 'ArrowDown', ' ', 'PageDown'].includes(k) || (k === 'Enter' && !num)) { e.preventDefault(); sig(); }
  else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); ant(); }
  else if (k === 'Home') ir(0);
  else if (k === 'End') ir(secs.length - 1, pasosDe(secs.at(-1)));
  else if (/^[0-9]$/.test(k)) num += k;
  else if (k === 'Enter' && num) { ir(+num - 1); num = ''; }
  else if (k === 'n' || k === 'N') document.getElementById('notas').classList.toggle('ver');
  else if (k === 'b' || k === 'B' || k === '.') { const b = document.getElementById('negro'); b.style.display = b.style.display === 'block' ? 'none' : 'block'; }
  else if (k === 'f' || k === 'F') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
});
escenaEl.addEventListener('click', e => { (e.clientX < innerWidth * .3) ? ant() : sig(); });
let x0 = null;
escenaEl.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
escenaEl.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) { e.preventDefault(); dx < 0 ? sig() : ant(); } });
escenaEl.addEventListener('contextmenu', e => { e.preventDefault(); ant(); });

/* vida: burbujas de CO2 en química */
const vida = {};
(() => { // carrusel de fotos de marca en el cierre
  const fotos = [...document.querySelectorAll('#cierre .carrusel img')];
  let k = 0, t = null;
  vida.cierre = {
    start() { if (t) return; t = setInterval(() => { fotos[k].classList.remove('vis'); k = (k + 1) % fotos.length; fotos[k].classList.add('vis'); }, 3800); },
    stop() { clearInterval(t); t = null; },
  };
})();
(() => {
  const cv = document.querySelector('#quimica .burbujas'), cx = cv.getContext('2d');
  let on = false, fuerte = false, bs = [];
  const nueva = () => ({ x: 960 + (Math.random() - .5) * 220, y: 450, r: 3 + Math.random() * 8, v: .7 + Math.random() * 1.4, f: Math.random() * 6 });
  function cuadro() {
    if (!on) return;
    cx.clearRect(0, 0, 1920, 1080);
    if (fuerte && Math.random() < .3) bs.push(nueva());
    bs = bs.filter(b => b.y > 330);
    bs.forEach(b => {
      b.y -= b.v; b.f += .03;
      cx.beginPath(); cx.arc(b.x + Math.sin(b.f) * 8, b.y, b.r, 0, 7);
      cx.strokeStyle = `rgba(221,158,55,${Math.min(1, (b.y - 330) / 80)})`; cx.lineWidth = 1.6; cx.stroke();
    });
    requestAnimationFrame(cuadro);
  }
  vida.quimica = {
    start() { if (!on) { on = true; requestAnimationFrame(cuadro); } },
    stop() { on = false; },
    paso(p) { fuerte = p >= 3; },
  };
})();

const [hs, hp] = location.hash.slice(1).split('.');
const h = parseInt(hs) - 1;
const n0 = h >= 0 && h < secs.length ? h : 0;
mostrar(n0, Math.min(+hp || 0, pasosDe(secs[n0])));
})();
