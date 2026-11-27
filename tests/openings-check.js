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
if (errors.length) { console.log(errors.join('\n')); process.exit(1); }
console.log('OK: ' + OPENINGS.length + ' Eröffnungen, ' + lines + ' Linien');
