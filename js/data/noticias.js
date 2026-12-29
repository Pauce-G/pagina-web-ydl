export const CATEGORIAS = ['Todas', 'Noticias', 'Eventos'];

export const NOTICIAS = [
   {
    id: 'navidad-2026',
    categoria: 'Noticias',
    flyer: 'navidad',
    alt: 'Afiche Feliz Navidad con fotos del equipo de YDL Bolivia',
    titulo: '¡Felices fiestas! ❤️',
    resumen: 'Esta Navidad celebremos las conexiones, las ideas que nos unen y la esperanza de construir un futuro mejor. Desde Youth Dialogue Labs Bolivia, les deseamos paz, alegría y mucha inspiración.',
    datos: [
       { icono: 'facebook', texto: 'Publicado en Facebook' },
      { icono: 'instagram', texto: 'Publicado en Instagram' },
    ],
    acciones: [{ texto: 'Ver en Facebook', url: 'https://www.facebook.com/share/p/1ABjNHjmW9/' }],
  },
    {
    id: 'fase-entrevistas',
    categoria: 'Noticias',
    flyer: 'siguiente-etapa',
    alt: 'Anuncio de la fase de entrevistas de YDL Fellow',
    titulo: 'Estamos en la fase de entrevistas 📩',
    resumen: 'Gracias por ser parte de esta convocatoria. Invitamos a todos los postulantes a estar atentos a su correo electrónico y WhatsApp, donde contactaremos a los seleccionados. ¡Gracias por ser parte de esta experiencia! 🚀',
    datos: [ { icono: 'globe', texto: 'Publicado en todas nuestras redes' }, ],
    acciones: [{ texto: 'Ver en TikTok', url: 'https://www.tiktok.com/@ydlbolivia/video/7721914243435498804' }],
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
  {
    id: 'convocatoria-abierta',
    categoria: 'Noticias',
    flyer: 'beca-fellow',
    alt: 'Afiche de la convocatoria abierta Beca YDL Fellow, cohorte 2026–2027, modalidad híbrida',
    titulo: 'Convocatoria Beca YDL Fellow 2026–2027 abierta',
    resumen: 'Accede a formación gratuita, mentorías y experiencias en liderazgo, diálogo y comunicación digital responsable. Para jóvenes de 18 a 30 años que viven en La Paz, El Alto, Cochabamba o Santa Cruz.',
    datos: [
      { icono: 'clock', texto: 'Postula hasta el 13 de diciembre de 2026' },
      { icono: 'pin', texto: 'Modalidad híbrida' },
    ],
    acciones: [
      { texto: 'Postular', url: 'https://bit.ly/Postulaci%C3%B3nBecaYDL' },
      { texto: 'Ver convocatoria', url: 'https://bit.ly/ConvocatoriaBecaFellowYDL', ghost: true },
    ],
  },
];
