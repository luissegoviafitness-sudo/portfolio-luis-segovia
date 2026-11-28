// Menú móvil, borde de cabecera y animaciones con GSAP (respeta prefers-reduced-motion).
(function () {
  var boton = document.querySelector('.menu-boton');
  var menu = document.getElementById('menu');
  if (boton && menu) {
    boton.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { menu.classList.remove('abierto'); boton.setAttribute('aria-expanded', 'false'); }
    });
  }
  var cabecera = document.querySelector('.cabecera');
  window.addEventListener('scroll', function () {
    cabecera && cabecera.classList.toggle('con-borde', window.scrollY > 8);
  }, { passive: true });
  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();

  var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (sinMovimiento || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.anim', { y: 24, opacity: 0, duration: .8, ease: 'power3.out', stagger: .1 });
  gsap.utils.toArray('.revelar').forEach(function (el) {
    gsap.from(el, { y: 32, opacity: 0, duration: .7, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
})();
