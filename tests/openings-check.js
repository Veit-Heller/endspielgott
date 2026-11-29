// Prüft den Eröffnungs-Katalog: jeder Zug legal, jeder Zug erklärt (eigene und die des Gegners), keine verwaisten Erklärungen.
// Aufruf: node tests/openings-check.js
var Chess = require('../chess.js').Chess;
var catalog = require('../openings-catalog.js');
var OPENINGS = catalog.OPENINGS, REPLIES = catalog.REPLIES;
var errors = [], lines = 0, usedReplies = {};
OPENINGS.forEach(function (o) {
  var used = {};
  o.lines.forEach(function (l) {
    lines++;
    var g = new Chess();
    l.moves.forEach(function (san, i) {
      var res = g.move(san);
      if (!res) { errors.push(l.key + ': illegaler Zug ' + san + ' (Halbzug ' + (i + 1) + ')'); return; }
      if (res.san !== san) errors.push(l.key + ': SAN ' + san + ' sollte ' + res.san + ' sein');
      var key = l.moves.slice(0, i + 1).join(' ');
      var mine = (i % 2 === 0) === (l.side === 'w');
      if (o.ideas[key]) used[key] = true;
      else errors.push(l.key + ': keine Erklärung für „' + key + '“');
      if (!mine && REPLIES[key]) usedReplies[key] = true;
    });
  });
  Object.keys(o.ideas).forEach(function (k) {
    if (!used[k]) errors.push(o.id + ': Erklärung ohne Linie „' + k + '“');
  });
});
Object.keys(REPLIES).forEach(function (k) {
  if (!usedReplies[k]) errors.push('Gegner-Erklärung ohne Linie „' + k + '“');
});
// Leitfäden: jede Eröffnung und jede Linie braucht einen vollständigen Eintrag, keiner darf verwaist sein.
var guides = require('../openings-guide.js');
var lineKeys = {};
OPENINGS.forEach(function (o) {
  var g = guides.OPENINGS[o.id];
  if (!g) errors.push(o.id + ': kein Leitfaden');
  else ['goal', 'plan', 'watch', 'prevent', 'mistakes'].forEach(function (f) {
    if (!g[f] || !g[f].length) errors.push(o.id + ': Leitfaden ohne „' + f + '“');
  });
  o.lines.forEach(function (l) {
    lineKeys[l.key] = true;
    var lg = guides.LINES[l.key];
    if (!lg || !lg.goal || !lg.next) errors.push(l.key + ': Linie ohne Ziel oder Ausblick');
  });
});
Object.keys(guides.OPENINGS).forEach(function (id) {
  if (!OPENINGS.some(function (o) { return o.id === id; })) errors.push('Leitfaden ohne Eröffnung „' + id + '“');
});
Object.keys(guides.LINES).forEach(function (k) {
  if (!lineKeys[k]) errors.push('Linien-Leitfaden ohne Linie „' + k + '“');
});
if (errors.length) { console.log(errors.join('\n')); process.exit(1); }
console.log('OK: ' + OPENINGS.length + ' Eröffnungen, ' + lines + ' Linien');
