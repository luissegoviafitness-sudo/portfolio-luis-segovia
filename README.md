# Portfolio de Luis Segovia López

Web estática (HTML, CSS y JavaScript, sin servidor ni dependencias de compilación).

- `index.html` · portfolio: portada, proyectos (LS Fitness y Café La Pausa), habilidades, idiomas, experiencia, formación y contacto.
- `cafeteria/` · **Café La Pausa**, proyecto de práctica (negocio ficticio): carta con filtros, horario con «abierto ahora» y reserva de mesa con validación y código `LP-0001…`, guardada en `localStorage` (clave `cafe-la-pausa:reservas`).
- `js/` · GSAP 3.15.1 (animaciones; se desactivan con `prefers-reduced-motion`) y `principal.js`.
- `img/luis.webp|jpg` · foto de portada (800×1000).

Publicado en GitHub Pages: https://luissegoviafitness-sudo.github.io/portfolio-luis-segovia/

## Cómo verlo
Cualquier servidor estático en esta carpeta (p. ej. `python -m http.server`) y abrir `http://localhost:8000`.

## Mantenimiento
- Textos y proyectos: directamente en `index.html`.
- Carta y horario de la cafetería: arreglos `CARTA` y `HORARIO` al principio de `cafeteria/cafe.js`.
- Reiniciar las reservas de prueba: en la consola del navegador, `localStorage.removeItem('cafe-la-pausa:reservas')`.
- Simular un fallo de guardado: abrir en una ventana privada con el almacenamiento bloqueado; aparece el aviso y no se pierde lo escrito.

## Qué no hace
No envía correos ni guarda reservas en ningún servidor: la cafetería es una demo de práctica.
