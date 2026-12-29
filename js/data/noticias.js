export const CATEGORIAS = ['Todas', 'Noticias', 'Eventos'];

export const NOTICIAS = [
    {
    id: 'video-tiktok-1',
    categoria: 'Noticias',
    video: 'https://www.tiktok.com/@ydlbolivia/video/7721914243435498804',
    titulo: 'Título del video',
    resumen: 'Una explicación corta.',
    datos: [],
    acciones: [],
  },
  {
    id: 'convocatoria-cerrada',
    categoria: 'Noticias',
    titulo: 'Cerró la convocatoria Beca YDL Fellow 2026–2027',
    resumen: 'Las postulaciones cerraron el 13 de diciembre de 2026. Gracias a quienes postularon. Anunciaremos aquí la próxima apertura.',
    datos: [{ icono: 'clock', texto: 'Postulaciones cerradas' }],
    acciones: [],
  },
  {
    id: 'en-vivo-fellow',
    categoria: 'Eventos',
    flyer: 'live-fellow',
    alt: 'Afiche del En Vivo de la Beca YDL Fellow: lunes 7 de diciembre, 20:30, por Facebook',
    titulo: 'En Vivo sobre la Beca YDL Fellow',
    resumen: 'Actividad de la convocatoria 2026–2027 para resolver dudas sobre la beca.',
    datos: [
      { icono: 'calendar', texto: 'Lunes 7 de diciembre' },
      { icono: 'facebook', texto: 'Por Facebook' },
    ],
    acciones: [{ texto: 'Ver en Facebook', url: 'https://www.facebook.com/share/p/17yDPN9yph/' }],
  },
    {
    id: 'en-vivo-fellow',
    categoria: 'Eventos',
    flyer: 'live-fellow',
    alt: 'Afiche del En Vivo de la Beca YDL Fellow: lunes 7 de diciembre, 20:30, por Facebook',
    titulo: 'En vivo: resuelve tus dudas sobre la Beca YDL Fellow',
    resumen: 'Sabemos que tienen muchas preguntas sobre la Beca YDL Fellow. Te invitamos a nuestro En Vivo para conocer la convocatoria y resolver cada una de tus dudas.',
    datos: [
      { icono: 'calendar', texto: 'Lunes 7 de diciembre' },
      { icono: 'clock', texto: '20:30 (hora de Bolivia)' },
      { icono: 'facebook', texto: 'En vivo por Facebook' },
    ],
    acciones: [{ texto: 'Ver en Facebook', url: 'https://www.facebook.com/share/p/17yDPN9yph/' }],
  },
];
