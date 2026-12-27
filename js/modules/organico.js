/* Aparición escalonada de casillas bento; respeta "reducir movimiento". */
export function organico(root) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let n = 0;
  const io = new IntersectionObserver((es) => es.forEach(({ target: el, isIntersecting }) => {
    if (!isIntersecting) return;
    io.unobserve(el); el.classList.remove('og-wait');
    el.animate([{ opacity: 0, translate: '0 40px', scale: '.94' }, { opacity: 1, translate: '0 0', scale: '1' }],
      { duration: 800, delay: (n++ % 4) * 100, easing: 'cubic-bezier(.2,.9,.25,1.15)', fill: 'backwards' });
  }), { threshold: 0.12 });
  root.querySelectorAll('.bt').forEach((el) => { el.classList.add('og-wait'); io.observe(el); });
}
