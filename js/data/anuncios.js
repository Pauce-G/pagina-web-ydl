// CARRUSEL DEL INICIO
// PORTADA = primera diapositiva.
export const PORTADA = {
  etiqueta: 'Edición Freedom 250',
  titulo: ['El diálogo', 'también es', 'una forma', 'de liderar'], 
  texto: 'Youth Dialogue Labs Bolivia es un espacio de formación y acción para jóvenes de 18 a 30 años en La Paz, El Alto, Cochabamba y Santa Cruz. No formamos solo participantes: formamos multiplicadores.',
};

// ANUNCIOS activo: true se muestra · false se oculta. Las imágenes van en assets/img/anuncios/ (.jpg).
// afiche: true muestra la imagen completa y cuadrada (para publicaciones de redes), sin recortar.
// tema: 'navidad' (cae nieve), 'etapa' (brillo verde) o '' (normal).
// destacado y nota son opcionales.
export const ANUNCIOS = [
  {
    activo: false,
    tema: 'navidad',
    etiqueta: 'Feliz Navidad',
    titulo: '¡Felices fiestas!',
    texto: 'Esta Navidad celebremos las conexiones, las ideas que nos unen y la esperanza de construir un futuro mejor. Desde Youth Dialogue Labs Bolivia, les deseamos paz, alegría y mucha inspiración.',
    boton: { texto: 'Síguenos en redes', url: '#contacto' },
    imagen: 'assets/img/anuncios/navidad.jpg',
    alt: 'Afiche Feliz Navidad con fotos del equipo de YDL Bolivia: liderazgo, conexión, diálogo, actuar y debatir',
    afiche: true,
  },
  {
    activo: false,
    tema: 'etapa',
    etiqueta: 'La siguiente etapa está por comenzar',
    titulo: '¡Queremos conocerlos más!',
    texto: 'Gracias por ser parte de esta convocatoria. Nos entusiasma conocer las historias, motivaciones e ideas de cada postulante. 🙌',
    destacado: '📩 ¡Muy pronto tendrás noticias nuestras!',
    nota: 'Te compartiremos los detalles de la siguiente etapa. Mantente atent@ a tu correo, incluida la carpeta de spam, y a tu WhatsApp.',
    boton: { texto: 'Escríbenos', url: '#contacto' },
    imagen: 'assets/img/anuncios/siguiente-etapa.jpg',
    alt: 'Afiche: la siguiente etapa está por comenzar. Ya están los seleccionados de YDL Fellow; atentos al correo y WhatsApp',
    afiche: true,
  },
];
