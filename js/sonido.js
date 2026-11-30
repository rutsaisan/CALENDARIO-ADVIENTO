/* =====================================================================
   Sonido: efectos y música generados con Web Audio.
   Nada suena hasta que el usuario interactúa con la página.
   ===================================================================== */
window.Sonido = (() => {
  let ctx = null, maestro = null, busMusica = null;
  let efectosActivos = true, musicaActiva = false, temporizador = null, audioArchivo = null;
  const cfg = (window.CALENDARIO && window.CALENDARIO.musica) || {};

  function iniciar() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      maestro = ctx.createGain();
      maestro.gain.value = 0.6;
      maestro.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }

  const NOTAS = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880, B5: 987.77, C6: 1046.5, E6: 1318.5, G6: 1568,
    C3: 130.81, F3: 174.61, G3: 196, A3: 220 };

  function tono(freq, t, dur, { tipo = 'sine', vol = 0.2, destino = maestro, ataque = 0.008 } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tipo; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + ataque);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(destino);
    o.start(t); o.stop(t + dur + 0.05);
  }

  // Timbre de campanita / cajita de música
  function campana(freq, t, vol = 0.18, destino = maestro, dur = 1.2) {
    tono(freq, t, dur, { vol, destino });
    tono(freq * 2, t, dur * 0.6, { vol: vol * 0.35, destino });
    tono(freq * 3.01, t, dur * 0.3, { vol: vol * 0.12, destino, tipo: 'triangle' });
  }

  const EFECTOS = {
    abrir(t) { ['C5', 'E5', 'G5', 'C6', 'E6'].forEach((n, i) => campana(NOTAS[n], t + i * 0.07, 0.14)); },
    clic(t) { tono(1400, t, 0.06, { vol: 0.06, tipo: 'triangle' }); },
    tecla(t) { tono(2000 + Math.random() * 600, t, 0.025, { vol: 0.025, tipo: 'square' }); },
    bloqueado(t) { tono(220, t, 0.18, { vol: 0.12, tipo: 'triangle' }); tono(185, t + 0.12, 0.25, { vol: 0.12, tipo: 'triangle' }); },
    exito(t) { ['G4', 'C5', 'E5', 'G5'].forEach((n, i) => campana(NOTAS[n], t + i * 0.11, 0.16)); campana(NOTAS.C6, t + 0.5, 0.2, maestro, 1.8); },
    error(t) { tono(330, t, 0.12, { vol: 0.08, tipo: 'sawtooth' }); tono(262, t + 0.1, 0.2, { vol: 0.08, tipo: 'sawtooth' }); },
    pop(t) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(500, t); o.frequency.exponentialRampToValueAtTime(1300, t + 0.08); g.gain.setValueAtTime(0.15, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12); o.connect(g); g.connect(maestro); o.start(t); o.stop(t + 0.15); },
    magia(t) { for (let i = 0; i < 14; i++) campana(NOTAS.C5 * Math.pow(2, i / 7), t + i * 0.045, 0.07, maestro, 0.7); },
    girar(t) { for (let i = 0; i < 24; i++) tono(900, t + Math.pow(i / 24, 1.8) * 4.2, 0.03, { vol: 0.05, tipo: 'triangle' }); },
    gran(t) {
      ['C4', 'E4', 'G4', 'C5', 'E5', 'G5', 'C6'].forEach((n, i) => campana(NOTAS[n], t + i * 0.09, 0.15, maestro, 2));
      [NOTAS.C3, NOTAS.G3].forEach(f => tono(f, t + 0.6, 2.5, { vol: 0.12, tipo: 'triangle' }));
    }
  };

  function efecto(nombre) {
    if (!efectosActivos || !iniciar() || !EFECTOS[nombre]) return;
    try { EFECTOS[nombre](ctx.currentTime + 0.01); } catch (e) { /* sin sonido */ }
  }

  /* ---------- Música: cajita de música con «Jingle Bells» (dominio público) ---------- */
  const MELODIA = [
    ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', .5], ['E5', 4],
    ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', .5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', .5], ['E5', .5], ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
    ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', .5], ['E5', 4],
    ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', .5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', .5], ['E5', .5], ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4],
    [null, 4]
  ];
  const BAJO = ['C3', 'C3', 'C3', 'C3', 'F3', 'C3', 'G3', 'G3', 'C3', 'C3', 'C3', 'C3', 'F3', 'C3', 'G3', 'C3', null];
  const PULSO = 0.3;

  function tocarFrase() {
    if (!musicaActiva) return;
    const inicio = ctx.currentTime + 0.08;
    let t = inicio;
    MELODIA.forEach(([n, b]) => { if (n) campana(NOTAS[n], t, 0.11, busMusica, 1.1); t += b * PULSO; });
    BAJO.forEach((n, i) => { if (n) tono(NOTAS[n], inicio + i * 4 * PULSO, 4 * PULSO, { vol: 0.05, tipo: 'triangle', destino: busMusica, ataque: 0.05 }); });
    temporizador = setTimeout(tocarFrase, (t - inicio) * 1000 - 60);
  }

  function empezarMusica() {
    musicaActiva = true;
    if (cfg.archivo) {
      if (!audioArchivo) { audioArchivo = new Audio(cfg.archivo); audioArchivo.loop = true; }
      audioArchivo.volume = cfg.volumen ?? 0.45;
      audioArchivo.play().catch(() => {});
      return;
    }
    if (!iniciar()) return;
    busMusica = ctx.createGain();
    busMusica.gain.value = (cfg.volumen ?? 0.45);
    busMusica.connect(maestro);
    clearTimeout(temporizador);
    tocarFrase();
  }

  function pararMusica() {
    musicaActiva = false;
    clearTimeout(temporizador);
    if (audioArchivo) audioArchivo.pause();
    if (busMusica && ctx) {
      const g = busMusica;
      g.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
      setTimeout(() => g.disconnect(), 800);
      busMusica = null;
    }
  }

  // Pausa la música si la pestaña se oculta
  document.addEventListener('visibilitychange', () => {
    if (!musicaActiva) return;
    if (document.hidden) { clearTimeout(temporizador); if (audioArchivo) audioArchivo.pause(); if (busMusica) busMusica.gain.value = 0; }
    else { pararMusica(); empezarMusica(); }
  });

  return {
    desbloquear: iniciar,
    efecto,
    get musica() { return musicaActiva; },
    get efectos() { return efectosActivos; },
    setMusica(v) { v ? empezarMusica() : pararMusica(); },
    setEfectos(v) { efectosActivos = !!v; }
  };
})();
