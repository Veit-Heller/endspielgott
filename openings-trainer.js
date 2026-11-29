/**
 * Endspielgott — Eröffnungstrainer.
 *
 * Ablauf je Linie: erst „Lernen“ (Zug wird gezeigt und erklärt), dann „Abfrage“ (aus dem
 * Gedächtnis). Bestandene Abfragen kommen in wachsenden Abständen wieder (Spaced Repetition).
 * Nutzt Brett, Engine und Hilfsfunktionen der Hauptseite (globale Variablen dort).
 */
(function (global) {
  var OPENINGS = global.EndspielgottOpenings.OPENINGS;
  var GUIDES = global.EndspielgottGuides;
  var STORE_KEY = 'endspielgott.openings.v1';
  /** Tage bis zur nächsten Wiederholung je Stufe (Stufe 0 = neu). */
  var INTERVALS = [0, 1, 3, 7, 16, 35];
  var MAX_LEVEL = INTERVALS.length - 1;
  var MASTERED_LEVEL = 3;
  var DAILY_GOAL_XP = 30;
  var XP_PER_LEVEL = 100;
  var XP_LEARN = 10, XP_QUIZ = 15, XP_FLAWLESS_BONUS = 5, XP_FAILED = 5;
  /** So viele Fehler darf eine bestandene Abfrage höchstens haben. */
  var PASS_MAX_MISTAKES = 1;
  var OPPONENT_DELAY_MS = 550;
  var PIECE_DE = { N: 'S', B: 'L', R: 'T', Q: 'D' };

  var T = {
    active: false,
    line: null, opening: null, phase: 'learn', hideLine: false,
    ply: 0, mistakes: 0, moveMistakes: 0, locked: false, done: false,
    hint: null, feedback: '', oppNote: '', combo: 0, saved: null, sheetOpening: null, timer: null
  };

  // ── Speicher ──────────────────────────────────────────
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      return { xp: s.xp || 0, days: s.days || {}, lines: s.lines || {} };
    } catch (e) {
      return { xp: 0, days: {}, lines: {} };
    }
  }
  function save(s) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) {}
  }
  function today() { return ymdLocal(new Date()); }
  function addDays(n) {
    var d = new Date();
    d.setDate(d.getDate() + n);
    return ymdLocal(d);
  }
  function lineState(store, key) { return store.lines[key] || { level: 0, due: null }; }
  function isDue(st) { return st.level > 0 && st.due && st.due <= today(); }
  function addXp(store, n) {
    store.xp += n;
    store.days[today()] = (store.days[today()] || 0) + n;
  }

  // ── Hilfen ────────────────────────────────────────────
  function deSan(san) { return san.replace(/[NBRQ]/g, function (c) { return PIECE_DE[c]; }); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function el(id) { return document.getElementById(id); }
  function isUserPly(ply) { return (ply % 2 === 0) === (T.line.side === 'w'); }
  function ideaFor(ply) { return T.opening.ideas[T.line.moves.slice(0, ply + 1).join(' ')] || ''; }
  function expectedMove() {
    var san = T.line.moves[T.ply];
    var all = game.moves({ verbose: true });
    for (var i = 0; i < all.length; i++) if (all[i].san === san) return all[i];
    return null;
  }
  function moveListText(uptoPly) {
    var out = [];
    for (var i = 0; i < uptoPly; i++) {
      out.push((i % 2 === 0 ? (i / 2 + 1) + '.' : '') + deSan(T.line.moves[i]));
    }
    return out.join(' ');
  }
  function findOpening(id) {
    for (var i = 0; i < OPENINGS.length; i++) if (OPENINGS[i].id === id) return OPENINGS[i];
    return null;
  }
  function openingOf(line) { return findOpening(line.key.split('/')[0]); }

  /** Nächste sinnvolle Linie: erst Fälliges, dann Neues, sonst das am längsten nicht Geübte. */
  function pickNext(openingId, excludeKey) {
    var store = load(), due = [], fresh = [], rest = [];
    OPENINGS.forEach(function (o) {
      if (openingId && o.id !== openingId) return;
      o.lines.forEach(function (l) {
        if (l.key === excludeKey) return;
        var st = lineState(store, l.key);
        if (isDue(st)) due.push({ l: l, due: st.due });
        else if (st.level === 0) fresh.push(l);
        else rest.push({ l: l, due: st.due });
      });
    });
    var byDue = function (a, b) { return a.due < b.due ? -1 : a.due > b.due ? 1 : 0; };
    if (due.length) return due.sort(byDue)[0].l;
    if (fresh.length) return fresh[0];
    if (rest.length) return rest.sort(byDue)[0].l;
    return null;
  }

  // ── Startseite ────────────────────────────────────────
  function renderHome() {
    var card = el('openings-card');
    if (!card) return;
    var store = load();
    var todayXp = store.days[today()] || 0;
    var level = Math.floor(store.xp / XP_PER_LEVEL) + 1;
    var dueTotal = 0, learnedTotal = 0, linesTotal = 0;
    var rows = OPENINGS.map(function (o) {
      var learned = 0, mastered = 0, due = 0;
      o.lines.forEach(function (l) {
        var st = lineState(store, l.key);
        if (st.level > 0) learned++;
        if (st.level >= MASTERED_LEVEL) mastered++;
        if (isDue(st)) due++;
      });
      dueTotal += due; learnedTotal += learned; linesTotal += o.lines.length;
      var pct = Math.round(100 * learned / o.lines.length);
      var sides = {};
      o.lines.forEach(function (l) { sides[l.side] = true; });
      var sideLbl = sides.w && sides.b ? 'Weiß & Schwarz' : sides.w ? 'Weiß' : 'Schwarz';
      var badge = due ? '<span class="op-badge op-badge-due">' + due + ' fällig</span>'
        : mastered === o.lines.length ? '<span class="op-badge op-badge-done">gemeistert</span>'
        : '';
      return '<button type="button" class="op-row" onclick="OpeningTrainer.openSheet(\'' + o.id + '\')">' +
        '<span class="op-icon" style="--op-pct:' + pct + '%"><span>' + o.icon + '</span></span>' +
        '<span class="op-main"><span class="op-name">' + esc(o.name) + '</span>' +
        '<span class="op-meta">' + sideLbl + ' · ' + learned + '/' + o.lines.length + ' Linien</span></span>' +
        badge + '<span class="op-chev">›</span></button>';
    }).join('');

    var next = pickNext();
    var nextLbl = dueTotal ? '▶ ' + dueTotal + ' fällige Wiederholung' + (dueTotal > 1 ? 'en' : '')
      : learnedTotal < linesTotal ? (learnedTotal ? '▶ Nächste Linie lernen' : '▶ Erste Eröffnung lernen')
      : '▶ Wiederholen';
    var goalPct = Math.min(100, Math.round(100 * todayXp / DAILY_GOAL_XP));
    card.innerHTML =
      '<div class="op-top"><div><div class="op-title">Eröffnungen</div>' +
      '<div class="op-sub">Level ' + level + ' · ' + store.xp + ' XP · ' + learnedTotal + '/' + linesTotal + ' Linien</div></div>' +
      '<div class="op-goal" title="Tagesziel"><div class="op-goal-lbl">' + (todayXp >= DAILY_GOAL_XP ? '✓ Tagesziel' : todayXp + '/' + DAILY_GOAL_XP + ' XP heute') + '</div>' +
      '<div class="op-goal-bar"><div style="width:' + goalPct + '%"></div></div></div></div>' +
      (next ? '<button type="button" class="training-play-btn op-next" onclick="OpeningTrainer.startNext()">' + nextLbl + '</button>' : '') +
      '<div class="op-list">' + rows + '</div>';
  }

  // ── Leitfaden: Ziel, Plan, worauf achten ──────────────
  var GUIDE_SECTIONS = [
    ['plan', '🛠 Woran du arbeitest'],
    ['watch', '👀 Worauf du achten musst'],
    ['prevent', '🛡 Was der Gegner will — und was du verhinderst'],
    ['mistakes', '⚠️ Typische Fehler']
  ];
  function guideGoalHtml(o) {
    var g = GUIDES.OPENINGS[o.id];
    return g ? '<div class="og-goal"><div class="og-h">🎯 Dein Ziel</div><p class="og-p">' + esc(g.goal) + '</p></div>' : '';
  }
  function guideSectionsHtml(o) {
    var g = GUIDES.OPENINGS[o.id];
    if (!g) return '';
    return GUIDE_SECTIONS.map(function (sec) {
      var items = g[sec[0]] || [];
      if (!items.length) return '';
      return '<div class="og-sec"><div class="og-h">' + sec[1] + '</div><ul class="og-list">' +
        items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
  }
  function lineGuide(line) { return GUIDES.LINES[line.key] || {}; }

  /** Leitfaden der laufenden Eröffnung während des Trainings nachschlagen. */
  function openGuide() {
    if (!T.active) return;
    var o = T.opening, lg = lineGuide(T.line), showLine = !T.hideLine || T.done;
    el('opening-sheet-title').textContent = o.icon + ' ' + o.name;
    el('opening-sheet-body').innerHTML =
      '<p class="op-blurb">' + esc(o.blurb) + '</p>' + guideGoalHtml(o) +
      (showLine && lg.goal ? '<div class="og-sec"><div class="og-h">📍 Diese Linie: ' + esc(T.line.name) + '</div><p class="og-p">' + esc(lg.goal) + '</p></div>' : '') +
      guideSectionsHtml(o);
    el('opening-sheet-body').scrollTop = 0;
    setSheet(true);
  }

  // ── Auswahl-Sheet je Eröffnung ────────────────────────
  function openSheet(id) {
    var o = findOpening(id);
    if (!o) return;
    T.sheetOpening = o;
    var store = load();
    var rows = o.lines.map(function (l) {
      var st = lineState(store, l.key);
      var status = st.level === 0 ? '<span class="op-badge">neu</span>'
        : isDue(st) ? '<span class="op-badge op-badge-due">fällig</span>'
        : st.level >= MASTERED_LEVEL ? '<span class="op-badge op-badge-done">gemeistert</span>'
        : '<span class="op-badge op-badge-ok">gelernt</span>';
      var stars = '';
      for (var i = 1; i <= MAX_LEVEL; i++) stars += '<i class="' + (i <= st.level ? 'on' : '') + '"></i>';
      return '<button type="button" class="op-row op-line" onclick="OpeningTrainer.startLine(\'' + l.key + '\')">' +
        '<span class="op-main"><span class="op-name">' + esc(l.name) + '</span>' +
        '<span class="op-meta">' + esc(l.tag) + ' · du spielst ' + (l.side === 'w' ? 'Weiß' : 'Schwarz') + ' · ' + Math.ceil(l.moves.length / 2) + ' Züge</span>' +
        '<span class="op-stars">' + stars + '</span></span>' + status + '</button>';
    }).join('');
    el('opening-sheet-title').textContent = o.icon + ' ' + o.name;
    el('opening-sheet-body').innerHTML =
      '<p class="op-blurb">' + esc(o.blurb) + '</p>' + guideGoalHtml(o) +
      '<div class="op-sec">Was macht der Gegner?</div>' +
      '<div class="op-list">' + rows + '</div>' +
      '<button type="button" class="training-full-btn" onclick="OpeningTrainer.startRandom()">🎲 Gegner entscheidet — ich weiß nicht, was kommt</button>' +
      guideSectionsHtml(o);
    el('opening-sheet-body').scrollTop = 0;
    setSheet(true);
  }
  function setSheet(open) {
    ['opening-backdrop', 'opening-sheet'].forEach(function (id) {
      var n = el(id);
      if (!n) return;
      n.classList.toggle('is-open', open);
      n.setAttribute('aria-hidden', open ? 'false' : 'true');
    });
    document.body.classList.toggle('settings-sheet-open', open);
  }
  function closeSheet() { setSheet(false); }

  function findLine(key) {
    var found = null;
    OPENINGS.forEach(function (o) { o.lines.forEach(function (l) { if (l.key === key) found = l; }); });
    return found;
  }
  function startLine(key) {
    var l = findLine(key);
    if (!l) return;
    start(l, lineState(load(), key).level === 0 ? 'learn' : 'quiz', false);
  }
  function startNext(excludeKey) {
    var l = pickNext(null, excludeKey) || pickNext();
    if (l) start(l, lineState(load(), l.key).level === 0 ? 'learn' : 'quiz', false);
  }
  /** Der Gegner wählt die Variante; der Linienname bleibt bis zum Ende verdeckt. */
  function startRandom() {
    var o = T.sheetOpening;
    if (!o) return;
    var l = o.lines[Math.floor(Math.random() * o.lines.length)];
    start(l, 'quiz', true);
  }

  // ── Sitzung ───────────────────────────────────────────
  function start(line, phase, hideLine) {
    closeSheet();
    clearTimeout(T.timer);
    if (!T.active) {
      bumpPlayGen();
      stopBoardShuffleAnim();
      T.saved = { game: game, hist: hist, lastMv: lastMv, mvCnt: mvCnt };
    }
    T.active = true;
    T.line = line; T.opening = openingOf(line); T.phase = phase; T.hideLine = !!hideLine;
    T.ply = 0; T.mistakes = 0; T.moveMistakes = 0; T.locked = false; T.done = false;
    T.hint = null; T.feedback = ''; T.oppNote = ''; T.combo = 0;
    game = new Chess();
    sel = null; lastMv = null; busy = false;
    boardFlipped = line.side === 'b';
    document.body.classList.add('opening-mode');
    updateBoardLabels();
    el('ot-explain').className = 'explain-box';
    el('ot-explain').textContent = '';
    window.scrollTo(0, 0);
    step();
  }

  function step() {
    T.hint = null; T.moveMistakes = 0;
    if (T.ply >= T.line.moves.length) { finish(); return; }
    if (isUserPly(T.ply)) {
      T.locked = false;
      if (T.phase === 'learn') T.hint = 'move';
      renderAll();
      return;
    }
    T.locked = true;
    renderAll();
    T.timer = setTimeout(function () {
      if (!T.active) return;
      var res = game.move(T.line.moves[T.ply]);
      if (res) {
        lastMv = { from: res.from, to: res.to };
        Fx.move(res);
        var why = ideaFor(T.ply);
        T.oppNote = '<span class="ot-opp-lbl">Der Gegner spielt</span><b>' + deSan(res.san) + '</b>' + (why ? ' — ' + esc(why) : '');
      }
      T.ply++;
      step();
    }, OPPONENT_DELAY_MS);
  }

  function handleClick(sq) {
    if (!T.active || T.locked || T.done) return;
    var mine = T.line.side;
    var p = game.get(sq);
    if (sel) {
      var cands = game.moves({ square: sel, verbose: true }).filter(function (m) { return m.to === sq; });
      if (cands.length) {
        var exp = expectedMove();
        var ok = exp && exp.from === sel && exp.to === sq;
        sel = null;
        if (ok) playCorrect(exp); else wrongMove();
        return;
      }
      sel = p && p.color === mine ? sq : null;
      renderBoard();
      return;
    }
    if (p && p.color === mine) { sel = sq; Fx.play('select'); renderBoard(); }
  }

  function playCorrect(exp) {
    var res = game.move(T.line.moves[T.ply]);
    lastMv = { from: res.from, to: res.to };
    Fx.move(res);
    var idea = ideaFor(T.ply), comboBadge = '';
    // Serie: nur Züge, die in der Abfrage ohne Fehler und ohne Tipp gefunden wurden.
    if (T.phase === 'quiz' && T.moveMistakes === 0) {
      T.combo++;
      Fx.correct(T.combo);
      if (T.combo >= 3) comboBadge = '<span class="ot-combo">🔥 ' + T.combo + ' in Folge</span>';
    } else {
      T.combo = 0;
    }
    T.feedback = '<span class="ot-ok">✓ ' + deSan(res.san) + '</span>' + comboBadge + (idea ? ' — ' + esc(idea) : '');
    T.ply++;
    step();
  }

  function wrongMove() {
    T.mistakes++; T.moveMistakes++; T.combo = 0;
    Fx.wrong();
    if (T.phase === 'quiz') {
      T.hint = T.moveMistakes >= 3 ? 'move' : T.moveMistakes === 2 ? 'from' : null;
    }
    var b = el('board');
    b.classList.remove('ot-shake');
    void b.offsetWidth;
    b.classList.add('ot-shake');
    renderAll(true);
  }

  function showHint() {
    if (!T.active || T.locked || T.done || T.hint === 'move') return;
    T.mistakes++; T.moveMistakes++; T.combo = 0;
    T.hint = T.hint === 'from' ? 'move' : 'from';
    renderAll();
  }

  function finish() {
    T.done = true; T.locked = true; T.hint = null;
    var store = load(), st = lineState(store, T.line.key), gained, verdict, endKind = 'done';
    if (T.phase === 'learn') {
      gained = XP_LEARN;
      verdict = 'Linie durchgespielt. Jetzt dasselbe ohne Hilfe — erst dann sitzt sie.';
    } else {
      var passed = T.mistakes <= PASS_MAX_MISTAKES;
      if (passed) {
        st.level = Math.min(MAX_LEVEL, st.level + 1);
        st.due = addDays(INTERVALS[st.level]);
        gained = XP_QUIZ + (T.mistakes === 0 ? XP_FLAWLESS_BONUS : 0);
        if (T.mistakes === 0) endKind = 'win';
        verdict = (T.mistakes === 0 ? 'Fehlerfrei!' : 'Bestanden mit einem Fehler.') +
          ' Nächste Wiederholung in ' + INTERVALS[st.level] + (INTERVALS[st.level] === 1 ? ' Tag.' : ' Tagen.');
      } else {
        st.level = Math.max(1, st.level - 1);
        st.due = today();
        gained = XP_FAILED;
        endKind = 'draw';
        verdict = T.mistakes + ' Fehler — die Linie bleibt heute fällig. Gleich noch einmal?';
      }
      store.lines[T.line.key] = st;
    }
    addXp(store, gained);
    save(store);
    try { touchStreak(); } catch (e) {}
    var nextPlan = lineGuide(T.line).next;
    T.feedback = '<span class="ot-ok ot-xp">+' + gained + ' XP</span> ' + esc(verdict) +
      (nextPlan ? '<div class="ot-next"><span class="ot-next-lbl">So geht es weiter</span>' + esc(nextPlan) + '</div>' : '');
    Fx.end(endKind);
    renderAll();
  }

  // ── Anzeige ───────────────────────────────────────────
  function updateBoardLabels() {
    var ranks = document.querySelectorAll('.board-labels-left .rl');
    var files = document.querySelectorAll('.board-labels-bottom .fl');
    for (var i = 0; i < ranks.length; i++) ranks[i].textContent = boardFlipped ? i + 1 : 8 - i;
    for (var j = 0; j < files.length; j++) files[j].textContent = 'abcdefgh'[boardFlipped ? 7 - j : j];
  }

  /** Wird von renderBoard() der Hauptseite aufgerufen: Hinweis-Felder markieren. */
  function decorate() {
    if (!T.active || !T.hint || T.done || T.locked) return;
    var exp = expectedMove();
    if (!exp) return;
    var f = getEl(exp.from), t = getEl(exp.to);
    if (f) f.classList.add('ot-from');
    if (t && T.hint === 'move') t.classList.add('ot-to');
  }

  function coachText(afterWrong) {
    var parts = [];
    if (T.done) return T.feedback;
    if (T.locked) {
      if (T.feedback) parts.push('<div class="ot-fb">' + T.feedback + '</div>');
      parts.push('<div class="ot-prompt">Der Gegner zieht …</div>');
      return parts.join('');
    }
    if (T.oppNote) parts.push('<div class="ot-opp">' + T.oppNote + '</div>');
    var exp = T.line.moves[T.ply], idea = ideaFor(T.ply);
    if (T.phase === 'learn') {
      parts.push('<div class="ot-prompt">Spiele <b>' + deSan(exp) + '</b>' + (idea ? ' — ' + esc(idea) : '') + '</div>');
    } else if (T.hint === 'move') {
      parts.push('<div class="ot-prompt">Die Linie geht mit <b>' + deSan(exp) + '</b> weiter' + (idea ? ' — ' + esc(idea) : '.') + '</div>');
    } else if (T.hint === 'from') {
      parts.push('<div class="ot-prompt">Tipp: Die markierte Figur zieht.</div>');
    } else if (afterWrong) {
      parts.push('<div class="ot-prompt ot-bad">Das ist nicht der Zug dieser Linie. Versuch es noch einmal.</div>');
    } else {
      parts.push('<div class="ot-prompt">Dein Zug — wie geht es weiter?</div>');
    }
    return parts.join('');
  }

  function renderAll(afterWrong) {
    renderBoard();
    var showName = !T.hideLine || T.done;
    el('ot-title').textContent = T.opening.name;
    el('ot-line').textContent = showName ? T.line.name + ' · ' + T.line.tag : 'Der Gegner entscheidet …';
    el('ot-mode').textContent = T.phase === 'learn' ? 'Lernen' : 'Abfrage';
    el('ot-mode').className = 'ot-mode ' + (T.phase === 'learn' ? 'is-learn' : 'is-quiz');
    el('ot-bar').style.width = Math.round(100 * T.ply / T.line.moves.length) + '%';
    var lg = lineGuide(T.line), og = GUIDES.OPENINGS[T.opening.id] || {};
    el('ot-goal').innerHTML = showName && lg.goal
      ? '<span class="ot-goal-lbl">🎯 Darum geht es</span>' + esc(lg.goal)
      : '<span class="ot-goal-lbl">🎯 Dein Ziel</span>' + esc(og.goal || T.opening.blurb);
    el('ot-text').innerHTML = coachText(afterWrong);
    el('ot-moves').textContent = moveListText(T.ply) || '—';

    var btns = [];
    if (!T.done) {
      if (T.phase === 'quiz') btns.push(['💡 Tipp', 'OpeningTrainer.showHint()', 'btns', T.locked || T.hint === 'move']);
      btns.push(['↺ Von vorn', 'OpeningTrainer.restart()', 'btns', false]);
      btns.push(['📖 Plan & Ziele', 'OpeningTrainer.openGuide()', 'btns', false]);
    } else {
      if (T.phase === 'learn') btns.push(['▶ Jetzt ohne Hilfe', 'OpeningTrainer.restart(\'quiz\')', 'btnp', false]);
      else {
        btns.push(['▶ Nächste Linie', 'OpeningTrainer.startNext(\'' + T.line.key + '\')', 'btnp', false]);
        btns.push(['↺ Nochmal', 'OpeningTrainer.restart()', 'btns', false]);
      }
      btns.push(['📖 Plan & Ziele', 'OpeningTrainer.openGuide()', 'btns', false]);
      btns.push(['🦉 Tobold erklärt die Stellung', 'OpeningTrainer.explain()', 'btns', false]);
      if (T.line.side === 'w' && !game.game_over()) {
        btns.push(['♟ Gegen Tobold weiterspielen', 'OpeningTrainer.playOn()', 'btns', false]);
      }
    }
    el('ot-actions').innerHTML = btns.map(function (b) {
      return '<button type="button" class="btn ' + b[2] + '" onclick="' + b[1] + '"' + (b[3] ? ' disabled' : '') + '>' + b[0] + '</button>';
    }).join('');
  }

  function restart(phase) { start(T.line, phase || T.phase, T.hideLine && !T.done); }

  // ── Verlassen / Weiterspielen ─────────────────────────
  function leave() {
    clearTimeout(T.timer);
    T.active = false;
    document.body.classList.remove('opening-mode');
    boardFlipped = false;
    updateBoardLabels();
    sel = null; busy = false;
    renderHome();
  }

  function exit() {
    var s = T.saved || {};
    leave();
    game = s.game || null; hist = s.hist || []; lastMv = s.lastMv || null; mvCnt = s.mvCnt || 1;
    T.saved = null;
    // Ohne Stellung, oder mitten in Tobolds abgebrochenem Zug: neue Trainingsstellung holen.
    if (!game || (game.turn() === 'b' && !game.game_over())) {
      if (sfReady) generatePosition();
      return;
    }
    ['move-card', 'situation-panel'].forEach(function (id) {
      var n = el(id);
      if (n) n.classList.remove('hidden-for-search');
    });
    renderBoard();
  }

  /** Aus der Endstellung der Linie normal gegen Tobold weiterspielen (nur als Weiß). */
  function playOn() {
    if (!sfReady) return;
    var fen = game.fen();
    T.saved = null;
    leave();
    startGame(fen, 0);
    evalPosition(fen, 12, 600).then(function (cp) { if (cp != null && game.fen() === fen) setEval(cp); });
    if (game.turn() !== 'b') return;
    busy = true;
    setTurnDot(false);
    var gen = playGen;
    sfSearch(fen, 14, skillLevel, 1, 600).then(function (res) {
      if (gen !== playGen || !game || game.fen() !== fen) return;
      var bm = res && res.bestmove;
      if (bm && bm !== '(none)') {
        var mv = game.move({ from: bm.slice(0, 2), to: bm.slice(2, 4), promotion: bm[4] || 'q' });
        if (mv) {
          Fx.move(mv);
          lastMv = { from: mv.from, to: mv.to };
          hist.push({ fen: game.fen(), z: mvCnt });
        }
      }
      busy = false;
      renderBoard();
      updateSituation();
      checkEnd();
      setTurnDot(!game.game_over());
    });
  }

  // ── Tobold (Fable) erklärt die Stellung ───────────────
  function explain() {
    var box = el('ot-explain');
    box.className = 'explain-box visible';
    box.style.whiteSpace = 'pre-wrap';
    box.textContent = 'Tobold denkt nach …';
    var fen = game.fen();
    var content =
      '=== ERÖFFNUNGSTRAINING ===\n' +
      'Hier ist kein einzelner Zug zu bewerten. Erkläre die Stellung nach einer gelernten Eröffnungslinie.\n\n' +
      'Eröffnung: ' + T.opening.name + ' (' + T.line.tag + ': ' + T.line.name + ')\n' +
      'Der Spieler führt ' + (T.line.side === 'w' ? 'Weiß' : 'Schwarz') + '.\n' +
      'Gespielte Züge (deutsche Notation): ' + moveListText(T.ply) + '\n\n' +
      '=== FELDER-TABELLE (aktuelle Stellung) ===\n' + fenToFieldTable(fen) + '\n\n' +
      '=== STÜCKLISTE ===\n' + fenToPieceInventory(fen) + '\n\n' +
      '=== AUFGABE ===\n' +
      'Erkläre in höchstens acht Sätzen: Was hat jede Seite mit ihren Zügen erreicht, was ist der Plan des Spielers ' +
      'für die nächsten Züge, und welchen typischen Fehler sollte er hier vermeiden? Nenne konkrete Felder und Züge.';
    fetch('/api/explain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: content, apiKey: null })
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) throw new Error((j && j.error) || ('HTTP ' + r.status));
        return j;
      });
    }).then(function (d) {
      if (d.stop_reason === 'refusal') throw new Error('Das Modell hat die Anfrage abgelehnt.');
      var raw = (d.content || []).filter(function (b) { return b && b.type === 'text'; })
        .map(function (b) { return b.text; }).join('');
      box.textContent = normalizeExplainResponse(raw) || '—';
    }).catch(function (err) {
      box.textContent = 'Erklärung konnte nicht geladen werden: ' + (err && err.message ? err.message : 'unbekannter Fehler');
    });
  }

  global.OpeningTrainer = {
    isActive: function () { return T.active; },
    renderHome: renderHome, openSheet: openSheet, openGuide: openGuide, closeSheet: closeSheet,
    startLine: startLine, startNext: startNext, startRandom: startRandom,
    handleClick: handleClick, decorate: decorate, showHint: showHint,
    restart: restart, exit: exit, playOn: playOn, explain: explain
  };
})(window);
