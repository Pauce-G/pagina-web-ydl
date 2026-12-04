import { lang } from './lang.js';

const embed = (src) => {
  let m = src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0`;
  m = src.match(/vimeo\.com\/(\d+)/);
  if (m) return `https://player.vimeo.com/video/${m[1]}?autoplay=1&dnt=1`;
  m = src.match(/instagram\.com\/(?:reel|reels|p|tv)\/([\w-]+)/);
  if (m) return `https://www.instagram.com/reel/${m[1]}/embed`;
  if (/facebook\.com/.test(src)) return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(src)}&show_text=false&autoplay=true`;
  return '';
};

const titulo = () => (lang() === 'en' ? 'Volunteer welcome video' : 'Video de bienvenida al voluntariado');

function montarArchivo(box, src, sub) {
  if (box.querySelector('video')) return;           
  const v = document.createElement('video');
  v.controls = true;
  v.muted = true;                                     
  v.defaultMuted = true;
  v.autoplay = true;
  v.loop = true;
  v.playsInline = true;
  v.preload = 'metadata';                           
  v.setAttribute('aria-label', titulo());
  v.src = src;
  if (sub) {
    const tr = document.createElement('track');
    tr.kind = 'subtitles'; tr.src = sub; tr.srclang = 'es'; tr.label = 'Español'; tr.default = true;
    v.append(tr);
  }
  v.addEventListener('playing', () => { box.querySelector('.poster')?.remove(); box.querySelector('button.play')?.remove(); }, { once: true });
  box.prepend(v);
  v.play().catch(() => {  });
}

function montarEmbed(box, url) {
  box.querySelector('.poster')?.remove();
  box.querySelector('button.play')?.remove();
  box.insertAdjacentHTML('afterbegin', `<iframe src="${url}" title="${titulo()}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`);
}

export function initVideo(root) {
  root.querySelectorAll('[data-video]').forEach((box) => {
    const src = box.dataset.video, sub = box.dataset.sub, url = embed(src);
    if (!url) {                                        
      const arrancar = () => montarArchivo(box, src, sub);
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); arrancar(); } }, { rootMargin: '200px' });
        io.observe(box);
      } else arrancar();
      box.querySelector('button.play')?.addEventListener('click', arrancar);
      return;
    }
    box.querySelector('button.play')?.addEventListener('click', () => montarEmbed(box, url));
  });
}