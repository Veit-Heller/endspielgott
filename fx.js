/**
 * Endspielgott — Effekte: Töne (im Browser erzeugt, keine Audiodateien), Haptik,
 * Zuganimation, Schlag-Effekt, Schach-Markierung und Konfetti.
 *
 * Die Hauptseite meldet Züge mit Fx.move(zug) und ruft nach jedem Brettaufbau Fx.afterRender().
 */
(function (global) {
  var STORE_KEY = 'endspielgott.fx.v1';
  var SLIDE_MS = 170;
  var MASTER_VOLUME = 0.5;
  /** Tonleiter für Serien richtiger Züge (Halbtöne über dem Grundton). */
  var COMBO_SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
  var COMBO_BASE_HZ = 523.25;

  var settings = { sound: true, haptics: true };
  try {
    var saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    if (saved.sound === false) settings.sound = false;
    if (saved.haptics === false) settings.haptics = false;
  } catch (e) {}
  function persist() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(settings)); } catch (e) {}
  }

  // ── Töne ──────────────────────────────────────────────
  var ctx = null, master = null, noiseBuf = null;
  function audio() {
    if (!settings.sound) return null;
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      try {
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = MASTER_VOLUME;
        master.connect(ctx.destination);
        noiseBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.25), ctx.sampleRate);
        var d = noiseBuf.getChannelData(0);
        for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      } catch (e) { ctx = null; return null; }
    }
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    return ctx;
  }
  /** Browser geben Ton erst nach einer Berührung frei. */
  function unlock() { audio(); }
  ['pointerdown', 'touchstart', 'keydown'].forEach(function (ev) {
    document.addEventListener(ev, unlock, { passive: true });
  });

  function tone(freq, start, dur, vol, type, glideTo) {
    var a = audio();
    if (!a) return;
    var t = a.currentTime + start;
    var o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(start, dur, vol, filterType, freq, q) {
    var a = audio();
    if (!a) return;
    var t = a.currentTime + start;
    var src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    src.buffer = noiseBuf;
    f.type = filterType; f.frequency.value = freq; f.Q.value = q || 1;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t); src.stop(t + dur + 0.02);
  }
  /** Holzfigur setzt auf dem Brett auf. */
  function knock(start, vol, pitch) {
    noise(start, 0.045, vol * 0.9, 'bandpass', 1500 * pitch, 1.2);
    tone(210 * pitch, start, 0.09, vol, 'sine', 95 * pitch);
  }
  var SOUNDS = {
    move: function () { knock(0, 0.55, 1); },
    capture: function () {
      noise(0, 0.06, 0.6, 'highpass', 2600, 0.7);
      knock(0.015, 0.8, 0.78);
      knock(0.07, 0.35, 1.25);
    },
    castle: function () { knock(0, 0.5, 1); knock(0.11, 0.55, 0.88); },
    check: function () {
      knock(0, 0.55, 1);
      tone(987.8, 0.03, 0.16, 0.22, 'triangle');
      tone(1318.5, 0.13, 0.26, 0.22, 'triangle');
    },
    promote: function () {
      knock(0, 0.5, 1);
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { tone(f, 0.04 + i * 0.07, 0.22, 0.2, 'triangle'); });
    },
    select: function () { noise(0, 0.02, 0.12, 'bandpass', 2400, 2); },
    wrong: function () {
      tone(196, 0, 0.16, 0.2, 'sawtooth', 150);
      tone(147, 0.11, 0.22, 0.2, 'sawtooth', 110);
    },
    win: function () {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (f, i) { tone(f, i * 0.11, 0.3, 0.22, 'triangle'); });
      tone(1046.5, 0.6, 0.7, 0.2, 'triangle'); tone(1318.5, 0.6, 0.7, 0.16, 'triangle'); tone(1568, 0.6, 0.7, 0.14, 'triangle');
    },
    done: function () {
      [659.25, 783.99, 1046.5].forEach(function (f, i) { tone(f, i * 0.1, 0.28, 0.2, 'triangle'); });
    },
    lose: function () {
      [392, 349.2, 311.1, 261.6].forEach(function (f, i) { tone(f, i * 0.17, 0.34, 0.18, 'triangle'); });
    },
    draw: function () { tone(440, 0, 0.25, 0.16, 'triangle'); tone(440, 0.22, 0.35, 0.14, 'triangle'); }
  };
  function play(name) {
    if (!settings.sound || !SOUNDS[name]) return;
    try { SOUNDS[name](); } catch (e) {}
  }

  // ── Haptik ────────────────────────────────────────────
  /** style: light | medium | heavy | success | error (native iOS-App), sonst Vibration. */
  function haptic(style) {
    if (!settings.haptics) return;
    try {
      var h = global.webkit && global.webkit.messageHandlers && global.webkit.messageHandlers.haptic;
      if (h) { h.postMessage(style); return; }
      if (navigator.vibrate) {
        navigator.vibrate(style === 'heavy' || style === 'error' ? 30 : style === 'success' ? [15, 40, 15] : 10);
      }
    } catch (e) {}
  }

  // ── Züge ──────────────────────────────────────────────
  var pending = null;
  /** Zug (Ergebnis von chess.js) melden: Ton, Haptik und Animation beim nächsten Brettaufbau. */
  function move(res) {
    if (!res) return;
    var flags = res.flags || '', san = res.san || '';
    var isCapture = flags.indexOf('c') >= 0 || flags.indexOf('e') >= 0;
    var isCastle = flags.indexOf('k') >= 0 || flags.indexOf('q') >= 0;
    var isCheck = san.indexOf('+') >= 0 || san.indexOf('#') >= 0;
    pending = {
      from: res.from, to: res.to,
      captured: isCapture ? res.captured : null,
      capturedColor: res.color === 'w' ? 'b' : 'w',
      rook: null
    };
    if (isCastle) {
      var rank = res.to[1], kingside = flags.indexOf('k') >= 0;
      pending.rook = { from: (kingside ? 'h' : 'a') + rank, to: (kingside ? 'f' : 'd') + rank };
    }
    if (isCheck) { play('check'); haptic('heavy'); }
    else if (flags.indexOf('p') >= 0) { play('promote'); haptic('medium'); }
    else if (isCapture) { play('capture'); haptic('medium'); }
    else if (isCastle) { play('castle'); haptic('light'); }
    else { play('move'); haptic('light'); }
  }

  function squareEl(sq) { return document.querySelector('#board [data-sq="' + sq + '"]'); }
  function slide(fromSq, toSq) {
    var from = squareEl(fromSq), to = squareEl(toSq);
    var piece = to && to.querySelector('svg');
    if (!from || !piece) return;
    var a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    to.classList.add('fx-moving');
    piece.style.transition = 'none';
    piece.style.transform = 'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px)';
    void piece.getBoundingClientRect();
    piece.style.transition = 'transform ' + SLIDE_MS + 'ms cubic-bezier(.2,.8,.3,1)';
    piece.style.transform = '';
    setTimeout(function () { to.classList.remove('fx-moving'); }, SLIDE_MS + 30);
  }
  function captureBurst(p) {
    var to = squareEl(p.to);
    if (!to) return;
    var key = p.capturedColor + String(p.captured).toUpperCase();
    if (global.PSVG && global.PSVG[key]) {
      var ghost = document.createElement('div');
      ghost.className = 'fx-ghost';
      ghost.innerHTML = global.PSVG[key]();
      to.appendChild(ghost);
      setTimeout(function () { if (ghost.parentNode) ghost.parentNode.removeChild(ghost); }, 420);
    }
    var ring = document.createElement('div');
    ring.className = 'fx-burst';
    to.appendChild(ring);
    setTimeout(function () { if (ring.parentNode) ring.parentNode.removeChild(ring); }, 520);
  }
  function markCheck(chess) {
    if (!chess || !chess.in_check || !chess.in_check()) return;
    var turn = chess.turn();
    for (var f = 0; f < 8; f++) {
      for (var r = 1; r <= 8; r++) {
        var sq = 'abcdefgh'[f] + r, p = chess.get(sq);
        if (p && p.type === 'k' && p.color === turn) {
          var el = squareEl(sq);
          if (el) el.classList.add('fx-check');
          return;
        }
      }
    }
  }
  /** Nach jedem Brettaufbau: ausstehende Animation abspielen, König im Schach markieren. */
  function afterRender(chess) {
    markCheck(chess);
    var p = pending;
    pending = null;
    if (!p) return;
    slide(p.from, p.to);
    if (p.rook) slide(p.rook.from, p.rook.to);
    if (p.captured) captureBurst(p);
  }

  // ── Trainer-Rückmeldung ───────────────────────────────
  /** Richtiger Zug in der Abfrage; mit jeder Serie steigt der Ton. */
  function correct(combo) {
    var step = COMBO_SCALE[Math.min(Math.max(combo, 1), COMBO_SCALE.length) - 1];
    var f = COMBO_BASE_HZ * Math.pow(2, step / 12);
    if (settings.sound) { try { tone(f, 0.05, 0.22, 0.18, 'triangle'); tone(f * 2, 0.05, 0.16, 0.06, 'sine'); } catch (e) {} }
  }
  function wrong() { play('wrong'); haptic('error'); }

  var lastEndKey = null;
  /** Partie-/Linienende; key verhindert doppelte Auslösung für dieselbe Stellung. */
  function end(kind, key) {
    if (key && key === lastEndKey) return;
    lastEndKey = key || null;
    if (kind === 'win') { play('win'); haptic('success'); confetti(); }
    else if (kind === 'done') { play('done'); haptic('success'); }
    else if (kind === 'lose') { play('lose'); haptic('error'); }
    else if (kind === 'draw') { play('draw'); haptic('medium'); }
  }

  // ── Konfetti ──────────────────────────────────────────
  var CONFETTI_COLORS = ['#F0C040', '#FF3B5C', '#4096FF', '#40C878', '#FFF8E7', '#B58863'];
  function confetti() {
    if (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var old = document.getElementById('fx-confetti');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var cv = document.createElement('canvas');
    cv.id = 'fx-confetti';
    var dpr = global.devicePixelRatio || 1, W = global.innerWidth, H = global.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    document.body.appendChild(cv);
    var g = cv.getContext('2d');
    g.scale(dpr, dpr);
    var parts = [];
    for (var i = 0; i < 140; i++) {
      var side = i % 2 ? 1 : -1;
      parts.push({
        x: W / 2 + side * W * 0.18 * Math.random(), y: H * 0.42,
        vx: side * (1 + Math.random() * 6), vy: -(7 + Math.random() * 9),
        w: 5 + Math.random() * 6, h: 3 + Math.random() * 4,
        rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length]
      });
    }
    var startT = null, DURATION = 2400;
    function frame(ts) {
      if (startT === null) startT = ts;
      var t = ts - startT;
      g.clearRect(0, 0, W, H);
      g.globalAlpha = t > DURATION - 500 ? Math.max(0, (DURATION - t) / 500) : 1;
      parts.forEach(function (p) {
        p.vy += 0.32; p.vx *= 0.99;
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        g.save();
        g.translate(p.x, p.y); g.rotate(p.rot);
        g.fillStyle = p.color;
        g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        g.restore();
      });
      if (t < DURATION) requestAnimationFrame(frame);
      else if (cv.parentNode) cv.parentNode.removeChild(cv);
    }
    requestAnimationFrame(frame);
  }

  global.Fx = {
    move: move, afterRender: afterRender, play: play, haptic: haptic,
    correct: correct, wrong: wrong, end: end, confetti: confetti,
    isSoundOn: function () { return settings.sound; },
    isHapticsOn: function () { return settings.haptics; },
    setSound: function (on) { settings.sound = !!on; persist(); if (on) play('move'); },
    setHaptics: function (on) { settings.haptics = !!on; persist(); if (on) haptic('medium'); }
  };
})(window);
