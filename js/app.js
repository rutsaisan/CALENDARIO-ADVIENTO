/* =====================================================================
   Lógica principal: bienvenida, calendario, desbloqueo por fecha,
   progreso guardado, modal de regalos, partículas y día 24.
   (Para cambiar textos no hace falta tocar este archivo: usa datos.js)
   ===================================================================== */
(() => {
  'use strict';
  const C = window.CALENDARIO;
  const $ = (s, r = document) => r.querySelector(s);
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CLAVE = 'adviento-' + C.anio + '-progreso';

  /* ---------------- Almacenamiento (localStorage) ---------------- */
  function cargar() {
    try {
      const d = JSON.parse(localStorage.getItem(CLAVE));
      if (d && typeof d === 'object') {
        return {
          abiertos: Array.isArray(d.abiertos) ? d.abiertos.filter(n => Number.isInteger(n) && n >= 1 && n <= 24) : [],
          estados: d.estados && typeof d.estados === 'object' ? d.estados : {},
          prefs: d.prefs && typeof d.prefs === 'object' ? d.prefs : {}
        };
      }
    } catch (e) { /* datos corruptos: empezamos de cero */ }
    return { abiertos: [], estados: {}, prefs: {} };
  }
  const datos = cargar();
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch (e) { /* modo privado */ } }

  /* ---------------- Utilidades de texto ---------------- */
  const t = s => String(s ?? '')
    .replace(/\{nombre\}/g, C.nombreNovio)
    .replace(/\{yo\}/g, C.tuNombre)
    .replace(/\{apodo\}/g, C.apodoPareja);
  const escapar = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const esc = s => escapar(t(s));
  const parrafos = s => t(s).split(/\n\s*\n/).map(p => '<p>' + escapar(p.trim()).replace(/\n/g, '<br>') + '</p>').join('');
  const aleatorio = lista => lista[Math.floor(Math.random() * lista.length)];
  const normalizar = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ ]/g, '').replace(/\s+/g, ' ').trim();
  function barajar(lista) { const a = lista.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function foto(src, alt = '', clase = '') {
    const hueco = `<div class="foto-hueco ${clase}"><span>📷</span><small>Tu foto aquí${src ? '<br><code>' + escapar(src) + '</code>' : ''}</small></div>`;
    if (!src) return hueco;
    return `<img class="foto ${clase}" src="${escapar(src)}" alt="${esc(alt)}" loading="lazy" data-hueco="${escapar(hueco)}">`;
  }
  // Si una foto no existe, se sustituye por un hueco bonito
  function activarFotos(raiz) {
    raiz.querySelectorAll('img[data-hueco]').forEach(img => {
      const poner = () => { const div = document.createElement('div'); div.innerHTML = img.dataset.hueco; img.replaceWith(div.firstElementChild); };
      if (img.complete && img.naturalWidth === 0) poner(); else img.addEventListener('error', poner, { once: true });
    });
  }

  /* ---------------- Fecha en España ---------------- */
  const formato = new Intl.DateTimeFormat('en-GB', {
    timeZone: C.zonaHoraria || 'Europe/Madrid', year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23'
  });
  const enPrueba = !!(C.modoPrueba && C.modoPrueba.activo && /^\d{4}-\d{2}-\d{2}$/.test(C.modoPrueba.fecha || ''));

  function ahora() {
    const p = {};
    formato.formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
    const r = { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, mi: +p.minute, s: +p.second };
    if (enPrueba) { const [y, m, d] = C.modoPrueba.fecha.split('-').map(Number); Object.assign(r, { y, m, d }); }
    return r;
  }
  // Cuántas casillas se pueden abrir hoy (se calcula SIEMPRE con la fecha, nunca se guarda)
  function diasDisponibles() {
    const a = ahora();
    if (a.y < C.anio) return 0;
    if (a.y > C.anio) return 24;
    if (a.m < 12) return 0;
    return Math.min(a.d, 24);
  }
  const relojPared = a => Date.UTC(a.y, a.m - 1, a.d, a.h, a.mi, a.s);
  const disponible = n => n <= diasDisponibles();

  /* ---------------- Partículas, confeti y avisos ---------------- */
  const capa = $('#particulas');
  const SIMBOLOS = { corazones: ['❤', '♥', '💕', '💗'], estrellas: ['✦', '✧', '★', '❄'], dorado: ['✦', '✧', '•', '★'], mixto: ['❤', '✦', '★', '❄', '•'] };
  function explosion(x, y, { tipo = 'mixto', n = 18, fuerza = 1 } = {}) {
    if (reducido) n = Math.min(n, 6);
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const p = document.createElement('span');
      p.className = 'p p-' + tipo;
      p.textContent = aleatorio(SIMBOLOS[tipo] || SIMBOLOS.mixto);
      const ang = Math.random() * Math.PI * 2, dist = (60 + Math.random() * 120) * fuerza;
      p.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist - 40}px;--r:${Math.random() * 360 - 180}deg;--d:${0.8 + Math.random() * 0.8}s;--s:${0.7 + Math.random() * 0.9};--h:${Math.floor(Math.random() * 3)}`;
      p.addEventListener('animationend', () => p.remove());
      frag.appendChild(p);
    }
    capa.appendChild(frag);
  }
  function explosionDesde(el, opciones) {
    const r = el.getBoundingClientRect();
    explosion(r.left + r.width / 2, r.top + r.height / 2, opciones);
  }
  function confeti() {
    const w = innerWidth, h = innerHeight;
    explosion(w * 0.3, h * 0.45, { tipo: 'mixto', n: 22, fuerza: 1.6 });
    setTimeout(() => explosion(w * 0.7, h * 0.4, { tipo: 'corazones', n: 22, fuerza: 1.6 }), 180);
  }
  function lluviaDorada(n = 60) {
    if (reducido) n = 12;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('span');
      p.className = 'p-lluvia';
      p.textContent = aleatorio(['✦', '✧', '•', '❄', '★']);
      p.style.cssText = `left:${Math.random() * 100}vw;--d:${2.5 + Math.random() * 3}s;--del:${Math.random() * 2.5}s;--s:${0.6 + Math.random() * 1.2}`;
      p.addEventListener('animationend', () => p.remove());
      capa.appendChild(p);
    }
  }
  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = t(msg);
    el.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('visible'), 2800);
  }

  /* ---------------- Contexto que reciben los regalos ---------------- */
  const ctx = {
    config: C, t, esc, escapar, parrafos, foto, aleatorio, barajar, normalizar,
    explosion, explosionDesde, confeti, toast, sonido: window.Sonido, reducido,
    estado(n) {
      return {
        get: () => datos.estados[n] || {},
        set: obj => { datos.estados[n] = Object.assign({}, datos.estados[n] || {}, obj); guardar(); }
      };
    }
  };

  /* ---------------- Fondo: nieve, estrellas y guirnalda ---------------- */
  function iniciarNieve() {
    const cv = $('#nieve'), g = cv.getContext('2d');
    let copos = [], w, h, dpr;
    function medir() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.width = innerWidth * dpr; h = cv.height = innerHeight * dpr;
      cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
      const total = reducido ? 25 : Math.round(Math.min(110, innerWidth / 9));
      copos = Array.from({ length: total }, () => nuevo(true));
    }
    function nuevo(alAzar) {
      return { x: Math.random() * w, y: alAzar ? Math.random() * h : -10, r: (0.8 + Math.random() * 2.4) * dpr,
        v: (0.25 + Math.random() * 0.7) * dpr, o: 0.35 + Math.random() * 0.5, f: Math.random() * Math.PI * 2 };
    }
    function paso() {
      g.clearRect(0, 0, w, h);
      for (const c of copos) {
        c.y += c.v; c.f += 0.01; c.x += Math.sin(c.f) * 0.35 * dpr;
        if (c.y > h + 5) Object.assign(c, nuevo(false));
        g.beginPath(); g.globalAlpha = c.o; g.fillStyle = '#fff';
        g.arc(c.x, c.y, c.r, 0, Math.PI * 2); g.fill();
      }
      if (!reducido) requestAnimationFrame(paso);
    }
    medir(); paso();
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { medir(); if (reducido) paso(); }, 200); });
  }
  function iniciarCielo() {
    const cielo = $('#cielo');
    for (let i = 0; i < 40; i++) {
      const e = document.createElement('i');
      e.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 70}%;--d:${2 + Math.random() * 4}s;--del:${Math.random() * 4}s;--s:${0.5 + Math.random()}`;
      cielo.appendChild(e);
    }
  }
  function iniciarGuirnalda() {
    const gu = $('#guirnalda');
    const pintar = () => {
      const n = Math.ceil(innerWidth / 46) + 1;
      gu.innerHTML = Array.from({ length: n }, (_, i) => `<i style="left:${i * 46 + 23}px;--c:${i % 4};--del:${(i % 5) * 0.4}s"></i>`).join('');
    };
    pintar();
    addEventListener('resize', pintar);
  }

  /* ---------------- Bienvenida ---------------- */
  function pintarBienvenida() {
    const b = C.bienvenida;
    $('#b-titulo').textContent = t(b.titulo);
    $('#b-subtitulo').textContent = t(b.subtitulo);
    $('#b-carta').innerHTML = parrafos(b.carta);
    $('#b-firma').textContent = t(b.firma);
    $('#btn-empezar').textContent = t(b.boton);
    $('#c-titulo').textContent = t(b.titulo);
    $('#pie-texto').textContent = t('Hecho a mano con ❤️ por {yo}, para {nombre} · Diciembre ' + C.anio);
    document.title = t(b.titulo);

    $('#btn-empezar').addEventListener('click', e => {
      Sonido.desbloquear();
      Sonido.efecto('magia');
      explosionDesde(e.currentTarget, { tipo: 'estrellas', n: 24 });
      if (datos.prefs.musica !== false && C.musica && C.musica.sonarAlEmpezar) { Sonido.setMusica(true); }
      actualizarBotonesSonido();
      const bien = $('#bienvenida');
      bien.classList.add('saliendo');
      setTimeout(() => {
        bien.hidden = true;
        const cal = $('#pantalla-calendario');
        cal.hidden = false;
        requestAnimationFrame(() => cal.classList.add('entrando'));
        window.scrollTo(0, 0);
      }, reducido ? 50 : 650);
    });
  }

  /* ---------------- Cabecera: mensajes, cuenta atrás, progreso ---------------- */
  function pintarCabecera() {
    const lista = C.mensajesEntrada || [];
    if (lista.length) {
      let i = Math.floor(Math.random() * lista.length);
      if (lista.length > 1 && i === datos.prefs.ultimoMensaje) i = (i + 1) % lista.length;
      datos.prefs.ultimoMensaje = i; guardar();
      $('#mensaje-entrada').textContent = t(lista[i]);
    }
  }
  function pintarDeco() {
    const a = ahora(), n = diasDisponibles();
    let emoji = '🎄', texto = '';
    if (n === 0) {
      const faltan = Math.ceil((Date.UTC(C.anio, 11, 1) - relojPared(a)) / 86400000);
      emoji = '🧝'; texto = faltan > 0 ? `Los elfos preparan la magia: el calendario empieza en ${faltan} día${faltan === 1 ? '' : 's'}` : 'Los elfos preparan la magia…';
    } else if (a.y === C.anio && a.m === 12 && a.d <= 24) {
      const d = (C.decoraciones || [])[a.d - 1] || {};
      emoji = d.emoji || '🎄'; texto = `Hoy, ${a.d} de diciembre: ${t(d.texto || '¡un día mágico!')}`;
    } else {
      emoji = '🎅'; texto = '¡Feliz Navidad! Todos los regalos están abiertos para ti.';
    }
    $('#deco-emoji').textContent = emoji;
    $('#deco-texto').textContent = texto;
  }
  function pintarCuenta() {
    const ms = Date.UTC(C.anio, 11, 25) - relojPared(ahora());
    const el = $('#cuenta-atras');
    if (ms <= 0) { $('#cuenta-etiqueta').textContent = 'Ya es Navidad'; el.innerHTML = '<span class="cuenta-fin">¡Feliz Navidad! 🎄</span>'; return; }
    const s = Math.floor(ms / 1000);
    const partes = [[Math.floor(s / 86400), 'días'], [Math.floor(s / 3600) % 24, 'h'], [Math.floor(s / 60) % 60, 'min'], [s % 60, 's']];
    el.innerHTML = partes.map(([v, l]) => `<span><b>${String(v).padStart(2, '0')}</b><small>${l}</small></span>`).join('');
  }
  function pintarProgreso() {
    const n = datos.abiertos.filter(disponible).length;
    $('#progreso-num').textContent = n;
    $('#progreso-barra').style.width = (n / 24 * 100) + '%';
  }

  /* ---------------- Calendario ---------------- */
  const DECO_FORMA = {
    regalo: '<i class="cinta-v"></i><i class="cinta-h"></i><i class="lazo"><b></b><b></b></i>',
    sobre: '<i class="solapa"></i><i class="sello">❤</i>',
    puerta: '<i class="marco-puerta"></i><i class="corona"></i><i class="pomo"></i>',
    estrella: '<i class="figura"></i>',
    bola: '<i class="gancho"></i><i class="figura"></i>',
    arbol: '<i class="figura"></i><i class="punta">★</i>'
  };
  const diaPorNumero = n => C.dias.find(d => d.dia === n) || { dia: n, tipo: 'carta-maquina', titulo: 'Día ' + n, texto: 'Sorpresa en preparación ✏️' };

  function construirCalendario() {
    const cont = $('#calendario');
    const orden = Array.isArray(C.ordenCasillas) && C.ordenCasillas.length === 24 ? C.ordenCasillas : C.dias.map(d => d.dia);
    cont.innerHTML = '';
    orden.forEach((n, i) => {
      const d = diaPorNumero(n);
      const cas = d.casilla || {};
      const forma = DECO_FORMA[cas.forma] ? cas.forma : 'regalo';
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `casilla forma-${forma} color-${cas.color || 'rojo'} tam-${cas.tam || '1'}${n === 24 ? ' especial' : ''}`;
      b.dataset.dia = n;
      b.style.setProperty('--i', i);
      b.innerHTML = `
        <span class="casilla-dentro" aria-hidden="true"><span class="dentro-icono">${esc(d.icono || '🎁')}</span><span class="dentro-titulo">${esc(d.titulo)}</span><span class="dentro-num">${n}</span></span>
        <span class="casilla-tapa" aria-hidden="true">${DECO_FORMA[forma]}<span class="casilla-num">${n}</span><span class="casilla-candado">🔒</span><span class="casilla-hoy">¡Hoy!</span></span>`;
      b.addEventListener('click', () => alPulsar(n, b));
      cont.appendChild(b);
    });
    encajarCasillas();
    actualizarCasillas();
  }

  /* Coloca cada casilla en una posición exacta para que el mosaico quede
     como un rectángulo perfecto, sin huecos, con 4, 6 u 8 columnas.
     Respeta el orden de ordenCasillas todo lo posible. */
  const TAMS = { '1': [1, 1], a: [2, 1], l: [1, 2], g: [2, 2] };
  let colsEncajadas = 0;
  function encajarCasillas() {
    const cont = $('#calendario');
    const cols = parseInt(getComputedStyle(cont).getPropertyValue('--cols'), 10) || 4;
    if (cols === colsEncajadas) return;
    const piezas = [...cont.children].map(b => {
      const t = (b.className.match(/tam-(\w)/) || [])[1];
      const [w, h] = TAMS[t] || TAMS['1'];
      return { b, w, h, clave: t };
    });
    const area = piezas.reduce((s, p) => s + p.w * p.h, 0);
    const limpiar = () => { piezas.forEach(p => { p.b.style.gridColumn = ''; p.b.style.gridRow = ''; }); cont.classList.remove('encajado'); };
    if (area % cols) { limpiar(); colsEncajadas = cols; return; }
    const filas = area / cols;
    const ocupado = Array.from({ length: filas }, () => Array(cols).fill(false));
    const usado = Array(piezas.length).fill(false);
    const pos = [];
    let pasos = 0;
    const cabe = (r, c, p) => {
      if (c + p.w > cols || r + p.h > filas) return false;
      for (let i = 0; i < p.h; i++) for (let j = 0; j < p.w; j++) if (ocupado[r + i][c + j]) return false;
      return true;
    };
    const marcar = (r, c, p, v) => { for (let i = 0; i < p.h; i++) for (let j = 0; j < p.w; j++) ocupado[r + i][c + j] = v; };
    const resolver = () => {
      if (++pasos > 200000) return false;
      let r = -1, c = -1;
      buscar: for (let i = 0; i < filas; i++) for (let j = 0; j < cols; j++) if (!ocupado[i][j]) { r = i; c = j; break buscar; }
      if (r < 0) return true;
      const probadas = new Set();
      for (let k = 0; k < piezas.length; k++) {
        const p = piezas[k];
        if (usado[k] || probadas.has(p.clave)) continue;
        probadas.add(p.clave);
        if (!cabe(r, c, p)) continue;
        usado[k] = true; marcar(r, c, p, true); pos[k] = [r, c];
        if (resolver()) return true;
        usado[k] = false; marcar(r, c, p, false);
      }
      return false;
    };
    if (!resolver()) { limpiar(); colsEncajadas = cols; return; }
    piezas.forEach((p, k) => {
      p.b.style.gridColumn = `${pos[k][1] + 1} / span ${p.w}`;
      p.b.style.gridRow = `${pos[k][0] + 1} / span ${p.h}`;
    });
    cont.classList.add('encajado');
    colsEncajadas = cols;
  }
  let encajeTimer;
  const reencajar = () => { clearTimeout(encajeTimer); encajeTimer = setTimeout(encajarCasillas, 80); };
  addEventListener('resize', reencajar);
  if ('ResizeObserver' in window) new ResizeObserver(reencajar).observe($('#calendario'));

  let ultimosDisponibles = null;
  function actualizarCasillas() {
    const disp = diasDisponibles(), a = ahora();
    const hoyEs = a.y === C.anio && a.m === 12 ? a.d : 0;
    document.querySelectorAll('.casilla').forEach(b => {
      const n = +b.dataset.dia, d = diaPorNumero(n);
      const libre = n <= disp, abierta = libre && datos.abiertos.includes(n);
      b.classList.toggle('bloqueada', !libre);
      b.classList.toggle('abierta', abierta);
      b.classList.toggle('hoy', !abierta && n === hoyEs);
      b.setAttribute('aria-label', `Día ${n}: ${!libre ? 'todavía bloqueado' : abierta ? 'abierto, ' + t(d.titulo) : 'listo para abrir'}`);
    });
    if (ultimosDisponibles !== null && disp > ultimosDisponibles) {
      toast(`✨ ¡Se ha desbloqueado el día ${disp}! ✨`);
      Sonido.efecto('magia');
    }
    ultimosDisponibles = disp;
    pintarProgreso();
  }

  function marcarAbierta(n) {
    if (!datos.abiertos.includes(n)) { datos.abiertos.push(n); guardar(); }
    actualizarCasillas();
  }

  function alPulsar(n, el) {
    Sonido.desbloquear();
    if (!disponible(n)) {
      el.classList.remove('temblor'); void el.offsetWidth; el.classList.add('temblor');
      Sonido.efecto('bloqueado');
      toast(aleatorio(C.mensajesBloqueo || ['Todavía no toca…']));
      return;
    }
    const nueva = !datos.abiertos.includes(n);
    if (n === 24) {
      if (nueva) { el.classList.add('abriendo'); explosionDesde(el, { tipo: 'dorado', n: 20 }); }
      setTimeout(() => { el.classList.remove('abriendo'); abrirFinal(); }, nueva && !reducido ? 600 : 0);
      return;
    }
    if (nueva) {
      el.classList.add('abriendo');
      Sonido.efecto('abrir');
      explosionDesde(el, { tipo: Math.random() < 0.5 ? 'corazones' : 'estrellas', n: 20 });
      setTimeout(() => { el.classList.remove('abriendo'); marcarAbierta(n); abrirModal(n); }, reducido ? 80 : 800);
    } else {
      Sonido.efecto('clic');
      abrirModal(n);
    }
  }

  /* ---------------- Modal ---------------- */
  const modal = $('#modal');
  let limpiezaActual = null, focoAnterior = null;

  function abrirModal(n) {
    const d = diaPorNumero(n);
    const render = window.Regalos[d.tipo] || window.Regalos['carta-maquina'];
    focoAnterior = document.activeElement;
    $('#modal-dia').textContent = `Día ${n} · ${n} de diciembre`;
    $('#modal-titulo').textContent = t(d.titulo);
    const cont = $('#modal-contenido');
    cont.innerHTML = '';
    cont.className = 'modal-contenido tipo-' + d.tipo;
    modal.querySelector('.modal-tarjeta').className = 'modal-tarjeta tarjeta-' + d.tipo + ' tono-' + ((d.casilla && d.casilla.color) || 'rojo');
    clearTimeout(cierreTimer);
    if (typeof limpiezaActual === 'function') { try { limpiezaActual(); } catch (e) { /* nada */ } }
    modal.hidden = false;
    document.body.classList.add('sin-scroll');
    try { limpiezaActual = render(d, cont, ctx) || null; } catch (e) { console.error(e); limpiezaActual = null; cont.innerHTML = '<p>Ups, este regalo se ha enredado con el lazo. Revisa datos.js 🎀</p>'; }
    activarFotos(cont);
    $('.modal-tarjeta').scrollTop = 0;
    requestAnimationFrame(() => modal.classList.add('visible'));
    $('.modal-cerrar').focus({ preventScroll: true });
  }
  let cierreTimer;
  function cerrarModal() {
    if (modal.hidden) return;
    if (typeof limpiezaActual === 'function') { try { limpiezaActual(); } catch (e) { /* nada */ } }
    limpiezaActual = null;
    modal.classList.remove('visible');
    document.body.classList.remove('sin-scroll');
    clearTimeout(cierreTimer);
    cierreTimer = setTimeout(() => { modal.hidden = true; $('#modal-contenido').innerHTML = ''; }, reducido ? 0 : 280);
    if (focoAnterior && focoAnterior.focus) focoAnterior.focus({ preventScroll: true });
  }
  modal.addEventListener('click', e => { if (e.target.closest('[data-cerrar]')) { Sonido.efecto('clic'); cerrarModal(); } });

  /* ---------------- Día 24: el gran final ---------------- */
  function abrirFinal() {
    const d = diaPorNumero(24);
    const s = d.ultimaSorpresa || {};
    const f = $('#final');
    clearTimeout(finalTimer);
    f.classList.remove('brillando');
    focoAnterior = document.activeElement;
    f.innerHTML = `
      <div class="final-fondo"></div>
      <button class="final-cerrar" aria-label="Cerrar y volver al calendario">×</button>
      <div class="final-escena">
        <div class="final-rayos" aria-hidden="true"></div>
        <button class="final-regalo" aria-label="Abrir el gran regalo">
          <span class="fr-tapa"><span class="fr-lazo"><b></b><b></b></span></span>
          <span class="fr-caja"><span class="fr-cinta"></span><span class="fr-etiqueta">${esc('Para ' + C.nombreNovio)}</span></span>
        </button>
        <p class="final-instruccion">${esc(d.instruccion || 'Toca el regalo para abrirlo')}</p>
      </div>
      <div class="final-carta-zona" hidden>
        <article class="final-carta">
          <p class="final-dia">24 de diciembre · Nochebuena</p>
          <p class="carta-saludo">${esc(d.saludo || '')}</p>
          <div class="final-texto">${parrafos(d.texto || '')}</div>
          <p class="carta-firma">${esc(d.firma || '')}</p>
          <button class="btn btn-dorado final-boton">${esc(d.botonFinal || 'Tengo una última sorpresa para ti ❤️')}</button>
        </article>
        <div class="final-sorpresa" hidden>
          <div class="sorpresa-emoji">${esc(s.emoji || '🎁')}</div>
          <h3>${esc(s.titulo || 'Tu última sorpresa')}</h3>
          ${s.foto ? foto(s.foto, s.titulo, 'sorpresa-foto') : ''}
          <div>${parrafos(s.texto || '')}</div>
          <p class="sorpresa-feliz titulo-script">¡Feliz Navidad!</p>
        </div>
      </div>`;
    activarFotos(f);
    f.hidden = false;
    document.body.classList.add('sin-scroll');
    requestAnimationFrame(() => f.classList.add('visible'));
    Sonido.efecto('magia');

    const regalo = f.querySelector('.final-regalo');
    setTimeout(() => regalo.focus({ preventScroll: true }), 300);
    regalo.addEventListener('click', () => {
      if (regalo.classList.contains('abierto')) return;
      regalo.classList.add('abierto');
      f.classList.add('brillando');
      marcarAbierta(24);
      Sonido.efecto('gran');
      explosionDesde(regalo, { tipo: 'dorado', n: 40, fuerza: 2 });
      lluviaDorada(70);
      setTimeout(() => {
        f.querySelector('.final-escena').classList.add('oculta');
        const zona = f.querySelector('.final-carta-zona');
        zona.hidden = false;
        requestAnimationFrame(() => zona.classList.add('visible'));
        const ps = zona.querySelectorAll('.final-texto p');
        ps.forEach((p, i) => p.style.setProperty('--i', i));
        zona.style.setProperty('--n', ps.length);
      }, reducido ? 300 : 1900);
    });
    f.querySelector('.final-boton').addEventListener('click', e => {
      const sor = f.querySelector('.final-sorpresa');
      e.currentTarget.hidden = true;
      sor.hidden = false;
      Sonido.efecto('exito');
      confeti(); lluviaDorada(40);
      setTimeout(() => sor.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'center' }), 50);
    });
    f.querySelector('.final-cerrar').addEventListener('click', cerrarFinal);
  }
  let finalTimer;
  function cerrarFinal() {
    const f = $('#final');
    if (f.hidden) return;
    f.classList.remove('visible');
    document.body.classList.remove('sin-scroll');
    finalTimer = setTimeout(() => { f.hidden = true; f.innerHTML = ''; f.classList.remove('brillando'); }, 400);
    if (focoAnterior && focoAnterior.focus) focoAnterior.focus({ preventScroll: true });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (!$('#final').hidden) cerrarFinal(); else cerrarModal(); }
  });

  /* ---------------- Botones de música y sonido ---------------- */
  function actualizarBotonesSonido() {
    const bm = $('#btn-musica'), bs = $('#btn-sonido');
    bm.setAttribute('aria-pressed', Sonido.musica); bm.classList.toggle('apagado', !Sonido.musica);
    bs.setAttribute('aria-pressed', Sonido.efectos); bs.classList.toggle('apagado', !Sonido.efectos);
  }
  $('#btn-musica').addEventListener('click', () => {
    Sonido.desbloquear();
    const v = !Sonido.musica; Sonido.setMusica(v);
    datos.prefs.musica = v; guardar();
    toast(v ? '🎵 Música activada' : '🔇 Música en pausa');
    actualizarBotonesSonido();
  });
  $('#btn-sonido').addEventListener('click', () => {
    const v = !Sonido.efectos; Sonido.setEfectos(v);
    datos.prefs.sonido = v; guardar();
    if (v) Sonido.efecto('clic');
    toast(v ? '🔔 Efectos activados' : '🔕 Efectos desactivados');
    actualizarBotonesSonido();
  });

  /* ---------------- Modo prueba ---------------- */
  function pintarModoPrueba() {
    if (!enPrueba) return;
    const b = $('#banner-prueba');
    b.hidden = false;
    b.innerHTML = `🧪 MODO PRUEBA: fecha simulada ${escapar(C.modoPrueba.fecha)}. Desactívalo en datos.js antes de compartir. <button type="button">Borrar progreso</button>`;
    b.querySelector('button').addEventListener('click', () => {
      localStorage.removeItem(CLAVE); location.reload();
    });
  }

  /* ---------------- Arranque ---------------- */
  function arrancar() {
    Sonido.setEfectos(datos.prefs.sonido !== false);
    iniciarCielo(); iniciarGuirnalda(); iniciarNieve();
    pintarBienvenida(); pintarCabecera(); pintarModoPrueba();
    construirCalendario(); pintarDeco(); pintarCuenta();
    actualizarBotonesSonido();
    // Cada segundo: cuenta atrás y desbloqueo automático a medianoche (hora de España)
    setInterval(() => {
      pintarCuenta();
      if (diasDisponibles() !== ultimosDisponibles) { actualizarCasillas(); pintarDeco(); }
    }, 1000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { actualizarCasillas(); pintarDeco(); pintarCuenta(); } });
  }
  arrancar();
})();
