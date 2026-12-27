import { $, $$ } from './utils/dom.js';
import { CONVOCATORIAS } from './data/convocatorias.js';
import { initTheme } from './modules/theme.js';
import { initLang, setLang, lang, traducir, t } from './modules/lang.js';
import { initNav } from './modules/nav.js';
import { initRouter, refrescar } from './modules/router.js';
import { initVideo } from './modules/video.js';
import { initMotion, initScroll } from './modules/motion.js';

initLang();
initTheme($('#theme'));
const nav = initNav({ list: $('#navlist'), nav: $('#nav'), btn: $('#menu') });
// El botón de la cabecera dice "Postular" solo cuando hay una convocatoria abierta.
if (!CONVOCATORIAS.some((c) => c.estado === 'abierta')) $('header .post').textContent = 'Convocatoria';
const fijo = [$('header'), $('footer'), $('.skip')];
const aplicarIdioma = () => {
  fijo.forEach(traducir);
  $$('#langs [data-l]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.l === lang())));
  const meta = $('meta[name="description"]');
  meta.__es ??= meta.content;
  meta.content = lang() === 'es' ? meta.__es : t(meta.__es);
};
aplicarIdioma();
$$('#langs [data-l]').forEach((b) => b.addEventListener('click', async () => {
  if (b.dataset.l === lang()) return;
  setLang(b.dataset.l);
  aplicarIdioma();
  await refrescar();
}));
initRouter({ app: $('#app'), onChange: (id) => { nav.cerrar(); nav.marcar(['equipo', 'aliados'].includes(id) ? 'nosotros' : id); initMotion($('#app')); initVideo($('#app')); } });
initScroll();

$('.skip').addEventListener('click', (e) => { e.preventDefault(); $('#app').focus(); });


const cab = $('header');
new ResizeObserver(() => document.documentElement.style.setProperty('--cab', cab.offsetHeight + 'px')).observe(cab);
addEventListener('scroll', () => cab.classList.toggle('scrolled', scrollY > 8), { passive: true });
