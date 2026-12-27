import { $, $$, prefersReducedMotion } from '../utils/dom.js';

let reloj;
/** Carrusel de la portada: las diapositivas se apilan y se cambia la visible. */
export function initPortada(root) {
  clearInterval(reloj);
  const hero = $('.hero', root), slides = $$('.hero-slide', root);
  if (slides.length < 2) return;
  const puntos = $$('[data-i]', root), pausa = $('[data-pausa]', root);
  let actual = 0, activo = !prefersReducedMotion(), encima = false;
  const ir = (i) => {
    actual = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('on', k === actual));
    puntos.forEach((p, k) => p.setAttribute('aria-current', String(k === actual)));
  };
  const parar = () => clearInterval(reloj);
  const andar = () => { parar(); if (activo && !encima) reloj = setInterval(() => { if (!hero.isConnected) parar(); else ir(actual + 1); }, 7000); };
  const boton = () => { pausa.textContent = activo ? '❚❚' : '▶'; pausa.setAttribute('aria-label', activo ? 'Pausar rotación automática' : 'Reanudar rotación automática'); };
  $$('[data-d]', root).forEach((b) => b.addEventListener('click', () => { ir(actual + Number(b.dataset.d)); andar(); }));
  puntos.forEach((p) => p.addEventListener('click', () => { ir(Number(p.dataset.i)); andar(); }));
  pausa.addEventListener('click', () => { activo = !activo; encima = false; boton(); andar(); });
  const zona = $('.hero-slides', root);
  zona.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { encima = true; parar(); } });
  zona.addEventListener('pointerleave', () => { encima = false; andar(); });
  zona.addEventListener('focusin', parar);
  zona.addEventListener('focusout', andar);
  ir(0); boton(); andar();
}
