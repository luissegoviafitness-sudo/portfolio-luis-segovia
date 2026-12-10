/* Portfolio · animaciones estilo «Tinta». Respeta prefers-reduced-motion. */
(function () {
  "use strict";
  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var tactil = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var hayGsap = typeof window.gsap !== "undefined";
  if (hayGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  var anio = $("#anio"); if (anio) anio.textContent = new Date().getFullYear();

  /* Menú móvil */
  var menu = $("#menu"), mb = $(".menu-boton");
  if (mb) mb.addEventListener("click", function () {
    var a = menu.classList.toggle("abierto"); mb.setAttribute("aria-expanded", a);
  });
  $$(".menu .enl").forEach(function (a) { a.addEventListener("click", function () { menu.classList.remove("abierto"); if (mb) mb.setAttribute("aria-expanded", "false"); }); });

  /* Cabecera clara u oscura según la sección de debajo */
  var cab = $(".cabecera");
  function tonoCabecera() {
    var y = cab.getBoundingClientRect().bottom - 10, oscura = false;
    $$("main > section").forEach(function (s) {
      var r = s.getBoundingClientRect();
      if (r.top <= y && r.bottom >= y) oscura = s.classList.contains("tinta");
    });
    var inunda = $(".inunda"), g = $("#gota");
    if (inunda && g && !quieto) { var r2 = g.getBoundingClientRect(); if (r2.top <= y && r2.bottom > y && parseFloat(inunda.dataset.p || 0) > .55) oscura = true; }
    cab.classList.toggle("oscura", oscura);
  }
  window.addEventListener("scroll", tonoCabecera, { passive: true }); tonoCabecera();

  /* Aparición al hacer scroll */
  if ("IntersectionObserver" in window && !quieto) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    $$(".revelar").forEach(function (el) { io.observe(el); });
  } else $$(".revelar").forEach(function (el) { el.classList.add("visto"); });

  /* Cursor propio */
  var cur = $(".cur");
  if (cur && !tactil && !quieto) {
    var cx = 0, cy = 0, tx = 0, ty = 0;
    window.addEventListener("mousemove", function (e) { tx = e.clientX; ty = e.clientY; cur.style.opacity = 1; }, { passive: true });
    (function bucle() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = "translate(" + cx + "px," + cy + "px)"; requestAnimationFrame(bucle); })();
    $$(".pantalla, .carta").forEach(function (el) {
      el.addEventListener("mouseenter", function () { cur.classList.add("grande"); cur.firstChild.textContent = el.matches(".carta") ? "TIRA" : "VER"; });
      el.addEventListener("mouseleave", function () { cur.classList.remove("grande"); });
    });
  }

  /* Mancha roja viva (metaballs con filtro SVG) */
  var bolas = $$(".mancha i");
  var tam = [46, 34, 30, 24, 20];
  bolas.forEach(function (b, i) { b.style.width = b.style.height = tam[i] + "%"; b.style.marginLeft = b.style.marginTop = (-tam[i] / 2) + "%"; });
  if (!quieto && bolas.length) {
    var t0 = performance.now();
    (function mover(t) {
      var s = (t - t0) / 1000;
      bolas.forEach(function (b, i) {
        if (i === 0) return;
        var r = 40 + i * 12, v = .35 + i * .12;
        b.style.transform = "translate(" + (Math.cos(s * v + i * 1.7) * r) + "%," + (Math.sin(s * v * 1.3 + i) * r) + "%)";
      });
      requestAnimationFrame(mover);
    })(t0);
  }

  /* Cursores con nombre que orbitan en la portada */
  var enj = $(".enjambre");
  if (enj && !quieto) {
    var gente = [["Cliente", "#2f6bff"], ["Luis", "#15120f"], ["Lovable", "#e3261b"], ["Google", "#1f9d4b"]];
    var cs = gente.map(function (g, i) {
      var d = document.createElement("div"); d.className = "cursorcito";
      d.innerHTML = '<svg viewBox="0 0 18 18"><path d="M1 1l6 15 2-6 6-2z" fill="' + g[1] + '" stroke="#fff" stroke-width="1.2"/></svg><b style="background:' + g[1] + '">' + g[0] + "</b>";
      enj.appendChild(d); return { el: d, a: i * Math.PI / 2, v: .22 + i * .05 };
    });
    var t1 = performance.now();
    (function orbita(t) {
      var w = enj.clientWidth, h = enj.clientHeight, s = (t - t1) / 1000;
      cs.forEach(function (c, i) {
        var a = c.a + s * c.v;
        var x = w / 2 + Math.cos(a) * w * (.32 + .04 * Math.sin(s + i)) - 30;
        var y = h * .40 + Math.sin(a * 1.2) * h * .24;
        c.el.style.transform = "translate(" + x + "px," + y + "px)";
      });
      requestAnimationFrame(orbita);
    })(t1);
  }

  /* Texto que se escribe solo */
  var esc = $(".escribe");
  if (esc && !quieto) {
    var frases = esc.dataset.frases.split("|"), fi = 0, ci = frases[0].length, borrando = true, pausa = 30;
    setInterval(function () {
      if (pausa > 0) { pausa--; return; }
      if (borrando) { ci--; if (ci <= 0) { borrando = false; fi = (fi + 1) % frases.length; } }
      else { ci++; if (ci >= frases[fi].length) { borrando = true; pausa = 30; } }
      esc.textContent = frases[fi].slice(0, Math.max(ci, 0)) || "​";
    }, 60);
  }

  /* Entrada de la portada */
  if (hayGsap && !quieto) {
    gsap.from(".palabra span", { yPercent: 110, opacity: 0, duration: 1.2, ease: "expo.out", stagger: .08, delay: .1 });
    gsap.from(".mancha", { scale: 0, duration: 1.6, ease: "expo.out" });
    gsap.from(".barras i", { scaleY: 0, duration: 1, ease: "expo.out", stagger: .06, delay: .5 });
  }

  /* La gota: cae y la tinta inunda la pantalla (atada al scroll) */
  var gota = $("#gota");
  if (gota && hayGsap && window.ScrollTrigger && !quieto) {
    var inunda = $(".inunda");
    var tl = gsap.timeline({ scrollTrigger: { trigger: gota, start: "top top", end: "bottom bottom", scrub: .6,
      onUpdate: function (st) { inunda.dataset.p = st.progress; tonoCabecera(); } } });
    tl.to(".gotita", { y: function () { return window.innerHeight * .5 + 60; }, ease: "power2.in", duration: .35 })
      .to(".gotita", { scaleY: .3, scaleX: 1.6, opacity: 0, duration: .05 })
      .fromTo(inunda, { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", ease: "power2.inOut", duration: .45 }, "<")
      .from(".inunda h2, .inunda .cifras li", { y: 40, opacity: 0, stagger: .04, duration: .15 }, "-=.15");
  }

  /* La tele: canales de proyectos */
  var fichas = $$(".ficha"), canales = $(".canales"), pant = $(".pantalla");
  if (fichas.length && canales && pant) {
    var img = $("img", pant), osd = $(".osd", pant), actual = 0;
    fichas.forEach(function (f, i) {
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("role", "tab"); b.id = "canal-" + i;
      b.setAttribute("aria-selected", i === 0 ? "true" : "false");
      b.tabIndex = i === 0 ? 0 : -1;
      b.textContent = "CH " + String(i + 1).padStart(2, "0") + " · " + f.dataset.nombre;
      b.addEventListener("click", function () { poner(i); });
      canales.appendChild(b);
    });
    var poner = function (i) {
      if (i === actual) return;
      var f = fichas[i]; actual = i;
      $$("button", canales).forEach(function (b, j) { b.setAttribute("aria-selected", j === i ? "true" : "false"); b.tabIndex = j === i ? 0 : -1; });
      pant.classList.add("cambia");
      setTimeout(function () {
        img.src = "img/proyectos/" + f.dataset.img + "-1280.webp";
        img.alt = "Captura de la web " + f.dataset.nombre;
        pant.href = f.dataset.url; osd.textContent = "CH " + String(i + 1).padStart(2, "0");
        fichas.forEach(function (x, j) { x.hidden = j !== i; });
        setTimeout(function () { pant.classList.remove("cambia"); }, quieto ? 0 : 180);
      }, quieto ? 0 : 200);
    };
    img.alt = "Captura de la web " + fichas[0].dataset.nombre;
    canales.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (actual + 1) % fichas.length;
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (actual - 1 + fichas.length) % fichas.length;
      if (n !== null) { e.preventDefault(); poner(n); $("#canal-" + n).focus(); }
    });
  }

  /* Acordeón de habilidades */
  $$(".fila-a").forEach(function (fa) {
    var b = $(".fila-c", fa);
    b.addEventListener("click", function () {
      var abrir = !fa.classList.contains("abierta");
      $$(".fila-a").forEach(function (o) { o.classList.remove("abierta"); $(".fila-c", o).setAttribute("aria-expanded", "false"); });
      if (abrir) { fa.classList.add("abierta"); b.setAttribute("aria-expanded", "true"); }
    });
  });

  /* Cartas de experiencia que se tiran */
  var pila = $(".pila");
  if (pila) {
    var cartas = $$(".carta", pila);
    var colocar = function () {
      cartas.forEach(function (c, i) {
        c.style.zIndex = cartas.length - i;
        c.style.transition = quieto ? "none" : "transform .6s cubic-bezier(.23,1,.32,1)";
        c.style.transform = "translate(" + (Math.min(i, 3) * 10) + "px," + (Math.min(i, 3) * 12) + "px) rotate(" + (i % 2 ? 2 : -2) * Math.min(i, 2) + "deg)";
        c.setAttribute("aria-hidden", i === 0 ? "false" : "true");
      });
    };
    var tirar = function (dir) {
      var c = cartas.shift();
      c.style.transition = quieto ? "none" : "transform .5s cubic-bezier(.23,1,.32,1)";
      c.style.transform = "translate(" + (dir * 140) + "%, -10%) rotate(" + (dir * 18) + "deg)";
      setTimeout(function () { cartas.push(c); pila.appendChild(c); colocar(); }, quieto ? 0 : 380);
    };
    colocar();
    var x0 = 0, dx = 0, activa = null;
    pila.addEventListener("pointerdown", function (e) { var c = e.target.closest(".carta"); if (!c || c !== cartas[0]) return; activa = c; x0 = e.clientX; dx = 0; c.style.transition = "none"; c.setPointerCapture(e.pointerId); });
    pila.addEventListener("pointermove", function (e) { if (!activa) return; dx = e.clientX - x0; activa.style.transform = "translate(" + dx + "px,0) rotate(" + dx / 20 + "deg)"; });
    pila.addEventListener("pointerup", function () { if (!activa) return; if (Math.abs(dx) > 90) tirar(dx > 0 ? 1 : -1); else colocar(); activa = null; });
    pila.addEventListener("pointercancel", function () { activa = null; colocar(); });
    var sig = $(".siguiente"); if (sig) sig.addEventListener("click", function () { tirar(1); });
  }

  /* «hablemos» letra a letra */
  if (hayGsap && window.ScrollTrigger && !quieto) {
    gsap.from(".hablemos span", { yPercent: 100, opacity: 0, stagger: .05, duration: 1, ease: "expo.out", scrollTrigger: { trigger: "#contacto", start: "top 75%" } });
  }

  /* Modo rayos X (botón o tecla X) */
  var xr = $(".xr"), barrido = $(".barrido");
  function rayos() {
    var on = !document.body.classList.contains("rx");
    xr.setAttribute("aria-pressed", on);
    if (hayGsap && !quieto) {
      gsap.fromTo(barrido, { y: -10 }, { y: window.innerHeight + 10, duration: .7, ease: "power2.inOut" });
      setTimeout(function () { document.body.classList.toggle("rx", on); }, 350);
    } else document.body.classList.toggle("rx", on);
  }
  if (xr) xr.addEventListener("click", rayos);
  document.addEventListener("keydown", function (e) {
    if ((e.key === "x" || e.key === "X") && !/input|textarea|select/i.test(document.activeElement.tagName) && !e.ctrlKey && !e.metaKey && !e.altKey) rayos();
  });
})();
