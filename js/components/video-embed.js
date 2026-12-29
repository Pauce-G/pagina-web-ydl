/** Convierte el enlace de una publicación en la dirección de su reproductor. Devuelve null si no se puede. */
export function reproductor(enlace = '') {
  let u;
  try { u = new URL(enlace); } catch { return null; }
  const sitio = u.hostname.replace(/^(www|m|web)\./, '');
  let id;
  if (sitio === 'tiktok.com' && (id = u.pathname.match(/\/video\/(\d+)/))) return { src: `https://www.tiktok.com/player/v1/${id[1]}`, vertical: true };
  if (sitio === 'instagram.com' && (id = u.pathname.match(/\/(p|reel|tv)\/([\w-]+)/))) return { src: `https://www.instagram.com/${id[1]}/${id[2]}/embed`, vertical: true };
  if (sitio === 'facebook.com' && /\/(videos|reel|watch)\b/.test(u.pathname)) return { src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(enlace)}&show_text=false`, vertical: u.pathname.includes('/reel/') };
  if (sitio === 'youtube.com' || sitio === 'youtu.be') {
    const v = sitio === 'youtu.be' ? u.pathname.slice(1) : u.searchParams.get('v') ?? u.pathname.match(/\/(?:shorts|live)\/([\w-]+)/)?.[1];
    if (v) return { src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v)}`, vertical: u.pathname.startsWith('/shorts/') };
  }
  return null;
}
