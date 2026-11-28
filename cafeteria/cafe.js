// Café La Pausa · proyecto de práctica. Todo en el navegador (localStorage), sin servidor.
(function () {
  'use strict';
  var CLAVE = 'cafe-la-pausa:reservas';

  // ---- Datos (un único sitio para cambiar carta y horario) ----
  var CARTA = [
    { n: 'Espresso', d: 'Café de especialidad, tueste medio.', p: 1.4, t: ['cafe', 'singluten'] },
    { n: 'Café con leche', d: 'Leche entera, de avena o sin lactosa.', p: 1.8, t: ['cafe', 'singluten'] },
    { n: 'Flat white', d: 'Doble ristretto con leche texturizada.', p: 2.6, t: ['cafe', 'singluten'] },
    { n: 'Tostada con tomate', d: 'Pan de masa madre, AOVE y tomate rallado.', p: 2.9, t: ['desayuno'] },
    { n: 'Tostada sin gluten', d: 'Pan sin gluten con aguacate y semillas.', p: 3.8, t: ['desayuno', 'singluten'] },
    { n: 'Huevos revueltos', d: 'Con cebollino y pan tostado.', p: 4.5, t: ['desayuno'] },
    { n: 'Croissant de mantequilla', d: 'Horneado cada mañana.', p: 1.9, t: ['dulce'] },
    { n: 'Bizcocho de limón', d: 'Casero, la porción.', p: 2.4, t: ['dulce'] },
    { n: 'Brownie sin gluten', d: 'Chocolate negro y nueces.', p: 2.8, t: ['dulce', 'singluten'] }
  ];
  // 0 = domingo … 6 = sábado. null = cerrado. Horas en formato 24 h.
  var HORARIO = { 1: [7.5, 20], 2: [7.5, 20], 3: [7.5, 20], 4: [7.5, 20], 5: [7.5, 21], 6: [9, 21], 0: null };
  var DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  var EUR = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });

  function $(id) { return document.getElementById(id); }
  function hhmm(h) { var m = Math.round((h % 1) * 60); return String(Math.floor(h)).padStart(2, '0') + ':' + String(m).padStart(2, '0'); }

  // ---- Carta con filtros ----
  var lista = $('lista-carta');
  function pintarCarta(filtro) {
    var platos = CARTA.filter(function (x) { return filtro === 'todo' || x.t.indexOf(filtro) > -1; });
    lista.innerHTML = '';
    platos.forEach(function (x) {
      var li = document.createElement('li');
      li.className = 'plato';
      li.innerHTML = '<div class="plato__fila"><h3></h3><span class="plato__precio"></span></div><p></p>';
      li.querySelector('h3').textContent = x.n;
      li.querySelector('.plato__precio').textContent = EUR.format(x.p);
      li.querySelector('p').textContent = x.d;
      if (x.t.indexOf('singluten') > -1) { var s = document.createElement('span'); s.className = 'sello'; s.textContent = 'Sin gluten'; li.appendChild(s); }
      lista.appendChild(li);
    });
    $('contador').textContent = platos.length + (platos.length === 1 ? ' producto' : ' productos');
  }
  document.querySelectorAll('.filtro').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.filtro').forEach(function (o) { o.classList.remove('activo'); o.setAttribute('aria-pressed', 'false'); });
      b.classList.add('activo'); b.setAttribute('aria-pressed', 'true');
      pintarCarta(b.dataset.filtro);
    });
  });
  pintarCarta('todo');

  // ---- Horario y «abierto ahora» ----
  function estadoAhora() {
    var ahora = new Date(), d = ahora.getDay(), h = ahora.getHours() + ahora.getMinutes() / 60, r = HORARIO[d];
    if (r && h >= r[0] && h < r[1]) return { abierto: true, texto: 'Abierto ahora · cierra a las ' + hhmm(r[1]) };
    for (var i = 0; i < 8; i++) {
      var dd = (d + i) % 7, rr = HORARIO[dd];
      if (rr && (i > 0 || h < rr[0])) return { abierto: false, texto: 'Cerrado · abre ' + (i === 0 ? 'hoy' : i === 1 ? 'mañana' : 'el ' + DIAS[dd].toLowerCase()) + ' a las ' + hhmm(rr[0]) };
    }
    return { abierto: false, texto: 'Cerrado' };
  }
  function pintarEstado() {
    var e = estadoAhora();
    ['estado-hero', 'estado-horario'].forEach(function (id) { var el = $(id); el.textContent = e.texto; el.className = el.className.replace(/\b(abierto|cerrado)\b/g, '').trim() + ' ' + (e.abierto ? 'abierto' : 'cerrado'); });
  }
  var tbody = $('tabla-horario'), hoy = new Date().getDay();
  [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
    var tr = document.createElement('tr'); if (d === hoy) tr.className = 'hoy';
    var r = HORARIO[d];
    tr.innerHTML = '<td></td><td></td>';
    tr.children[0].textContent = DIAS[d] + (d === hoy ? ' (hoy)' : '');
    tr.children[1].textContent = r ? hhmm(r[0]) + ' – ' + hhmm(r[1]) : 'Cerrado';
    tbody.appendChild(tr);
  });
  pintarEstado(); setInterval(pintarEstado, 60000);

  // ---- Reservas (localStorage) ----
  function leer() {
    try { var v = JSON.parse(localStorage.getItem(CLAVE) || '[]'); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  }
  function guardar(lista) { localStorage.setItem(CLAVE, JSON.stringify(lista)); }
  function fechaISO(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }

  var f = $('form-reserva'), fecha = $('fecha'), hora = $('hora');
  var hoyD = new Date(), max = new Date(); max.setDate(max.getDate() + 60);
  fecha.min = fechaISO(hoyD); fecha.max = fechaISO(max);

  function horasDe(iso) {
    if (!iso) return [];
    var d = new Date(iso + 'T12:00:00'), r = HORARIO[d.getDay()];
    if (!r) return null;
    var out = [], ahora = new Date(), esHoy = iso === fechaISO(ahora), hAhora = ahora.getHours() + ahora.getMinutes() / 60;
    for (var h = Math.ceil(r[0] * 2) / 2; h <= r[1] - 1; h += 0.5) { if (!esHoy || h > hAhora + 0.5) out.push(hhmm(h)); }
    return out;
  }
  fecha.addEventListener('change', function () {
    var hs = horasDe(fecha.value), prev = hora.value;
    hora.innerHTML = '';
    var o = document.createElement('option'); o.value = '';
    o.textContent = !fecha.value ? 'Elige el día primero' : hs === null ? 'Ese día está cerrado' : hs.length ? 'Elige hora' : 'Sin horas libres ese día';
    hora.appendChild(o);
    (hs || []).forEach(function (h) { var op = document.createElement('option'); op.value = h; op.textContent = h; if (h === prev) op.selected = true; hora.appendChild(op); });
  });

  var nota = $('nota');
  nota.addEventListener('input', function () { $('c-nota').textContent = nota.value.length + ' / 200'; });

  function err(id, msg) {
    var campo = $(id), p = $('e-' + id);
    p.textContent = msg || '';
    if (campo) campo.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  function validar() {
    var ok = true, v = {};
    v.nombre = $('nombre').value.trim().replace(/\s+/g, ' ');
    ok = err('nombre', v.nombre.length < 2 ? 'Escribe tu nombre (mínimo 2 letras).' : /[0-9]/.test(v.nombre) ? 'El nombre no puede llevar números.' : '') && ok;
    v.telefono = $('telefono').value.replace(/[\s.-]/g, '');
    ok = err('telefono', /^(\+34)?[6789]\d{8}$/.test(v.telefono) ? '' : 'Teléfono español de 9 cifras, p. ej. 600 123 456.') && ok;
    v.fecha = fecha.value;
    var hs = horasDe(v.fecha);
    ok = err('fecha', !v.fecha ? 'Elige un día.' : v.fecha < fecha.min ? 'Ese día ya ha pasado.' : v.fecha > fecha.max ? 'Reservamos hasta con 60 días de antelación.' : hs === null ? 'Ese día está cerrado: elige otro.' : '') && ok;
    v.hora = hora.value;
    ok = err('hora', v.fecha && hs && !v.hora ? (hs.length ? 'Elige una hora.' : 'No quedan horas ese día.') : v.fecha && hs && hs.indexOf(v.hora) < 0 ? 'Elige una hora de la lista.' : '') && ok;
    var pRaw = $('personas').value; v.personas = Number(pRaw);
    ok = err('personas', !/^\d+$/.test(pRaw) || v.personas < 1 ? 'Indica cuántas personas (número entero).' : v.personas > 8 ? 'Para más de 8 personas, llámanos.' : '') && ok;
    v.nota = nota.value.trim().slice(0, 200);
    ok = err('acepto', $('acepto').checked ? '' : 'Necesitamos tu permiso para guardar la reserva.') && ok;
    return ok ? v : null;
  }

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    $('e-general').textContent = '';
    var v = validar();
    if (!v) { var primero = f.querySelector('[aria-invalid=true]'); if (primero) primero.focus(); return; }
    var todas = leer();
    var codigo = 'LP-' + String(todas.length + 1).padStart(4, '0');
    var reserva = Object.assign({ codigo: codigo, creada: new Date().toISOString() }, v);
    try { guardar(todas.concat(reserva)); }
    catch (ex) { $('e-general').textContent = 'No se ha podido guardar la reserva en este navegador (¿modo privado o almacenamiento lleno?). Tus datos siguen en el formulario: inténtalo de nuevo o llámanos.'; return; }
    mostrarConfirmacion(reserva);
  });

  function texto(r) {
    var d = new Date(r.fecha + 'T12:00:00');
    return DIAS[d.getDay()] + ' ' + d.getDate() + '/' + (d.getMonth() + 1) + ' a las ' + r.hora + ' · ' + r.personas + (r.personas === 1 ? ' persona' : ' personas') + ' · a nombre de ' + r.nombre;
  }
  function mostrarConfirmacion(r) {
    f.hidden = true;
    var c = $('confirmacion');
    $('c-codigo').textContent = r.codigo;
    $('c-detalle').textContent = texto(r);
    c.hidden = false; c.focus();
    pintarUltima();
  }
  function pintarUltima() {
    var todas = leer(), u = todas[todas.length - 1], el = $('ultima');
    if (!u || !u.codigo) { el.hidden = true; return; }
    el.hidden = false;
    el.textContent = 'Tu última reserva: ' + u.codigo + ' · ' + texto(u);
  }
  $('otra').addEventListener('click', function () {
    f.reset(); $('c-nota').textContent = '0 / 200';
    f.querySelectorAll('[aria-invalid]').forEach(function (x) { x.removeAttribute('aria-invalid'); });
    f.querySelectorAll('.error').forEach(function (x) { x.textContent = ''; });
    fecha.dispatchEvent(new Event('change'));
    $('confirmacion').hidden = true; f.hidden = false; $('nombre').focus();
  });
  pintarUltima();

  // ---- Animación de entrada (GSAP) ----
  if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.from('.aparecer', { y: 20, opacity: 0, duration: .8, stagger: .12, ease: 'power3.out' });
    gsap.to('.vapor', { y: -8, opacity: .2, duration: 1.6, stagger: .3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }
})();
