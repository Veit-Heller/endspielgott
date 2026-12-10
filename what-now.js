/**
 * Endspielgott — „Was jetzt?“: Der Spieler ist am Zug und fragt Tobold nach einem Plan.
 *
 * Sammelt Fakten zur Stellung (Engine-Varianten, Drohung des Gegners per Nullzug, Schlagzüge,
 * Schachgebote, Entwicklung) und lässt sie vom Sprachmodell entlang fester Fragen erklären.
 * Nutzt Brett, Engine und Hilfsfunktionen der Hauptseite (globale Variablen dort).
 */
(function (global) {
  var BEST_DEPTH = 16, BEST_MS = 1500;
  var THREAT_DEPTH = 14, THREAT_MS = 900;
  var PV_PLIES = 5;
  var MAX_LISTED = 8;
  var PIECE_DE = { N: 'S', B: 'L', R: 'T', Q: 'D' };
  var PIECE_NAME = { p: 'Bauer', n: 'Springer', b: 'Läufer', r: 'Turm', q: 'Dame', k: 'König' };
  var PIECE_VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  /** Leichtfiguren auf diesen Feldern gelten als noch nicht entwickelt. */
  var HOME_MINORS = { w: { b1: 'n', g1: 'n', c1: 'b', f1: 'b' }, b: { b8: 'n', g8: 'n', c8: 'b', f8: 'b' } };

  var requestId = 0;

  function el(id) { return document.getElementById(id); }
  function deSan(san) { return String(san).replace(/[NBRQ]/g, function (c) { return PIECE_DE[c]; }); }
  function sideName(c) { return c === 'w' ? 'Weiß' : 'Schwarz'; }

  /** Dieselbe Stellung, aber der Gegner ist am Zug — zeigt, was er vorhat. */
  function nullMoveFen(fen) {
    var p = fen.split(' ');
    p[1] = p[1] === 'w' ? 'b' : 'w';
    p[3] = '-';
    return p.join(' ');
  }
  function loadChess(fen) {
    try {
      var c = new Chess();
      return c.load(fen) ? c : null;
    } catch (e) { return null; }
  }

  /** Schlagzüge der Seite am Zug, mit Angabe, ob die geschlagene Figur gedeckt ist. */
  function captureList(chess) {
    var out = [];
    chess.moves({ verbose: true }).forEach(function (m) {
      if (!m.captured) return;
      chess.move(m);
      var defended = chess.moves({ verbose: true }).some(function (r) { return r.to === m.to && r.captured; });
      chess.undo();
      var gain = PIECE_VALUE[m.captured] - (defended ? PIECE_VALUE[m.piece] : 0);
      out.push({
        gain: gain,
        text: deSan(m.san) + ' (' + PIECE_NAME[m.piece] + ' schlägt ' + PIECE_NAME[m.captured] + ' auf ' + m.to +
          ', ' + (defended ? 'gedeckt' : 'ungedeckt') + ')'
      });
    });
    out.sort(function (a, b) { return b.gain - a.gain; });
    return out.slice(0, MAX_LISTED).map(function (x) { return x.text; });
  }
  function checkList(chess) {
    return chess.moves().filter(function (s) { return s.indexOf('+') >= 0 || s.indexOf('#') >= 0; })
      .slice(0, MAX_LISTED).map(deSan);
  }
  function tacticsText(chess) {
    var caps = captureList(chess), checks = checkList(chess);
    return 'Schlagzüge: ' + (caps.length ? caps.join('; ') : 'keine') +
      '. Schachgebote: ' + (checks.length ? checks.join(', ') : 'keine') + '.';
  }

  function materialOf(chess, color) {
    var sum = 0, pieces = 0;
    'abcdefgh'.split('').forEach(function (f) {
      for (var r = 1; r <= 8; r++) {
        var p = chess.get(f + r);
        if (!p || p.color !== color) continue;
        sum += PIECE_VALUE[p.type];
        if (p.type !== 'p' && p.type !== 'k') pieces++;
      }
    });
    return { sum: sum, pieces: pieces };
  }
  function developmentText(chess, color) {
    var home = HOME_MINORS[color], undeveloped = [];
    Object.keys(home).forEach(function (sq) {
      var p = chess.get(sq);
      if (p && p.color === color && p.type === home[sq]) undeveloped.push(PIECE_NAME[p.type] + ' ' + sq);
    });
    var rights = chess.fen().split(' ')[2];
    var canCastle = color === 'w' ? /[KQ]/.test(rights) : /[kq]/.test(rights);
    var kingHome = chess.get(color === 'w' ? 'e1' : 'e8');
    var kingOnHome = kingHome && kingHome.type === 'k' && kingHome.color === color;
    var king = canCastle ? 'Rochade noch möglich, König steht noch in der Mitte'
      : kingOnHome ? 'König in der Mitte, Rochade nicht mehr möglich' : 'König hat die Mitte verlassen';
    return sideName(color) + ': ' + (undeveloped.length ? 'noch nicht entwickelt: ' + undeveloped.join(', ') : 'alle Leichtfiguren entwickelt') + '; ' + king + '.';
  }
  function factsText(chess, me) {
    var them = me === 'w' ? 'b' : 'w';
    var w = materialOf(chess, 'w'), b = materialOf(chess, 'b');
    var moveNo = parseInt(chess.fen().split(' ')[5], 10) || 1;
    var officers = w.pieces + b.pieces;
    var phase = officers <= 6 ? 'Endspiel' : moveNo <= 12 && officers >= 12 ? 'Eröffnung' : 'Mittelspiel';
    var diff = w.sum - b.sum;
    return [
      'Zug ' + moveNo + ', Partiephase nach Material: ' + phase + '.',
      'Material (Bauer 1, Springer/Läufer 3, Turm 5, Dame 9): Weiß ' + w.sum + ', Schwarz ' + b.sum +
        (diff === 0 ? ' — ausgeglichen.' : ' — ' + sideName(diff > 0 ? 'w' : 'b') + ' hat ' + Math.abs(diff) + ' mehr.'),
      developmentText(chess, me),
      developmentText(chess, them),
      chess.in_check() ? 'Der Spieler steht im Schach und muss es zuerst abwehren.' : 'Der Spieler steht nicht im Schach.'
    ].join('\n');
  }

  /** Engine-Varianten als Text: „1. Sf3 (+0.35): Sf3 Sc6 Lc4 …“. */
  function variationsText(fen, res) {
    if (!res) return 'Keine Engine-Daten verfügbar.';
    var vars = res.variations || {};
    var keys = Object.keys(vars).sort(function (a, b) { return parseInt(a, 10) - parseInt(b, 10); });
    var lines = [];
    keys.forEach(function (k) {
      var v = vars[k];
      if (!v || !v.movesArr || !v.movesArr.length) return;
      var san = pvUCItoSAN(fen, v.movesArr.slice(0, PV_PLIES)).map(deSan);
      if (san.length) lines.push(k + '. ' + san[0] + ' (' + v.evalLabel + '): ' + san.join(' '));
    });
    if (!lines.length && res.bestSAN) {
      lines.push('1. ' + deSan(res.bestSAN) + ': ' + (res.pvSAN || []).map(deSan).join(' '));
    }
    return lines.length ? lines.join('\n') : 'Keine Engine-Daten verfügbar.';
  }

  function historyText() {
    try {
      var h = game.history();
      if (!h || !h.length) return '';
      var out = [];
      for (var i = 0; i < h.length; i++) out.push((i % 2 === 0 ? (i / 2 + 1) + '.' : '') + deSan(h[i]));
      return out.slice(-24).join(' ');
    } catch (e) { return ''; }
  }

  function setBusy(busyNow) {
    var btn = el('whatnow-btn');
    if (!btn) return;
    btn.disabled = busyNow;
    btn.innerHTML = busyNow ? '🧭 Tobold überlegt …' : '🧭 Was jetzt?';
  }
  function showText(text, isHtml) {
    var box = el('whatnow-box');
    if (!box) return;
    box.className = 'explain-box whatnow-box visible';
    if (isHtml) box.innerHTML = text; else box.textContent = text;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  /** Die sechs Fragen als Zwischenüberschriften hervorheben. */
  function renderAnswer(text) {
    var questions = (global.EndspielgottExplain && global.EndspielgottExplain.COACH_QUESTIONS) || [];
    return text.split('\n').map(function (line) {
      var t = line.trim();
      if (!t) return '';
      for (var i = 0; i < questions.length; i++) {
        var q = questions[i], bare = q.replace(/\?$/, '');
        if (t.indexOf(bare) !== 0) continue;
        var rest = t.slice(bare.length).replace(/^[?:\s—–-]+/, '');
        return '<div class="wn-q">' + esc(q) + '</div>' + (rest ? '<div class="wn-a">' + esc(rest) + '</div>' : '');
      }
      return '<div class="wn-a">' + esc(t) + '</div>';
    }).join('');
  }

  function clear() {
    requestId++;
    var box = el('whatnow-box');
    if (box) { box.className = 'explain-box whatnow-box'; box.innerHTML = ''; }
    setBusy(false);
  }

  function ask() {
    if (!game || generating) { showText('Die Stellung wird noch vorbereitet — gleich noch einmal tippen.'); return; }
    if (game.game_over()) { showText('Die Partie ist vorbei — starte eine neue.'); return; }
    if (busy || game.turn() !== 'w') { showText('Warte kurz, bis Tobold gezogen hat — dann frag noch einmal.'); return; }
    if (!sfReady) { showText('Stockfish lädt noch.'); return; }

    var fen = game.fen(), me = game.turn(), myId = ++requestId;
    var chess = loadChess(fen);
    if (!chess) return;
    setBusy(true);
    showText('Tobold schaut sich die Stellung an …');

    var threatFen = chess.in_check() ? null : nullMoveFen(fen);
    var threatChess = threatFen ? loadChess(threatFen) : null;
    var stale = function () { return myId !== requestId || !game || game.fen() !== fen; };

    evalFull(fen, BEST_DEPTH, BEST_MS).then(function (best) {
      if (stale()) return null;
      var threatSearch = threatChess ? evalFull(threatFen, THREAT_DEPTH, THREAT_MS) : Promise.resolve(null);
      return threatSearch.then(function (threat) {
        if (stale()) return null;
        var content = global.EndspielgottExplain.composeCoachUserContent({
          fen: fen,
          side: sideName(me),
          table: fenToFieldTable(fen),
          pieces: fenToPieceInventory(fen),
          facts: factsText(chess, me),
          engineLines: variationsText(fen, best),
          threatLines: threatChess
            ? variationsText(threatFen, threat)
            : 'Nicht anwendbar: Der Spieler steht im Schach.',
          myTactics: tacticsText(chess),
          theirTactics: threatChess ? tacticsText(threatChess) : 'nicht anwendbar (Schach).',
          legalMoves: chess.moves().map(deSan).join(', '),
          history: historyText()
        });
        return fetch('/api/explain', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content: content, mode: 'coach', apiKey: null })
        }).then(function (r) {
          return r.json().then(function (j) {
            if (!r.ok) throw new Error((j && j.error) || ('HTTP ' + r.status));
            return j;
          });
        });
      });
    }).then(function (d) {
      if (!d || stale()) return;
      if (d.stop_reason === 'refusal') throw new Error('Das Modell hat die Anfrage abgelehnt.');
      var raw = (d.content || []).filter(function (b) { return b && b.type === 'text'; })
        .map(function (b) { return b.text; }).join('');
      showText(renderAnswer(normalizeExplainResponse(raw) || '—'), true);
      setBusy(false);
    }).catch(function (err) {
      if (myId !== requestId) return;
      showText('Tobold konnte nicht antworten: ' + (err && err.message ? err.message : 'unbekannter Fehler'));
      setBusy(false);
    });
  }

  global.WhatNow = {
    ask: ask, clear: clear,
    /** Für Tests: der fertige Prompt-Inhalt ohne Netzwerk. */
    _facts: factsText, _tactics: tacticsText, _nullMoveFen: nullMoveFen
  };
})(window);
