/* =====================================================================
   Los tipos de regalo. Cada función recibe:
     d   → los datos del día (de datos.js)
     el  → el contenedor donde pintar el regalo
     x   → utilidades (textos, fotos, sonidos, partículas, estado guardado)
   y puede devolver una función de limpieza que se ejecuta al cerrar.
   ===================================================================== */
window.Regalos = (() => {
  const R = {};
  const listaHTML = (arr, fn) => (arr || []).map(fn).join('');
  const intro = (x, txt) => txt ? `<p class="regalo-intro">${x.esc(txt)}</p>` : '';

  /* ───────────── CITA ───────────── */
  R['cita'] = (d, el, x) => {
    const st = x.estado(d.dia);
    el.innerHTML = `
      <div class="cita">
        <div class="cita-ilus" aria-hidden="true">
          <span class="cita-emoji">${x.esc(d.ilustracion || '💝')}</span>
          <i class="destello d1">✦</i><i class="destello d2">✧</i><i class="destello d3">✦</i>
        </div>
        <p class="etiqueta">Propuesta de cita</p>
        <h3 class="cita-titulo">${x.esc(d.cita || d.titulo)}</h3>
        <div class="cita-desc">${x.parrafos(d.descripcion)}</div>
        ${d.detalles && d.detalles.length ? `<ul class="cita-detalles">${listaHTML(d.detalles, z => `<li><span aria-hidden="true">${x.esc(z.icono || '•')}</span>${x.esc(z.texto)}</li>`)}</ul>` : ''}
        <div class="vale">
          <div class="vale-izq"><small>VALE POR</small><strong>${x.esc(d.vale || d.cita)}</strong><small>Válido: ${x.esc(d.validez || 'cuando tú quieras')}</small></div>
          <div class="vale-der" aria-hidden="true">❤</div>
          <div class="sello-canjeado" aria-hidden="true">¡Reservado!</div>
        </div>
        <p class="romantico">${x.esc(d.mensaje || '')}</p>
        <button class="btn btn-rojo cita-canjear"></button>
      </div>`;
    const vale = el.querySelector('.vale'), btn = el.querySelector('.cita-canjear');
    const pintar = () => {
      const c = !!st.get().canjeado;
      vale.classList.toggle('canjeado', c);
      btn.textContent = c ? '¡Cita reservada! ❤️' : '¡Quiero canjearlo! 🎟️';
    };
    pintar();
    btn.addEventListener('click', () => {
      if (st.get().canjeado) { x.toast('Ya está reservada. ¡Qué ganas! 😍'); return; }
      st.set({ canjeado: true }); pintar();
      x.sonido.efecto('exito'); x.explosionDesde(btn, { tipo: 'corazones', n: 24 });
      x.toast('¡Cita reservada! Haz captura y enséñamela 📸');
    });
  };

  /* ───────────── CARTA EN SOBRE ───────────── */
  R['carta-sobre'] = (d, el, x) => {
    el.innerHTML = `
      <div class="sobre-escena">
        <button class="sobre" aria-label="Abrir el sobre">
          <span class="sobre-trasera"></span>
          <span class="sobre-carta"><span>${x.esc(d.sobreTexto || 'Para {nombre}')}</span></span>
          <span class="sobre-frente"></span>
          <span class="sobre-solapa"></span>
          <span class="sobre-sello">❤</span>
        </button>
        <p class="pista-toque">Toca el sobre para abrirlo</p>
      </div>
      <article class="carta-papel" hidden>
        <p class="carta-saludo">${x.esc(d.saludo || '')}</p>
        ${x.parrafos(d.texto)}
        <p class="carta-firma">${x.esc(d.firma || '')}</p>
      </article>`;
    const sobre = el.querySelector('.sobre');
    let tm;
    sobre.addEventListener('click', () => {
      if (sobre.classList.contains('abierto')) return;
      sobre.classList.add('abierto');
      x.sonido.efecto('magia');
      tm = setTimeout(() => {
        el.querySelector('.sobre-escena').hidden = true;
        const p = el.querySelector('.carta-papel');
        p.hidden = false; p.classList.add('aparece');
        x.explosionDesde(p, { tipo: 'corazones', n: 14 });
      }, x.reducido ? 100 : 1500);
    });
    return () => clearTimeout(tm);
  };

  /* ───────────── CARTA A MÁQUINA DE ESCRIBIR ───────────── */
  R['carta-maquina'] = (d, el, x) => {
    const texto = x.t(d.texto || '');
    el.innerHTML = `
      <article class="carta-papel papel-maquina">
        <div class="maquina-texto" aria-live="off"></div><span class="cursor" aria-hidden="true">|</span>
        <p class="carta-firma" hidden>${x.esc(d.firma || '')}</p>
        <p class="sr">${x.escapar(texto)}</p>
      </article>
      <div class="acciones"><button class="btn btn-suave saltar">Saltar animación ⏩</button></div>`;
    const caja = el.querySelector('.maquina-texto'), saltar = el.querySelector('.saltar');
    let i = 0, timer;
    const fin = () => {
      clearTimeout(timer); caja.textContent = texto;
      el.querySelector('.cursor').classList.add('fin');
      el.querySelector('.carta-firma').hidden = false;
      saltar.hidden = true;
    };
    const escribir = () => {
      if (i >= texto.length) { fin(); x.explosionDesde(caja, { tipo: 'corazones', n: 12 }); return; }
      i++;
      caja.textContent = texto.slice(0, i);
      const ch = texto[i - 1];
      if (i % 2 === 0 && ch !== ' ') x.sonido.efecto('tecla');
      timer = setTimeout(escribir, ch === '\n' ? 260 : /[.,…!?]/.test(ch) ? 180 : 32 + Math.random() * 30);
    };
    if (x.reducido) fin(); else timer = setTimeout(escribir, 500);
    saltar.addEventListener('click', fin);
    return () => clearTimeout(timer);
  };

  /* ───────────── CARTA QUE SE DESPLIEGA ───────────── */
  R['carta-desplegable'] = (d, el, x) => {
    const partes = d.partes || [d.texto || ''];
    el.innerHTML = `
      <div class="carta-doblada">
        <button class="doblada" aria-label="Desplegar la carta"><span>${x.esc(d.sobreTexto || 'Ábreme')}</span></button>
        <p class="pista-toque">Toca la carta para desplegarla</p>
      </div>
      <div class="pliegues" hidden>
        ${listaHTML(partes, (p, i) => `<div class="pliegue" style="--i:${i}"><div class="pliegue-cara">${x.parrafos(p)}</div></div>`)}
      </div>`;
    const btn = el.querySelector('.doblada');
    btn.addEventListener('click', () => {
      x.sonido.efecto('magia');
      el.querySelector('.carta-doblada').hidden = true;
      const pl = el.querySelector('.pliegues');
      pl.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => pl.classList.add('desplegada')));
    });
  };

  /* ───────────── CARTA CON FOTO ───────────── */
  R['carta-foto'] = (d, el, x) => {
    el.innerHTML = `
      <div class="carta-foto">
        <figure class="polaroid"><i class="cinta" aria-hidden="true"></i>${x.foto(d.foto, d.pieFoto)}<figcaption>${x.esc(d.pieFoto || '')}</figcaption></figure>
        <article class="carta-papel manuscrita">
          <p class="carta-saludo">${x.esc(d.saludo || '')}</p>
          ${x.parrafos(d.texto)}
          <p class="carta-firma">${x.esc(d.firma || '')}</p>
        </article>
      </div>`;
  };

  /* ───────────── TARJETA DE CORAZONES ───────────── */
  R['tarjeta-corazones'] = (d, el, x) => {
    const razones = d.razones || [];
    const st = x.estado(d.dia);
    const vistas = new Set(st.get().vistas || []);
    const pos = razones.map((_, i) => {
      const col = i % 4, fila = Math.floor(i / 4);
      return { l: 8 + col * 23 + Math.random() * 8, t: 10 + fila * 42 + Math.random() * 16 };
    });
    el.innerHTML = `
      <div class="corazones">
        <div class="corazones-campo">
          ${listaHTML(razones, (_, i) => `<button class="corazon ${vistas.has(i) ? 'visto' : ''}" style="left:${pos[i].l}%;top:${pos[i].t}%;--del:${(i * 0.37) % 2}s" aria-label="Corazón ${i + 1}">❤</button>`)}
        </div>
        <div class="corazones-centro">
          <h3>${x.esc(d.titular || 'Toca los corazones')}</h3>
          <p>${x.esc(d.texto || '')}</p>
          <p class="razon-actual" aria-live="polite">❤ ❤ ❤</p>
          <p class="razones-cuenta"><b>${vistas.size}</b> / ${razones.length} razones descubiertas</p>
        </div>
        <ol class="razones-lista">${listaHTML([...vistas].sort((a, b) => a - b), i => `<li>${x.esc(razones[i])}</li>`)}</ol>
        <p class="razones-final" ${vistas.size === razones.length ? '' : 'hidden'}>${x.esc(d.mensajeFinal || '')}</p>
      </div>`;
    const actual = el.querySelector('.razon-actual'), cuenta = el.querySelector('.razones-cuenta b'), lista = el.querySelector('.razones-lista');
    el.querySelectorAll('.corazon').forEach((b, i) => b.addEventListener('click', () => {
      x.explosionDesde(b, { tipo: 'corazones', n: 10 });
      x.sonido.efecto('pop');
      actual.textContent = x.t(razones[i]);
      actual.classList.remove('salta'); void actual.offsetWidth; actual.classList.add('salta');
      if (!vistas.has(i)) {
        vistas.add(i); b.classList.add('visto');
        st.set({ vistas: [...vistas] });
        cuenta.textContent = vistas.size;
        lista.insertAdjacentHTML('beforeend', `<li>${x.esc(razones[i])}</li>`);
        if (vistas.size === razones.length) {
          el.querySelector('.razones-final').hidden = false;
          x.sonido.efecto('exito'); x.confeti();
        }
      }
    }));
  };

  /* ───────────── QUIZ ───────────── */
  R['quiz'] = (d, el, x) => {
    const preguntas = d.preguntas || [];
    const st = x.estado(d.dia);
    let i = 0, aciertos = 0;
    const pintarInicio = () => {
      const mejor = st.get().mejor;
      el.innerHTML = `
        <div class="juego quiz">
          <div class="juego-icono" aria-hidden="true">🧠</div>
          ${intro(x, d.intro)}
          <p class="quiz-info">${preguntas.length} preguntas${mejor != null ? ` · Tu mejor resultado: <b>${mejor}/${preguntas.length}</b>` : ''}</p>
          <button class="btn btn-rojo empezar">¡Empezar el quiz!</button>
        </div>`;
      el.querySelector('.empezar').addEventListener('click', () => { i = 0; aciertos = 0; pintarPregunta(); });
    };
    const pintarPregunta = () => {
      const p = preguntas[i];
      el.innerHTML = `
        <div class="juego quiz">
          <div class="quiz-progreso"><span>Pregunta ${i + 1} de ${preguntas.length}</span><span>✔ ${aciertos}</span></div>
          <div class="barra-mini"><i style="width:${(i / preguntas.length) * 100}%"></i></div>
          <h3 class="quiz-pregunta">${x.esc(p.pregunta)}</h3>
          <div class="opciones">${listaHTML(p.opciones, (o, k) => `<button class="opcion" data-k="${k}">${x.esc(o)}</button>`)}</div>
          <p class="quiz-comentario" aria-live="polite"></p>
          <button class="btn btn-verde siguiente" hidden>${i + 1 < preguntas.length ? 'Siguiente →' : 'Ver resultado 🏆'}</button>
        </div>`;
      el.querySelectorAll('.opcion').forEach(b => b.addEventListener('click', () => {
        const k = +b.dataset.k, ok = k === p.correcta;
        el.querySelectorAll('.opcion').forEach(o => { o.disabled = true; if (+o.dataset.k === p.correcta) o.classList.add('correcta'); });
        if (ok) { aciertos++; x.sonido.efecto('exito'); x.explosionDesde(b, { tipo: 'estrellas', n: 12 }); }
        else { b.classList.add('incorrecta'); x.sonido.efecto('error'); }
        el.querySelector('.quiz-comentario').textContent = (ok ? '¡Correcto! ' : '¡Ooh, no! ') + x.t(p.comentario || '');
        el.querySelector('.siguiente').hidden = false;
        el.querySelector('.siguiente').focus({ preventScroll: true });
      }));
      el.querySelector('.siguiente').addEventListener('click', () => { i++; i < preguntas.length ? pintarPregunta() : pintarFinal(); });
    };
    const pintarFinal = () => {
      const res = (d.resultados || []).slice().sort((a, b) => b.minimo - a.minimo).find(r => aciertos >= r.minimo);
      st.set({ mejor: Math.max(aciertos, st.get().mejor || 0) });
      el.innerHTML = `
        <div class="juego quiz quiz-final">
          <div class="quiz-nota"><b>${aciertos}</b><span>/ ${preguntas.length}</span></div>
          <p class="quiz-mensaje">${x.esc(res ? res.texto : '¡Gracias por jugar!')}</p>
          <button class="btn btn-suave repetir">Volver a jugar ↺</button>
        </div>`;
      if (aciertos >= preguntas.length * 0.6) { x.confeti(); x.sonido.efecto('gran'); }
      el.querySelector('.repetir').addEventListener('click', () => { i = 0; aciertos = 0; pintarPregunta(); });
    };
    pintarInicio();
  };

  /* ───────────── JUEGO DE PAREJAS ───────────── */
  R['parejas'] = (d, el, x) => {
    const st = x.estado(d.dia);
    let bloqueo = false, primera = null, movimientos = 0, encontradas = 0, temporizador;
    const base = (d.cartas || []).slice(0, 8);
    const pintar = () => {
      const mazo = x.barajar([...base.keys(), ...base.keys()]);
      movimientos = 0; encontradas = 0; primera = null; bloqueo = false;
      const mejor = st.get().mejor;
      el.innerHTML = `
        <div class="juego parejas">
          ${intro(x, d.intro)}
          <div class="parejas-info"><span>Movimientos: <b class="mov">0</b></span><span>Parejas: <b class="enc">0</b>/${base.length}</span>${mejor ? `<span>Récord: <b>${mejor}</b></span>` : ''}</div>
          <div class="tablero">${listaHTML(mazo, k => `
            <button class="carta-mem" data-k="${k}" aria-label="Carta boca abajo">
              <span class="cm-interior">
                <span class="cm-cara cm-dorso" aria-hidden="true">❄</span>
                <span class="cm-cara cm-frente" aria-hidden="true">${base[k].foto ? `<img src="${x.escapar(base[k].foto)}" alt="" onerror="this.replaceWith(document.createTextNode('${x.escapar(base[k].emoji || '❤')}'))">` : x.esc(base[k].emoji || '❤')}</span>
              </span>
            </button>`)}</div>
          <div class="parejas-premio" hidden><p>${x.esc(d.premio || '¡Ganaste!')}</p><button class="btn btn-suave repetir">Jugar otra vez ↺</button></div>
        </div>`;
      el.querySelectorAll('.carta-mem').forEach(c => c.addEventListener('click', () => voltear(c)));
      el.querySelector('.repetir').addEventListener('click', pintar);
    };
    const voltear = c => {
      if (bloqueo || c.classList.contains('girada') || c.classList.contains('hecha')) return;
      c.classList.add('girada'); x.sonido.efecto('clic');
      if (!primera) { primera = c; return; }
      movimientos++; el.querySelector('.mov').textContent = movimientos;
      if (primera.dataset.k === c.dataset.k) {
        [primera, c].forEach(z => { z.classList.add('hecha'); z.setAttribute('aria-label', 'Pareja encontrada'); });
        x.explosionDesde(c, { tipo: 'estrellas', n: 8 }); x.sonido.efecto('pop');
        primera = null; encontradas++;
        el.querySelector('.enc').textContent = encontradas;
        if (encontradas === base.length) {
          const mejor = st.get().mejor;
          if (!mejor || movimientos < mejor) st.set({ mejor: movimientos });
          temporizador = setTimeout(() => { el.querySelector('.parejas-premio').hidden = false; x.confeti(); x.sonido.efecto('gran'); }, 500);
        }
      } else {
        bloqueo = true;
        const a = primera; primera = null;
        temporizador = setTimeout(() => { a.classList.remove('girada'); c.classList.remove('girada'); bloqueo = false; }, 850);
      }
    };
    pintar();
    return () => clearTimeout(temporizador);
  };

  /* ───────────── RASCA Y GANA ───────────── */
  R['rasca'] = (d, el, x) => {
    const st = x.estado(d.dia);
    el.innerHTML = `
      ${intro(x, d.intro)}
      <div class="rasca-zona">
        <div class="rasca-premio">
          <span class="rasca-emoji" aria-hidden="true">${x.esc(d.premioEmoji || '🎁')}</span>
          <h3>${x.esc(d.premio)}</h3>
          <p>${x.esc(d.detalle || '')}</p>
        </div>
        <canvas class="rasca-capa" aria-label="Zona para rascar"></canvas>
      </div>
      <p class="pista-toque rasca-pista">${st.get().revelado ? '¡Premio descubierto! 🎉' : 'Rasca con el dedo o con el ratón ✨'}</p>
      <div class="acciones"><button class="btn btn-suave rasca-todo">${st.get().revelado ? '' : 'Descubrirlo todo de golpe'}</button></div>`;
    const cv = el.querySelector('.rasca-capa'), zona = el.querySelector('.rasca-zona'), btnTodo = el.querySelector('.rasca-todo');
    const revelar = () => {
      if (cv.classList.contains('fuera')) return;
      cv.classList.add('fuera'); btnTodo.hidden = true;
      el.querySelector('.rasca-pista').textContent = '¡Premio descubierto! 🎉';
      if (!st.get().revelado) { st.set({ revelado: true }); x.sonido.efecto('gran'); x.confeti(); }
    };
    if (st.get().revelado) { cv.remove(); btnTodo.hidden = true; return; }
    btnTodo.addEventListener('click', revelar);
    const g = cv.getContext('2d');
    let dpr = 1, rascando = false, ultimo = null, cuenta = 0;
    const preparar = () => {
      const r = zona.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = r.width * dpr; cv.height = r.height * dpr;
      const gr = g.createLinearGradient(0, 0, cv.width, cv.height);
      gr.addColorStop(0, '#b8862b'); gr.addColorStop(0.35, '#f4dc97'); gr.addColorStop(0.6, '#d6a84a'); gr.addColorStop(1, '#a87b25');
      g.fillStyle = gr; g.fillRect(0, 0, cv.width, cv.height);
      g.fillStyle = 'rgba(255,255,255,.25)';
      for (let i = 0; i < 160; i++) g.fillRect(Math.random() * cv.width, Math.random() * cv.height, 2 * dpr, 2 * dpr);
      g.fillStyle = '#7a5510'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `800 ${22 * dpr}px "Playfair Display", serif`;
      g.fillText('✦ RASCA AQUÍ ✦', cv.width / 2, cv.height / 2);
      g.font = `${15 * dpr}px Nunito, sans-serif`;
      g.fillText('tu premio te espera', cv.width / 2, cv.height / 2 + 28 * dpr);
    };
    const punto = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr }; };
    const rascar = p => {
      g.globalCompositeOperation = 'destination-out';
      g.lineWidth = 38 * dpr; g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); g.moveTo((ultimo || p).x, (ultimo || p).y); g.lineTo(p.x, p.y); g.stroke();
      ultimo = p;
      if (++cuenta % 12 === 0) comprobar();
    };
    const comprobar = () => {
      const img = g.getImageData(0, 0, cv.width, cv.height).data;
      let claros = 0, total = 0;
      for (let i = 3; i < img.length; i += 4 * 40) { total++; if (img[i] < 40) claros++; }
      if (claros / total > 0.5) revelar();
    };
    cv.addEventListener('pointerdown', e => { rascando = true; ultimo = null; cv.setPointerCapture(e.pointerId); rascar(punto(e)); });
    cv.addEventListener('pointermove', e => { if (rascando) rascar(punto(e)); });
    const soltar = () => { rascando = false; ultimo = null; comprobar(); };
    cv.addEventListener('pointerup', soltar); cv.addEventListener('pointercancel', soltar);
    requestAnimationFrame(preparar);
    if (document.fonts) document.fonts.ready.then(() => { if (cuenta === 0) preparar(); });
  };

  /* ───────────── ELIGE TU CITA ───────────── */
  R['elige-cita'] = (d, el, x) => {
    const pasos = d.pasos || [];
    const st = x.estado(d.dia);
    let eleccion = [];
    const pintarPaso = i => {
      const p = pasos[i];
      el.innerHTML = `
        <div class="juego elige">
          ${i === 0 ? intro(x, d.intro) : ''}
          <div class="pasos-puntos">${listaHTML(pasos, (_, k) => `<i class="${k < i ? 'hecho' : k === i ? 'actual' : ''}"></i>`)}</div>
          <h3 class="elige-pregunta">${x.esc(p.pregunta)}</h3>
          <div class="elige-opciones">${listaHTML(p.opciones, (o, k) => `<button class="elige-opcion" data-k="${k}"><span aria-hidden="true">${x.esc(o.emoji || '✨')}</span>${x.esc(o.texto)}</button>`)}</div>
          ${i > 0 ? '<button class="btn btn-suave atras">← Atrás</button>' : ''}
        </div>`;
      el.querySelectorAll('.elige-opcion').forEach(b => b.addEventListener('click', () => {
        x.sonido.efecto('pop'); x.explosionDesde(b, { tipo: 'estrellas', n: 8 });
        eleccion[i] = p.opciones[+b.dataset.k];
        setTimeout(() => (i + 1 < pasos.length ? pintarPaso(i + 1) : pintarFinal(true)), 280);
      }));
      const atras = el.querySelector('.atras');
      if (atras) atras.addEventListener('click', () => pintarPaso(i - 1));
    };
    const pintarFinal = nueva => {
      if (nueva) st.set({ eleccion });
      el.innerHTML = `
        <div class="juego elige elige-final">
          <p class="etiqueta">Tu cita perfecta</p>
          <ol class="plan">${listaHTML(eleccion, (o, k) => `<li style="--i:${k}"><span class="plan-emoji" aria-hidden="true">${x.esc(o.emoji)}</span><span><small>${x.esc(pasos[k].pregunta)}</small>${x.esc(o.texto)}</span></li>`)}</ol>
          <p class="romantico">${x.esc(d.mensajeFinal || '')}</p>
          <button class="btn btn-suave de-nuevo">Volver a elegir ↺</button>
        </div>`;
      if (nueva) { x.sonido.efecto('gran'); x.confeti(); }
      el.querySelector('.de-nuevo').addEventListener('click', () => { eleccion = []; pintarPaso(0); });
    };
    const guardada = st.get().eleccion;
    if (guardada && guardada.length === pasos.length) { eleccion = guardada; pintarFinal(false); } else pintarPaso(0);
  };

  /* ───────────── ATRAPA LOS REGALOS (minijuego) ───────────── */
  R['atrapa-regalos'] = (d, el, x) => {
    const st = x.estado(d.dia);
    const meta = d.meta || 15, vidasIni = d.vidas || 3;
    const buenos = d.buenos || ['🎁', '🍪', '⭐', '❤️', '🧦'];
    const malo = d.malo || '🪨';
    const jug = d.jugador || '🛷';
    el.innerHTML = `
      <div class="juego atrapa">
        ${intro(x, d.intro)}
        <div class="atrapa-hud"><span class="atrapa-puntos"></span><span class="atrapa-vidas"></span></div>
        <div class="atrapa-zona">
          <canvas class="atrapa-lienzo" aria-label="Minijuego: mueve el trineo para atrapar regalos"></canvas>
          <div class="atrapa-capa">
            <p class="atrapa-msg">Atrapa <b>${meta}</b> regalos con el trineo.<br>¡Cuidado con el carbón ${x.esc(malo)}!</p>
            <button class="btn btn-rojo atrapa-jugar">¡Jugar! ▶</button>
          </div>
        </div>
        <p class="pista-toque">Arrastra el dedo (o usa ← →) para mover el trineo</p>
        <div class="atrapa-premio" ${st.get().ganado ? '' : 'hidden'}>
          <p class="etiqueta">Tu premio</p>
          <h3 class="tesoro-titulo">${x.esc(d.premio || '¡Has ganado!')}</h3>
          <p class="romantico">${x.esc(d.detalle || '')}</p>
        </div>
      </div>`;
    const cv = el.querySelector('canvas'), g = cv.getContext('2d'), zona = el.querySelector('.atrapa-zona');
    const capa = el.querySelector('.atrapa-capa'), msg = el.querySelector('.atrapa-msg'), btn = el.querySelector('.atrapa-jugar');
    const hudP = el.querySelector('.atrapa-puntos'), hudV = el.querySelector('.atrapa-vidas');
    let W = 0, H = 0, dpr = 1, raf = 0, jugando = false, ultimo = 0, siguiente = 0;
    let px = 0.5, objetivo = 0.5, puntos = 0, vidas = vidasIni, objs = [], flashes = [];
    const teclas = {};
    const medir = () => {
      const r = zona.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const hud = () => {
      hudP.textContent = `🎁 ${puntos} / ${meta}`;
      hudV.textContent = '❤️'.repeat(Math.max(vidas, 0)) + '🤍'.repeat(Math.max(vidasIni - vidas, 0));
    };
    const tam = () => Math.max(28, W * 0.1);
    const dibujar = () => {
      g.clearRect(0, 0, W, H);
      const s = tam();
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `${s}px serif`;
      objs.forEach(o => { g.save(); g.translate(o.x * W, o.y); g.rotate(o.rot); g.fillText(o.e, 0, 0); g.restore(); });
      g.font = `${s * 1.4}px serif`;
      g.save(); g.translate(px * W, H - s * 0.9); g.scale(-1, 1); g.fillText(jug, 0, 0); g.restore();
      g.font = `800 ${Math.round(s * 0.6)}px Nunito, sans-serif`;
      flashes.forEach(f => { g.globalAlpha = Math.max(f.vida, 0); g.fillStyle = f.color; g.fillText(f.txt, f.x, f.y); });
      g.globalAlpha = 1;
    };
    const fin = gano => {
      jugando = false; cancelAnimationFrame(raf);
      capa.hidden = false;
      if (gano) {
        msg.innerHTML = `¡Lo conseguiste! 🎉<br>${puntos} regalos atrapados`;
        btn.textContent = 'Jugar otra vez ↺';
        x.sonido.efecto('gran'); x.confeti();
        st.set({ ganado: true });
        const pr = el.querySelector('.atrapa-premio'); pr.hidden = false;
        setTimeout(() => pr.scrollIntoView({ behavior: x.reducido ? 'auto' : 'smooth', block: 'center' }), 400);
      } else {
        msg.innerHTML = `¡Oh, no! Demasiado carbón ${x.esc(malo)}<br>Llevabas ${puntos} de ${meta}. ¡Tú puedes!`;
        btn.textContent = 'Reintentar ↺';
        x.sonido.efecto('error');
      }
    };
    const paso = t => {
      if (!jugando) return;
      if (!el.isConnected) { jugando = false; return; }
      const dt = Math.min((t - ultimo) / 1000, 0.05); ultimo = t;
      const nivel = 1 + puntos / meta;          // se acelera según avanzas
      if (teclas.ArrowLeft) objetivo -= dt * 1.3;
      if (teclas.ArrowRight) objetivo += dt * 1.3;
      objetivo = Math.min(0.94, Math.max(0.06, objetivo));
      px += (objetivo - px) * Math.min(1, dt * 14);
      if (t >= siguiente) {
        const esMalo = Math.random() < 0.22 + 0.12 * (nivel - 1);
        objs.push({ x: 0.08 + Math.random() * 0.84, y: -30, v: H * (0.28 + Math.random() * 0.12) * nivel, e: esMalo ? malo : x.aleatorio(buenos), malo: esMalo, rot: (Math.random() - 0.5) * 0.5 });
        siguiente = t + (900 - 380 * (nivel - 1)) * (0.7 + Math.random() * 0.6);
      }
      const s = tam(), ySled = H - s * 0.9;
      objs = objs.filter(o => {
        o.y += o.v * dt;
        if (o.y > ySled - s * 0.6 && o.y < ySled + s * 0.3 && Math.abs(o.x - px) * W < s * 0.95) {
          if (o.malo) {
            vidas--; x.sonido.efecto('error');
            flashes.push({ txt: '-1 ❤️', x: o.x * W, y: o.y, vida: 1, color: '#7a1020' });
            zona.classList.remove('temblor'); void zona.offsetWidth; zona.classList.add('temblor');
          } else {
            puntos++; x.sonido.efecto('pop');
            flashes.push({ txt: '+1', x: o.x * W, y: o.y, vida: 1, color: '#1f6b3a' });
          }
          hud();
          return false;
        }
        return o.y < H + 40;
      });
      flashes = flashes.filter(f => { f.y -= 40 * dt; f.vida -= dt * 1.5; return f.vida > 0; });
      dibujar();
      if (puntos >= meta) return fin(true);
      if (vidas <= 0) return fin(false);
      raf = requestAnimationFrame(paso);
    };
    const empezar = () => {
      medir();
      puntos = 0; vidas = vidasIni; objs = []; flashes = []; px = objetivo = 0.5;
      hud(); capa.hidden = true; jugando = true;
      x.sonido.efecto('clic');
      ultimo = siguiente = performance.now();
      raf = requestAnimationFrame(paso);
    };
    btn.addEventListener('click', empezar);
    const mover = e => { if (!jugando) return; const r = cv.getBoundingClientRect(); objetivo = (e.clientX - r.left) / r.width; };
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); mover(e); });
    cv.addEventListener('pointermove', mover);
    const abajo = e => { if (jugando && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { teclas[e.key] = true; e.preventDefault(); } };
    const arriba = e => { teclas[e.key] = false; };
    document.addEventListener('keydown', abajo); document.addEventListener('keyup', arriba);
    const alRedimensionar = () => { medir(); dibujar(); };
    addEventListener('resize', alRedimensionar);
    hud();
    requestAnimationFrame(() => { medir(); dibujar(); });
    return () => {
      jugando = false; cancelAnimationFrame(raf);
      document.removeEventListener('keydown', abajo); document.removeEventListener('keyup', arriba);
      removeEventListener('resize', alRedimensionar);
    };
  };

  /* ───────────── SOPA DE LETRAS (minijuego) ───────────── */
  R['sopa-letras'] = (d, el, x) => {
    const st = x.estado(d.dia);
    const palabras = (d.palabras || []).map(p => x.normalizar(p).replace(/[^a-z]/g, '').toUpperCase()).filter(Boolean);
    const DIRS = [[0, 1], [1, 0], [1, 1], [-1, 1]];
    const generar = n => {
      for (let intento = 0; intento < 60; intento++) {
        const g = Array.from({ length: n }, () => Array(n).fill(''));
        const pos = {};
        const ok = [...palabras].sort((a, b) => b.length - a.length).every(w => {
          for (let k = 0; k < 300; k++) {
            const [dr, dc] = DIRS[Math.floor(Math.random() * DIRS.length)];
            const r0 = Math.floor(Math.random() * n), c0 = Math.floor(Math.random() * n);
            const r1 = r0 + dr * (w.length - 1), c1 = c0 + dc * (w.length - 1);
            if (r1 < 0 || r1 >= n || c1 < 0 || c1 >= n) continue;
            let cabe = true;
            for (let i = 0; i < w.length; i++) { const v = g[r0 + dr * i][c0 + dc * i]; if (v && v !== w[i]) { cabe = false; break; } }
            if (!cabe) continue;
            for (let i = 0; i < w.length; i++) g[r0 + dr * i][c0 + dc * i] = w[i];
            pos[w] = { r0, c0, dr, dc };
            return true;
          }
          return false;
        });
        if (ok) {
          const abc = 'ABCDEFGHIJLMNOPRSTUVZ';
          g.forEach(f => f.forEach((v, c) => { if (!v) f[c] = abc[Math.floor(Math.random() * abc.length)]; }));
          return { n, g, pos };
        }
      }
      return generar(n + 1);
    };
    const minimo = Math.max(8, ...palabras.map(w => w.length));
    let tab = st.get().tablero;
    if (!tab || tab.firma !== palabras.join(',')) {
      tab = Object.assign(generar(Math.max(d.tamano || 10, minimo)), { firma: palabras.join(',') });
      st.set({ tablero: tab, encontradas: [] });
    }
    const encontradas = new Set(st.get().encontradas || []);
    const n = tab.n;
    el.innerHTML = `
      <div class="juego sopa">
        ${intro(x, d.intro)}
        <ul class="sopa-lista">${listaHTML(palabras, w => `<li data-w="${w}">${w}</li>`)}</ul>
        <div class="sopa-rejilla" style="--n:${n}">${tab.g.map((f, r) => f.map((v, c) => `<span class="sopa-celda" data-r="${r}" data-c="${c}">${v}</span>`).join('')).join('')}</div>
        <p class="pista-toque">Toca la primera letra y luego la última (o arrastra)</p>
        <div class="sopa-final" hidden>
          <p class="etiqueta">¡Sopa completada!</p>
          <h3 class="tesoro-titulo">${x.esc(x.t ? x.t(d.premio || '') : (d.premio || ''))}</h3>
          <p class="romantico">${x.esc(x.t ? x.t(d.mensajeFinal || '') : (d.mensajeFinal || ''))}</p>
          <button class="btn btn-suave sopa-nueva">Jugar con otra sopa ↺</button>
        </div>
      </div>`;
    const rej = el.querySelector('.sopa-rejilla');
    const celda = (r, c) => rej.children[r * n + c];
    const marcar = (w, animar) => {
      const p = tab.pos[w];
      for (let i = 0; i < w.length; i++) {
        const ce = celda(p.r0 + p.dr * i, p.c0 + p.dc * i);
        ce.classList.add('hallada');
        if (animar) ce.style.animationDelay = `${i * 0.05}s`;
      }
      el.querySelector(`.sopa-lista li[data-w="${w}"]`).classList.add('hecha');
    };
    const comprobarFin = nueva => {
      if (encontradas.size < palabras.length) return;
      el.querySelector('.sopa-final').hidden = false;
      if (nueva) { x.confeti(); x.sonido.efecto('gran'); }
    };
    encontradas.forEach(w => tab.pos[w] && marcar(w, false));
    comprobarFin(false);
    let inicio = null, arrastrando = false, movido = false;
    const linea = (a, b) => {
      const dr = Math.sign(b.r - a.r), dc = Math.sign(b.c - a.c);
      const lr = Math.abs(b.r - a.r), lc = Math.abs(b.c - a.c);
      if (lr && lc && lr !== lc) return null;
      const len = Math.max(lr, lc) + 1, out = [];
      for (let i = 0; i < len; i++) out.push({ r: a.r + dr * i, c: a.c + dc * i });
      return out;
    };
    const limpiarSel = () => rej.querySelectorAll('.sel').forEach(e => e.classList.remove('sel'));
    const pintarSel = cs => { limpiarSel(); (cs || []).forEach(p => celda(p.r, p.c).classList.add('sel')); };
    const desde = e => { const t = document.elementFromPoint(e.clientX, e.clientY); return t && t.classList && t.classList.contains('sopa-celda') && rej.contains(t) ? { r: +t.dataset.r, c: +t.dataset.c } : null; };
    const probar = (a, b) => {
      const cs = linea(a, b); limpiarSel(); inicio = null;
      if (!cs || cs.length < 2) return;
      const txt = cs.map(p => tab.g[p.r][p.c]).join('');
      const w = palabras.find(w => !encontradas.has(w) && (w === txt || w === [...txt].reverse().join('')));
      if (w) {
        encontradas.add(w); st.set({ encontradas: [...encontradas] });
        marcar(w, true); x.sonido.efecto('exito');
        x.explosionDesde(celda(cs[cs.length - 1].r, cs[cs.length - 1].c), { tipo: 'estrellas', n: 10 });
        comprobarFin(true);
      } else {
        x.sonido.efecto('error');
        cs.forEach(p => { const ce = celda(p.r, p.c); ce.classList.remove('mal'); void ce.offsetWidth; ce.classList.add('mal'); });
      }
    };
    rej.addEventListener('pointerdown', e => {
      const p = desde(e); if (!p) return;
      e.preventDefault();
      if (inicio && !(inicio.r === p.r && inicio.c === p.c)) { probar(inicio, p); return; }
      inicio = p; arrastrando = true; movido = false;
      pintarSel([p]); x.sonido.efecto('clic');
    });
    rej.addEventListener('pointermove', e => {
      if (!arrastrando || !inicio) return;
      const p = desde(e); if (!p) return;
      if (p.r !== inicio.r || p.c !== inicio.c) movido = true;
      pintarSel(linea(inicio, p) || [inicio]);
    });
    const soltar = e => {
      if (!arrastrando) return; arrastrando = false;
      const p = desde(e);
      if (movido && p && inicio) probar(inicio, p);   // si no se movió, espera el segundo toque
    };
    rej.addEventListener('pointerup', soltar);
    rej.addEventListener('pointercancel', () => { arrastrando = false; });
    rej.addEventListener('pointerdown', e => { try { rej.releasePointerCapture(e.pointerId); } catch (_) {} });
    el.querySelector('.sopa-nueva').addEventListener('click', () => { st.set({ tablero: null, encontradas: [] }); R['sopa-letras'](d, el, x); });
  };

  /* ───────────── BÚSQUEDA DEL TESORO ───────────── */
  R['tesoro'] = (d, el, x) => {
    const pistas = d.pistas || [];
    const st = x.estado(d.dia);
    const pintar = () => {
      const paso = Math.min(st.get().paso || 0, pistas.length);
      const mapa = `<div class="tesoro-camino">${listaHTML(pistas, (_, k) => `<span class="${k < paso ? 'hecho' : k === paso ? 'actual' : ''}">${k < paso ? '✔' : k + 1}</span>`)}<span class="${paso >= pistas.length ? 'hecho cofre' : 'cofre'}">💰</span></div>`;
      if (paso >= pistas.length) {
        el.innerHTML = `
          <div class="juego tesoro">${mapa}
            <div class="cofre-abierto" aria-hidden="true"><span class="cofre-tapa">🧰</span><span class="cofre-brillo">✨</span></div>
            <h3 class="tesoro-titulo">¡Tesoro encontrado!</h3>
            <p class="romantico">${x.esc(d.premio || '')}</p>
            <button class="btn btn-suave reiniciar">Repetir la búsqueda ↺</button>
          </div>`;
        el.querySelector('.reiniciar').addEventListener('click', () => { st.set({ paso: 0 }); pintar(); });
        return;
      }
      const p = pistas[paso];
      el.innerHTML = `
        <div class="juego tesoro">
          ${paso === 0 ? intro(x, d.intro) : ''}
          ${mapa}
          <div class="pergamino">
            <p class="etiqueta">Pista ${paso + 1} de ${pistas.length}</p>
            <p class="pista-texto">${x.esc(p.pista)}</p>
          </div>
          <form class="tesoro-form" autocomplete="off">
            <label for="tesoro-r">Palabra secreta que has encontrado:</label>
            <div class="fila-input"><input id="tesoro-r" type="text" placeholder="Escríbela aquí…" enterkeyhint="done"><button class="btn btn-rojo" type="submit">Comprobar</button></div>
          </form>
          <p class="tesoro-aviso" aria-live="polite"></p>
          <button class="btn btn-suave ayuda">Necesito una ayudita 🙈</button>
          <p class="tesoro-ayuda" hidden>💡 ${x.esc(p.ayuda || 'Busca bien…')}</p>
        </div>`;
      const input = el.querySelector('input');
      el.querySelector('form').addEventListener('submit', e => {
        e.preventDefault();
        const ok = (p.respuestas || []).some(r => x.normalizar(r) === x.normalizar(input.value));
        if (ok) {
          x.sonido.efecto('exito'); x.explosionDesde(input, { tipo: 'estrellas', n: 16 });
          st.set({ paso: paso + 1 });
          setTimeout(pintar, 450);
          if (paso + 1 >= pistas.length) setTimeout(() => { x.confeti(); x.sonido.efecto('gran'); }, 500);
        } else {
          x.sonido.efecto('error');
          input.classList.remove('temblor'); void input.offsetWidth; input.classList.add('temblor');
          el.querySelector('.tesoro-aviso').textContent = x.aleatorio(['Mmm… esa no es la palabra 🤔', 'Frío, frío ❄️', '¡Casi! (o no) 😜', 'Sigue buscando, pirata 🏴‍☠️']);
        }
      });
      el.querySelector('.ayuda').addEventListener('click', e => { el.querySelector('.tesoro-ayuda').hidden = false; e.currentTarget.hidden = true; });
    };
    pintar();
  };

  /* ───────────── PREGUNTAS QUE REVELAN UN MENSAJE ───────────── */
  R['preguntas-mensaje'] = (d, el, x) => {
    const preguntas = d.preguntas || [];
    const st = x.estado(d.dia);
    const pintar = () => {
      const resueltas = st.get().resueltas || 0;
      const fichas = listaHTML(preguntas, (p, k) => `<span class="ficha ${k < resueltas ? 'revelada' : ''}">${k < resueltas ? x.esc(p.fragmento) : '?'}</span>`);
      if (resueltas >= preguntas.length) {
        el.innerHTML = `
          <div class="juego mensaje-oculto">
            <p class="etiqueta">El mensaje secreto era…</p>
            <div class="fichas completas">${fichas}</div>
            <p class="romantico">${x.esc(d.mensajeFinal || '')}</p>
            <button class="btn btn-suave reiniciar">Jugar otra vez ↺</button>
          </div>`;
        el.querySelector('.reiniciar').addEventListener('click', () => { st.set({ resueltas: 0 }); pintar(); });
        return;
      }
      const p = preguntas[resueltas];
      el.innerHTML = `
        <div class="juego mensaje-oculto">
          ${intro(x, d.intro)}
          <div class="fichas">${fichas}</div>
          <h3 class="quiz-pregunta">${x.esc(p.pregunta)}</h3>
          <div class="opciones">${listaHTML(p.opciones, (o, k) => `<button class="opcion" data-k="${k}">${x.esc(o)}</button>`)}</div>
          <p class="quiz-comentario" aria-live="polite"></p>
        </div>`;
      el.querySelectorAll('.opcion').forEach(b => b.addEventListener('click', () => {
        if (+b.dataset.k === p.correcta) {
          b.classList.add('correcta'); x.sonido.efecto('exito');
          el.querySelectorAll('.opcion').forEach(o => { o.disabled = true; });
          const ficha = el.querySelectorAll('.ficha')[resueltas];
          ficha.textContent = x.t(p.fragmento); ficha.classList.add('revelada');
          x.explosionDesde(ficha, { tipo: 'dorado', n: 14 });
          st.set({ resueltas: resueltas + 1 });
          setTimeout(() => { pintar(); if (resueltas + 1 >= preguntas.length) { x.confeti(); x.sonido.efecto('gran'); } }, 1100);
        } else {
          b.classList.add('incorrecta'); b.disabled = true; x.sonido.efecto('error');
          el.querySelector('.quiz-comentario').textContent = 'Nop… ¡prueba otra vez! 😉';
        }
      }));
    };
    pintar();
  };

  /* ───────────── MÁQUINA DE REGALOS ───────────── */
  R['maquina-regalos'] = (d, el, x) => {
    const premios = d.premios || [];
    const total = d.tiradas || 3;
    const st = x.estado(d.dia);
    const colores = ['#b3132b', '#1e5a3c', '#d6a84a', '#fbf3e3', '#7d0e1f', '#2f7a53', '#f4dc97', '#e0475e'];
    el.innerHTML = `
      ${intro(x, d.intro)}
      <div class="maquina">
        <div class="maquina-cupula">${listaHTML(colores.concat(colores.slice(0, 4)), (c, i) => `<i style="--c:${c};left:${8 + (i % 6) * 15}%;bottom:${6 + Math.floor(i / 6) * 22 + (i % 2) * 6}%"></i>`)}</div>
        <div class="maquina-cuerpo">
          <span class="maquina-placa">SORPRESAS</span>
          <button class="maquina-manivela" aria-label="Girar la manivela">⟳</button>
          <div class="maquina-salida"><button class="bolita" hidden aria-label="Abrir la bolita"></button></div>
        </div>
      </div>
      <p class="tiradas"></p>
      <div class="maquina-premio" hidden></div>
      <div class="obtenidos-zona"><p class="etiqueta">Tus premios</p><ul class="obtenidos"></ul></div>`;
    const manivela = el.querySelector('.maquina-manivela'), bolita = el.querySelector('.bolita'), cupula = el.querySelector('.maquina-cupula'), premioEl = el.querySelector('.maquina-premio');
    let actual = null, tm;
    const pintarEstado = () => {
      const ob = st.get().obtenidos || [];
      const quedan = total - ob.length;
      el.querySelector('.tiradas').innerHTML = quedan > 0 ? `Te quedan <b>${quedan}</b> tirada${quedan === 1 ? '' : 's'}` : '¡Ya has usado todas tus tiradas! Haz captura de tus premios 📸';
      manivela.disabled = quedan <= 0 || actual !== null;
      el.querySelector('.obtenidos').innerHTML = listaHTML(ob, k => `<li>${x.esc(premios[k].emoji)} ${x.esc(premios[k].texto)}</li>`);
      el.querySelector('.obtenidos-zona').hidden = ob.length === 0;
    };
    manivela.addEventListener('click', () => {
      const ob = st.get().obtenidos || [];
      if (ob.length >= total || actual !== null) return;
      const libres = premios.map((_, k) => k).filter(k => !ob.includes(k));
      actual = x.aleatorio(libres.length ? libres : premios.map((_, k) => k));
      manivela.classList.add('girando'); cupula.classList.add('agitando'); premioEl.hidden = true;
      manivela.disabled = true;
      x.sonido.efecto('girar');
      tm = setTimeout(() => {
        manivela.classList.remove('girando'); cupula.classList.remove('agitando');
        bolita.style.setProperty('--c', colores[actual % colores.length]);
        bolita.hidden = false; bolita.classList.add('cae');
        x.sonido.efecto('pop');
      }, x.reducido ? 100 : 1400);
    });
    bolita.addEventListener('click', () => {
      if (actual === null) return;
      const p = premios[actual];
      const ob = st.get().obtenidos || [];
      ob.push(actual); st.set({ obtenidos: ob });
      bolita.hidden = true; bolita.classList.remove('cae');
      premioEl.innerHTML = `<span class="mp-emoji" aria-hidden="true">${x.esc(p.emoji)}</span><strong>${x.esc(p.texto)}</strong>`;
      premioEl.hidden = false;
      x.explosionDesde(premioEl, { tipo: 'mixto', n: 22 }); x.sonido.efecto('exito');
      actual = null; pintarEstado();
    });
    pintarEstado();
    return () => clearTimeout(tm);
  };

  /* ───────────── RULETA DE CITAS ───────────── */
  R['ruleta'] = (d, el, x) => {
    const ops = d.opciones || [];
    const st = x.estado(d.dia);
    el.innerHTML = `
      ${intro(x, d.intro)}
      <div class="ruleta-zona">
        <div class="ruleta-puntero" aria-hidden="true"></div>
        <canvas class="ruleta" width="600" height="600" aria-hidden="true"></canvas>
        <button class="ruleta-centro" aria-label="Girar la ruleta">GIRAR</button>
      </div>
      <div class="ruleta-resultado" aria-live="polite" hidden></div>
      <div class="acciones"><button class="btn btn-rojo girar">Girar la ruleta 🎡</button></div>`;
    const cv = el.querySelector('canvas'), g = cv.getContext('2d');
    const n = ops.length, seg = 360 / n;
    const colores = ['#b3132b', '#1e5a3c', '#d6a84a', '#7d0e1f', '#2f7a53', '#f1e2c4'];
    const R0 = 290, cx = 300, cy = 300;
    for (let i = 0; i < n; i++) {
      const a0 = (-90 + i * seg) * Math.PI / 180, a1 = (-90 + (i + 1) * seg) * Math.PI / 180;
      const col = colores[i % colores.length];
      g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R0, a0, a1); g.closePath();
      g.fillStyle = col; g.fill();
      g.strokeStyle = '#f4dc97'; g.lineWidth = 4; g.stroke();
      g.save(); g.translate(cx, cy); g.rotate((a0 + a1) / 2);
      g.textAlign = 'right'; g.textBaseline = 'middle';
      g.fillStyle = col === '#f1e2c4' || col === '#d6a84a' ? '#5a0a16' : '#fbf3e3';
      g.font = '44px sans-serif'; g.fillText(ops[i].emoji || '✨', R0 - 22, 0);
      g.font = '800 25px Nunito, sans-serif'; g.fillText(x.t(ops[i].texto).slice(0, 16), R0 - 82, 2);
      g.restore();
    }
    g.beginPath(); g.arc(cx, cy, R0, 0, Math.PI * 2); g.strokeStyle = '#d6a84a'; g.lineWidth = 14; g.stroke();
    for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n; g.beginPath(); g.arc(cx + Math.cos(a) * R0, cy + Math.sin(a) * R0, 6, 0, Math.PI * 2); g.fillStyle = '#fff8e0'; g.fill(); }

    let giro = 0, girando = false, tm;
    const res = el.querySelector('.ruleta-resultado'), btn = el.querySelector('.girar');
    const mostrar = k => {
      const o = ops[k];
      res.innerHTML = `<span class="rr-emoji" aria-hidden="true">${x.esc(o.emoji)}</span><div><p class="etiqueta">¡Nos toca!</p><h3>${x.esc(o.texto)}</h3><p>${x.esc(o.detalle || '')}</p></div>`;
      res.hidden = false;
    };
    const guardado = st.get().resultado;
    if (guardado != null && ops[guardado]) {
      mostrar(guardado);
      giro = 360 - (guardado * seg + seg / 2);
      cv.style.transform = `rotate(${giro}deg)`;
      if (!d.permitirRepetir) btn.hidden = true; else btn.textContent = 'Girar otra vez 🎡';
    }
    const girar = () => {
      if (girando) return;
      if (st.get().resultado != null && !d.permitirRepetir) return;
      girando = true; btn.disabled = true; res.hidden = true;
      const k = Math.floor(Math.random() * n);
      const jitter = (Math.random() - 0.5) * seg * 0.6;
      giro = giro - (giro % 360) + 360 * 6 + (360 - (k * seg + seg / 2)) + jitter;
      cv.style.transition = x.reducido ? 'none' : 'transform 4.6s cubic-bezier(.15,.7,.12,1)';
      cv.style.transform = `rotate(${giro}deg)`;
      x.sonido.efecto('girar');
      tm = setTimeout(() => {
        girando = false; btn.disabled = false;
        st.set({ resultado: k }); mostrar(k);
        x.sonido.efecto('gran'); x.confeti();
        if (!d.permitirRepetir) btn.hidden = true; else btn.textContent = 'Girar otra vez 🎡';
      }, x.reducido ? 100 : 4700);
    };
    btn.addEventListener('click', girar);
    el.querySelector('.ruleta-centro').addEventListener('click', girar);
    return () => clearTimeout(tm);
  };

  /* ───────────── BOTÓN DE CARIÑO ───────────── */
  R['carino'] = (d, el, x) => {
    const mensajes = d.mensajes || [];
    const st = x.estado(d.dia);
    let bolsa = [], ultimo = -1;
    el.innerHTML = `
      ${intro(x, d.intro)}
      <div class="carino">
        <button class="boton-carino"><span>${x.esc(d.boton || 'Necesito un poquito de cariño 🥺')}</span></button>
        <div class="carino-mensaje" aria-live="polite"><p>Pulsa el botón cuando quieras. Siempre funciona. ❤</p></div>
        <p class="carino-contador">Mimos recibidos: <b>${st.get().veces || 0}</b></p>
      </div>`;
    const caja = el.querySelector('.carino-mensaje');
    el.querySelector('.boton-carino').addEventListener('click', e => {
      if (!bolsa.length) bolsa = x.barajar(mensajes.map((_, i) => i));
      let i = bolsa.shift();
      if (i === ultimo && bolsa.length) { bolsa.push(i); i = bolsa.shift(); }
      ultimo = i;
      caja.innerHTML = `<p>${x.esc(mensajes[i])}</p>`;
      caja.classList.remove('nuevo'); void caja.offsetWidth; caja.classList.add('nuevo');
      const veces = (st.get().veces || 0) + 1; st.set({ veces });
      el.querySelector('.carino-contador b').textContent = veces;
      x.explosionDesde(e.currentTarget, { tipo: 'corazones', n: 20, fuerza: 1.3 });
      x.sonido.efecto('pop');
    });
  };

  /* ───────────── GALERÍA DE RECUERDOS ───────────── */
  R['galeria'] = (d, el, x) => {
    const fotos = d.fotos || [];
    let i = 0;
    el.innerHTML = `
      ${intro(x, d.intro)}
      <div class="galeria">
        <div class="galeria-pista">${listaHTML(fotos, (f, k) => `
          <figure class="galeria-slide" aria-hidden="${k !== 0}">
            <div class="polaroid">${x.foto(f.foto, f.frase)}<figcaption><span>${x.esc(f.frase || '')}</span><small>${x.esc(f.fecha || '')}</small></figcaption></div>
          </figure>`)}</div>
        <button class="galeria-flecha izq" aria-label="Recuerdo anterior">‹</button>
        <button class="galeria-flecha der" aria-label="Recuerdo siguiente">›</button>
      </div>
      <div class="galeria-puntos">${listaHTML(fotos, (_, k) => `<button aria-label="Ir al recuerdo ${k + 1}" data-k="${k}"></button>`)}</div>`;
    const pista = el.querySelector('.galeria-pista');
    const ir = k => {
      i = (k + fotos.length) % fotos.length;
      pista.style.transform = `translateX(${-i * 100}%)`;
      el.querySelectorAll('.galeria-slide').forEach((s, z) => s.setAttribute('aria-hidden', z !== i));
      el.querySelectorAll('.galeria-puntos button').forEach((b, z) => b.classList.toggle('activo', z === i));
      x.sonido.efecto('clic');
    };
    el.querySelector('.izq').addEventListener('click', () => ir(i - 1));
    el.querySelector('.der').addEventListener('click', () => ir(i + 1));
    el.querySelectorAll('.galeria-puntos button').forEach(b => b.addEventListener('click', () => ir(+b.dataset.k)));
    let x0 = null;
    pista.addEventListener('pointerdown', e => { x0 = e.clientX; });
    pista.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 40) ir(i + (dx < 0 ? 1 : -1)); x0 = null; });
    const tecla = e => { if (e.key === 'ArrowLeft') ir(i - 1); if (e.key === 'ArrowRight') ir(i + 1); };
    document.addEventListener('keydown', tecla);
    el.querySelectorAll('.galeria-puntos button')[0]?.classList.add('activo');
    return () => document.removeEventListener('keydown', tecla);
  };

  /* ───────────── CONTADOR DE DÍAS JUNTOS ───────────── */
  R['contador'] = (d, el, x) => {
    const [y, m, dd] = (x.config.fechaInicioRelacion || '2023-01-01').split('-').map(Number);
    const inicio = new Date(y, m - 1, dd);
    const fechaBonita = inicio.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
    el.innerHTML = `
      ${intro(x, d.intro)}
      <div class="contador-rel">
        <p class="contador-desde">Juntos desde el <b>${x.escapar(fechaBonita)}</b></p>
        <div class="reloj">
          ${['años', 'meses', 'días', 'horas', 'minutos', 'segundos'].map(u => `<div><b data-u="${u}">0</b><span>${u}</span></div>`).join('')}
        </div>
        <p class="total-dias">Eso son <b class="td">0</b> días contigo 💞</p>
        <div class="curiosos">${listaHTML(d.datosCuriosos, c => `<div class="curioso"><span aria-hidden="true">${x.esc(c.emoji)}</span><b data-pd="${+c.porDia || 0}">0</b><small>${x.esc(c.texto)}</small></div>`)}</div>
        <p class="romantico">${x.esc(d.mensaje || '')}</p>
      </div>`;
    const dim = (a, mes) => new Date(a, mes + 1, 0).getDate();
    const fmt = n => n.toLocaleString('es-ES');
    let timer;
    const tic = () => {
      if (!el.querySelector('.reloj')) { clearInterval(timer); return; }
      const ahora = new Date();
      let an = ahora.getFullYear() - inicio.getFullYear(), me = ahora.getMonth() - inicio.getMonth(), di = ahora.getDate() - inicio.getDate();
      if (di < 0) { me--; const pm = ahora.getMonth() - 1; di += dim(pm < 0 ? ahora.getFullYear() - 1 : ahora.getFullYear(), (pm + 12) % 12); }
      if (me < 0) { an--; me += 12; }
      const vals = { años: an, meses: me, días: di, horas: ahora.getHours(), minutos: ahora.getMinutes(), segundos: ahora.getSeconds() };
      if (ahora < inicio) Object.keys(vals).forEach(k => { vals[k] = 0; });
      Object.entries(vals).forEach(([u, v]) => { el.querySelector(`[data-u="${u}"]`).textContent = v; });
      const total = Math.max(0, Math.floor((ahora - inicio) / 86400000));
      el.querySelector('.td').textContent = fmt(total);
      el.querySelectorAll('[data-pd]').forEach(b => { b.textContent = fmt(Math.round(total * +b.dataset.pd)); });
    };
    tic();
    timer = setInterval(tic, 1000);
    return () => clearInterval(timer);
  };

  /* ───────────── LISTA DE CANCIONES ───────────── */
  R['playlist'] = (d, el, x) => {
    const canciones = d.canciones || [];
    el.innerHTML = `
      ${intro(x, d.intro)}
      <div class="tocadiscos">
        <div class="vinilo"><div class="vinilo-etiqueta">❤</div></div>
        <div class="brazo" aria-hidden="true"></div>
      </div>
      <div class="ahora-suena" aria-live="polite">
        <small>Elige una canción</small>
        <strong>♪ ♫ ♪</strong>
      </div>
      <ol class="canciones">${listaHTML(canciones, (c, k) => `
        <li><button class="cancion" data-k="${k}">
          <span class="cancion-num">${k + 1}</span>
          <span class="cancion-info"><b>${x.esc(c.titulo)}</b><small>${x.esc(c.artista || '')}</small></span>
          <span class="cancion-play" aria-hidden="true">▶</span>
        </button></li>`)}</ol>`;
    const tocadiscos = el.querySelector('.tocadiscos'), info = el.querySelector('.ahora-suena');
    el.querySelectorAll('.cancion').forEach(b => b.addEventListener('click', () => {
      const c = canciones[+b.dataset.k];
      el.querySelectorAll('.cancion').forEach(z => z.classList.toggle('activa', z === b));
      tocadiscos.classList.add('sonando');
      const url = c.enlace || ('https://www.youtube.com/results?search_query=' + encodeURIComponent(x.t(c.titulo) + ' ' + x.t(c.artista || '')));
      info.innerHTML = `<small>Ahora suena</small><strong>${x.esc(c.titulo)}</strong><span>${x.esc(c.artista || '')}</span>${c.nota ? `<p class="nota">“${x.esc(c.nota)}”</p>` : ''}<a class="btn btn-verde" href="${x.escapar(url)}" target="_blank" rel="noopener">Escuchar ▶</a>`;
      x.sonido.efecto('clic');
    }));
  };

  /* ───────────── MAPA DE LUGARES ───────────── */
  R['mapa'] = (d, el, x) => {
    const lugares = d.lugares || [];
    el.innerHTML = `
      ${intro(x, d.intro)}
      <div class="mapa">
        <svg class="mapa-dibujo" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
          <rect width="400" height="300" fill="#f3e6c8"/>
          <path d="M0 210 C 60 190 90 240 150 225 S 250 170 300 200 S 380 250 400 230 V300 H0Z" fill="#cfe0c3"/>
          <path d="M0 60 C 50 80 80 40 140 55 S 230 90 260 60 S 350 20 400 40 V0 H0Z" fill="#cfe0c3"/>
          <path d="M-10 140 C 80 120 120 170 210 150 S 330 110 410 135" stroke="#a9cbe0" stroke-width="16" fill="none" stroke-linecap="round"/>
          <path d="M40 0 C 60 80 30 160 70 300 M0 100 L400 95 M250 0 C 240 100 280 200 260 300" stroke="#e8d3a8" stroke-width="7" fill="none"/>
          <g fill="#3f7a55">${Array.from({ length: 14 }, (_, i) => { const px = (i * 61 + 20) % 390, py = (i * 97 + 30) % 280; return `<polygon points="${px},${py - 9} ${px + 6},${py + 4} ${px - 6},${py + 4}"/>`; }).join('')}</g>
          <g transform="translate(360 262)"><circle r="18" fill="#fbf3e3" stroke="#a87b25" stroke-width="2"/><path d="M0 -14 L5 0 L0 14 L-5 0Z" fill="#b3132b"/><text y="-20" font-size="10" text-anchor="middle" fill="#a87b25">N</text></g>
        </svg>
        <svg class="mapa-ruta" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points="${lugares.map(l => l.x + ',' + l.y).join(' ')}" fill="none" stroke="#b3132b" stroke-width="2.2" stroke-dasharray="1 3" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
        </svg>
        ${listaHTML(lugares, (l, k) => `<button class="chincheta" style="left:${+l.x}%;top:${+l.y}%;--del:${k * 0.12}s" data-k="${k}" aria-label="${x.esc(l.nombre)}"><span>${x.esc(l.emoji || '📍')}</span></button>`)}
      </div>
      <div class="lugar-info" aria-live="polite"><p class="pista-toque">Toca una chincheta para ver la historia 📍</p></div>`;
    const info = el.querySelector('.lugar-info');
    el.querySelectorAll('.chincheta').forEach(b => b.addEventListener('click', () => {
      const l = lugares[+b.dataset.k];
      el.querySelectorAll('.chincheta').forEach(z => z.classList.toggle('activa', z === b));
      const url = l.enlace || (l.direccion ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(l.direccion) : '');
      info.innerHTML = `
        <div class="lugar-tarjeta">
          ${l.foto ? x.foto(l.foto, l.nombre, 'lugar-foto') : ''}
          <div><p class="etiqueta">${x.esc(l.fecha || '')}</p><h3>${x.esc(l.emoji || '')} ${x.esc(l.nombre)}</h3><p>${x.esc(l.historia || '')}</p>
          ${url ? `<a class="btn btn-verde" href="${x.escapar(url)}" target="_blank" rel="noopener">Ver en el mapa 🗺️</a>` : ''}</div>
        </div>`;
      info.querySelectorAll('img[data-hueco]').forEach(img => img.addEventListener('error', () => { const dv = document.createElement('div'); dv.innerHTML = img.dataset.hueco; img.replaceWith(dv.firstElementChild); }, { once: true }));
      x.sonido.efecto('pop');
    }));
  };

  /* ───────────── ADIVINA EL REGALO ───────────── */
  R['adivina-regalo'] = (d, el, x) => {
    const pistas = d.pistas || [];
    const st = x.estado(d.dia);
    el.innerHTML = `
      ${intro(x, d.intro)}
      <div class="caja-misterio" aria-hidden="true"><span class="cm-caja">🎁</span><span class="cm-q q1">?</span><span class="cm-q q2">?</span><span class="cm-q q3">?</span></div>
      <ol class="pistas-regalo"></ol>
      <div class="acciones"><button class="btn btn-suave mas-pista"></button></div>
      <h3 class="adivina-pregunta">¿Qué crees que es?</h3>
      <div class="opciones">${listaHTML(d.opciones, (o, k) => `<button class="opcion" data-k="${k}">${x.esc(o)}</button>`)}</div>
      <p class="adivina-resultado romantico" aria-live="polite"></p>`;
    const lista = el.querySelector('.pistas-regalo'), mas = el.querySelector('.mas-pista'), resultado = el.querySelector('.adivina-resultado');
    const pintarPistas = () => {
      const n = Math.min(st.get().pistas || 0, pistas.length);
      lista.innerHTML = listaHTML(pistas.slice(0, n), (p, k) => `<li><span>Pista ${k + 1}</span>${x.esc(p)}</li>`);
      mas.hidden = n >= pistas.length;
      mas.textContent = n === 0 ? 'Ver la primera pista 🔍' : `Desbloquear otra pista (${n}/${pistas.length})`;
    };
    mas.addEventListener('click', () => { st.set({ pistas: (st.get().pistas || 0) + 1 }); pintarPistas(); x.sonido.efecto('pop'); lista.lastElementChild?.classList.add('nueva'); });
    el.querySelectorAll('.opcion').forEach(b => b.addEventListener('click', () => {
      const caja = el.querySelector('.caja-misterio');
      caja.classList.remove('sacude'); void caja.offsetWidth; caja.classList.add('sacude');
      if (+b.dataset.k === d.correcta) {
        b.classList.add('correcta'); resultado.textContent = x.t(d.mensajeAcierto || '¡Correcto!');
        st.set({ acertado: true }); x.sonido.efecto('gran'); x.confeti();
      } else {
        b.classList.add('incorrecta'); resultado.textContent = x.t(x.aleatorio(d.mensajesFallo || ['¡Frío!'])); x.sonido.efecto('error');
        setTimeout(() => b.classList.remove('incorrecta'), 900);
      }
    }));
    pintarPistas();
    if (st.get().acertado) resultado.textContent = x.t(d.mensajeAcierto || '');
  };

  return R;
})();
