# Portfolio de Luis Segovia López

Web estática (HTML, CSS y JavaScript, sin servidor ni dependencias de compilación).

- `index.html` · portfolio: portada, 8 proyectos ordenados del más reciente al más antiguo, con su fecha (Rituales del Aire, Ayuda con el TFG, Almendro, Spanflor, La Alacena, Truck Nevada, Web de empresa y panel de clientes, LS Fitness; Almendro es una demo propia en `demos/cafe-almendro/`), habilidades, idiomas, experiencia, formación y contacto.
- `img/proyectos/` · capturas de cada web (1280×800 en `.jpg` + `.webp` a 640 y 1280), mismo formato que el portfolio de Pablo.
- `js/` · GSAP 3.15.1 (animaciones; se desactivan con `prefers-reduced-motion`) y `principal.js`.
- `img/luis.webp|jpg` · foto de portada (800×1000).

Publicado en GitHub Pages (https://luissegoviafitness-sudo.github.io/portfolio-luis-segovia/) y en Lovable (https://portfolio-luis-segovia.lovable.app, copia en `public/sitio/`).

## Cómo verlo
Cualquier servidor estático en esta carpeta (p. ej. `python -m http.server`) y abrir `http://localhost:8000`.

## Mantenimiento
- Textos y proyectos: directamente en `index.html`. Cada proyecto enlaza a su web publicada y lleva la fecha al final de `.proyecto__tipo` (« · Mes de año»); las tarjetas van de la más reciente a la más antigua y el contador «webs publicadas» debe coincidir con el número de tarjetas.
- Captura nueva de un proyecto: 1280×800 → `.jpg` + `-1280.webp` + `-640.webp` en `img/proyectos/`.
- Al cambiar algo, actualizar los dos repos (Pages en la raíz; Lovable en `public/sitio/`) y publicar en Lovable.

## Qué no hace
No tiene formularios propios ni guarda datos: es una carta de presentación con enlaces a las webs reales.
