import { $, $$, prefersReducedMotion } from '../utils/dom.js';

let io;
const miles = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

function contar(el) {
  const m = el.dataset.final.match(/^(\d[\d.]*)(.*)$/);
  if (!m) return;
  const meta = Number(m[1].replace(/\./g, '')), sufijo = m[2], dur = 1500, t0 = performance.now();
  const paso = (t) => {
    const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = miles(meta * e) + sufijo;
    if (k < 1) requestAnimationFrame(paso); else el.textContent = el.dataset.final;
  };
  requestAnimationFrame(paso);
}

function paralaje(hero) {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
  const bucle = () => {
    x += (tx - x) * 0.08; y += (ty - y) * 0.08;
    hero.style.setProperty('--mx', x.toFixed(3));
    hero.style.setProperty('--my', y.toFixed(3));
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(bucle) : 0;
  };
  const mover = (e) => {
    const r = hero.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    if (!raf) raf = requestAnimationFrame(bucle);
  };
  hero.addEventListener('pointermove', mover, { passive: true });
  hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(bucle); });
}

export function initMotion(root) {
  io?.disconnect();
  if (prefersReducedMotion()) return;
  io = new IntersectionObserver((entradas) => entradas.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    if (e.target.matches('.stat b')) contar(e.target); else e.target.classList.add('in');
  }), { threshold: 0.35 });
  $$('.stat b', root).forEach((b) => { b.dataset.final = b.textContent; b.textContent = '0' + (b.textContent.match(/\D+$/)?.[0] ?? ''); io.observe(b); });
  $$('.unveil', root).forEach((el) => io.observe(el));
  const hero = $('.hero', root);
  if (hero) paralaje(hero);
}

export function initScroll() {
  const barra = $('.progress');
  let pendiente = false;
  const act = () => {
    pendiente = false;
    const alto = document.documentElement.scrollHeight - innerHeight;
    barra?.style.setProperty('--p', alto > 0 ? Math.min(1, scrollY / alto).toFixed(4) : 0);
    const hero = $('.hero');
    if (hero && !prefersReducedMotion()) hero.style.setProperty('--sy', Math.min(1, scrollY / 700).toFixed(3));
  };
  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(act); } }, { passive: true });
  addEventListener('resize', act, { passive: true });
  act();
}
