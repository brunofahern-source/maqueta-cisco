# Maqueta Web Corporativa Cisco — Bootstrap 5

Proyecto de maquetación web *responsive* inspirado en la página principal de **Cisco**, desarrollado con **Bootstrap 5.3** y su sistema de rejilla (*Grid System*) de 12 columnas.

- **Demo en vivo (GitHub Pages):** `https://tu-usuario.github.io/maqueta-cisco/`

---

## Estructura de filas y diseño responsive

La página organiza su contenido en bloques estructurales adaptables a escritorio, tableta y móvil:

1. **Cabecera (`navbar` + `offcanvas`):** Distribuida en 3 columnas equilibradas:
   - *Izquierda:* Botón desplegable y menú lateral (`offcanvas`) de navegación.
   - *Centro:* Logotipo corporativo centrado.
   - *Derecha:* Iconos de búsqueda, selector de idioma y acceso de usuario.
2. **Jumbotron y menú rápido (`card-img-overlay`):** Sección principal de ancho completo con imagen de fondo, superposición degradada, llamada a la acción y barra de accesos directos inferiores.
3. **Sección en damero (2 columnas → 1 columna):** 4 filas que intercalan tarjetas descriptivas (`card`) e ilustraciones técnicas mediante las clases `col-12 col-md-6` y el reordenamiento visual `order-1 / order-2` en pantallas medianas y grandes (`order-md-1 / order-md-2`).
4. **Banner de ancho completo (`container-fluid`):** Fila única a resolución completa (`col-12`) destacada con color corporativo.
5. **Galería de tecnologías (`collapse`):** 4 columnas en escritorio (`col-md-3`) que se apilan en 1 columna en móvil (`col-12`). Al hacer clic sobre cada imagen se despliega información adicional mediante el componente `collapse` de Bootstrap.
6. **Pie de página y redes sociales (`accordion`):** En escritorio muestra enlaces corporativos e iconos sociales en columnas horizontales; en pantallas pequeñas (`d-md-none`) se transforma automáticamente en un componente `accordion`.

---

## Investigación: Carga diferida con `loading="lazy"`

El atributo nativo `loading="lazy"` en las etiquetas `<img>` indica al navegador que **posponga la descarga de las imágenes situadas fuera de la pantalla inicial** hasta que el usuario se desplace cerca de ellas:

- **Beneficios:** Reduce el peso inicial de la página, ahorra ancho de banda en dispositivos móviles y acelera la carga de los recursos críticos (CSS, fuentes y contenido visible).
- **Criterio de aplicación:** Se ha aplicado a todas las imágenes del damero y la galería inferior, excluyendo deliberadamente la imagen principal del *Jumbotron* para no retrasar el renderizado del elemento principal visible (*Largest Contentful Paint* o LCP).

---

## Punto extra: Efecto de aparición al hacer scroll (`scrollfade.js`)

Se ha incorporado un script ligero inspirado en **ScrollFade.js** (`js/scrollfade.js`) junto con transiciones CSS (`css/styles.css`) bajo la clase `.scrollFade`. El script calcula la posición de cada imagen respecto al área visible (*viewport*) y aplica una transición suave de opacidad y desplazamiento vertical conforme el usuario baja por la página.

---

## Estructura del proyecto

```text
maqueta-cisco/
├── index.html          # Estructura HTML5 y componentes Bootstrap 5
├── README.md           # Documentación del proyecto
├── css/
│   └── styles.css      # Paleta corporativa Cisco, hero y estilos de ScrollFade
└── js/
    └── scrollfade.js   # Lógica de detección de scroll para aparición de imágenes
```

## Tecnologías utilizadas

- HTML5 semántico
- CSS3 (variables nativas y transiciones)
- JavaScript (Vanilla JS)
- Bootstrap 5.3.3 y Bootstrap Icons 1.11.3 (vía CDN)