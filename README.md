# YDL Bolivia - Sitio web 
## Estructura

index.html          Caparazón: cabecera, <main id="app">, pie
styles/             main.css (importa todo) · tokens · base · layout · utilities · components/ (1 por componente)
js/main.js          Punto de entrada
js/data/            CONTENIDO editable (convocatorias, noticias, programas, resultados, nosotros, site)
js/views/           1 archivo por sección (inicio, nosotros, programas, convocatorias, resultados, noticias, contacto)
js/components/      Plantillas reutilizables (tarjetas, botón, preguntas frecuentes, carrusel,
                    foto, page-hero, icons)
js/modules/         Comportamiento (router, nav, theme, filters, form, carousel)
js/utils/dom.js     
assets/img/         Logos y financiadores
assets/img/fotos/   Fotografías en 2 tamaños (nombre-640.jpg y nombre-1400.jpg)

## Modo oscuro 
Colores en `styles/tokens.css`: fondo `--bg`, casillas suaves `--soft`, casillas con borde `--surface`, menta `--mint` y azul de marca `--tile-blue`. Cada casilla tiene un borde fino (`--edge`) para separarla del fondo.
