import { $, $$, prefersReducedMotion } from '../utils/dom.js';
export function initCarousel(car) {
  if (!car || car.dataset.multi !== 'true') return;
  const tr = $('.track', car), dots = $$('.dots button', car), pp = $('#pp', car), n = dots.length;
  const rm = prefersReducedMotion(), idx = () => Math.round(tr.scrollLeft / tr.clientWidth);
  const go = (i) => tr.scrollTo({ left: ((i + n) % n) * tr.clientWidth, behavior: rm ? 'auto' : 'smooth' });
  const mark = () => dots.forEach((d, i) => d.setAttribute('aria-current', String(i === idx())));
  let t, play = !rm;
  const stop = () => clearInterval(t), start = () => { if (play) t = setInterval(() => go(idx() + 1), 6000); };
  tr.addEventListener('scroll', mark, { passive: true }); mark();
  $$('[data-d]', car).forEach((b) => b.addEventListener('click', () => { stop(); go(idx() + Number(b.dataset.d)); }));
  dots.forEach((d, i) => d.addEventListener('click', () => { stop(); go(i); }));
  pp.addEventListener('click', () => { play = !play; pp.textContent = play ? '❚❚' : '▶'; pp.setAttribute('aria-label', play ? 'Pausar rotación automática' : 'Reanudar rotación automática'); stop(); start(); });
  car.addEventListener('mouseenter', stop); car.addEventListener('mouseleave', () => { stop(); start(); }); car.addEventListener('focusin', stop);
  start();
}
