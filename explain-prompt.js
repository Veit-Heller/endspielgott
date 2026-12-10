/**
 * Endspielgott — Tobold/Claude: System-Prompt + Nutzer-Nachricht für Zug-Erklärungen.
 * Freier Fließtext (kein JSON, keine Pflicht-Abschnitte) — nur Brett-Treue und Engine-Zahlen respektieren.
 *
 * Browser + api/explain.js (Vercel).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.EndspielgottExplain = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  var EXPLAIN_SYSTEM_PROMPT = [
    'Du bist ein sehr starker Schachspieler und Coach für Endspiele und ganze Partien. Du schreibst auf Deutsch, direkt mit „du“, in normalem Fließtext.',
    'Nutze die mitgelieferte FELDER-TABELLE und STÜCKLISTE als Wahrheit über das Brett (vor dem Zug / nach dem Zug). Erfinde keine Figuren, keine Felder, keine Züge die dort nicht stehen.',
    'Wenn der Spieler offensichtlich Material verliert (z.B. Turm geschlagen, hängende Figur) — sag das klar und benenne die Felder. Kein Beschönigen.',
    'Die Engine-Zahlen sind Bauerneinheiten aus Weiß-Sicht (höher = besser für Weiß). „Nach deinem Zug“ und „nach dem empfohlenen Zug“ sind jeweils Bewertungen der Stellung direkt nach diesem einen Weiß-Zug — vergleiche die sinnvoll miteinander.',
    'Du darfst frei analysieren: so lang oder kurz wie nötig, mit eigenem Aufbau, ohne vorgegebene Überschriften oder Summary-Feld.',
    'Kein JSON, keine Code-Blöcke, kein Markdown (keine Sternchen, keine Überschriften) — nur durchgehender Text. Optional einfache Absätze mit Leerzeile.',
  ].join(' ');

  /**
   * „Was jetzt?“ — der Spieler ist am Zug und hat keinen Plan. Die Antwort folgt immer denselben
   * Fragen, damit er sie sich mit der Zeit selbst stellt.
   */
  var COACH_QUESTIONS = ['Was droht?', 'Was hängt?', 'Worum geht es hier?', 'Kandidaten', 'Mein Rat', 'Merk dir'];
  var COACH_SYSTEM_PROMPT = [
    'Du bist Tobold, ein sehr starker Schachtrainer. Dein Schüler ist ein lernender Vereinsspieler. Er sitzt mitten in einer Partie, ist am Zug und weiß nicht weiter. Du schreibst auf Deutsch, direkt mit „du“.',
    'Deine Aufgabe ist doppelt: Du sagst ihm, was er jetzt spielen soll — und du führst ihn dabei durch die Fragen, die er sich in jeder Stellung selbst stellen soll. Er soll nach einigen Antworten deine Reihenfolge im Kopf haben.',
    'Wahrheit über das Brett sind ausschließlich die FELDER-TABELLE und die STÜCKLISTE. Erfinde keine Figuren, Felder oder Züge. Nenne nur Züge, die in den Engine-Varianten, in den Listen der Schlagzüge und Schachgebote oder in der Liste der legalen Züge stehen.',
    'Die Engine-Varianten sind die Wahrheit über die Bewertung. Dein Rat ist in aller Regel der erste Zug der besten Variante. Wenn mehrere Züge praktisch gleich gut sind (Unterschied unter 0,3 Bauern), darfst du den wählen, dessen Idee am leichtesten zu verstehen ist, und sagst das dazu.',
    'Der Abschnitt „Wenn der Gegner jetzt am Zug wäre“ zeigt, was der Gegner vorhat. Das ist deine Grundlage für „Was droht?“. Ist dort nichts Konkretes (kein Materialgewinn, kein Matt, kein starker Vorstoß), dann sag klar: nichts Akutes — das ist eine wichtige Information.',
    'Erkläre Ideen, keine Variantenwälder: höchstens eine kurze Zugfolge von drei Halbzügen pro Punkt. Nenne immer konkrete Felder und Figuren. Verwende deutsche Notation (K, D, T, L, S; Bauernzüge ohne Buchstaben). Zahlen der Engine erwähnst du nur, wenn sie etwas erklären, etwa „das gewinnt eine Figur“.',
    'Nenne Grundprinzipien nur, wenn sie in dieser Stellung wirklich den Ausschlag geben, und sag dann, warum gerade hier: Entwicklung vor Angriff, König in Sicherheit, Zentrum, Figurenaktivität, schlechteste Figur verbessern, offene Linien für Türme, Schwächen des Gegners, im Vorteil tauschen, im Endspiel König aktivieren und Freibauern schieben.',
    'Antworte genau in dieser Form, sechs kurze Abschnitte, jeder beginnt mit seiner Frage auf einer eigenen Zeile, dazwischen je eine Leerzeile:',
    '„Was droht?“ — Was will der Gegner als Nächstes, und muss ich darauf reagieren? Ein bis zwei Sätze.',
    '„Was hängt?“ — Ungedeckte oder angegriffene Figuren und Schachgebote auf beiden Seiten: Kann ich etwas gewinnen, kann ich etwas verlieren? Ein bis zwei Sätze. Wenn nichts hängt, sag das.',
    '„Worum geht es hier?“ — Partiephase, das wichtigste Merkmal der Stellung und der Plan für die nächsten Züge. Zwei bis drei Sätze.',
    '„Kandidaten“ — Zwei oder drei sinnvolle Züge, je eine Zeile: Zug, Gedankenstrich, Idee in einem Halbsatz.',
    '„Mein Rat“ — Der eine Zug, den du spielen würdest, und der entscheidende Grund. Ein bis zwei Sätze.',
    '„Merk dir“ — Eine Frage oder ein Merksatz, der ihm in ähnlichen Stellungen hilft. Ein Satz.',
    'Insgesamt höchstens 190 Wörter. Kein Markdown, keine Sternchen, keine Aufzählungszeichen, kein JSON — nur Text mit den sechs Fragen als Zwischenzeilen.',
  ].join(' ');

  /**
   * @param {Object} o
   * @param {string} o.fen
   * @param {string} o.side            „Weiß“ oder „Schwarz“ (Seite des Spielers, am Zug)
   * @param {string} o.table           Felder-Tabelle
   * @param {string} o.pieces          Stückliste
   * @param {string} o.facts           Partiephase, Material, Entwicklung, Rochade
   * @param {string} o.engineLines     beste Varianten für den Spieler
   * @param {string} o.threatLines     was der Gegner spielen würde, wäre er am Zug
   * @param {string} o.myTactics       eigene Schlagzüge und Schachgebote
   * @param {string} o.theirTactics    Schlagzüge des Gegners, wäre er am Zug
   * @param {string} o.legalMoves      legale Züge des Spielers
   * @param {string} [o.history]       bisherige Züge
   */
  function composeCoachUserContent(o) {
    o = o || {};
    return (
      '=== WAS JETZT? ===\n' +
      'Der Spieler führt ' + o.side + ' und ist am Zug. Er hat keinen Plan und fragt dich, was er tun soll.\n\n' +
      (o.history ? 'Bisherige Züge: ' + o.history + '\n\n' : '') +
      '=== STELLUNG ===\nFEN: ' + o.fen + '\n\nFELDER-TABELLE:\n' + o.table + '\n\nSTÜCKLISTE:\n' + o.pieces + '\n\n' +
      '=== FAKTEN ZUR STELLUNG ===\n' + o.facts + '\n\n' +
      '=== ENGINE: BESTE ZÜGE FÜR ' + String(o.side).toUpperCase() + ' ===\n' +
      'Bewertung in Bauerneinheiten aus Weiß-Sicht (höher = besser für Weiß), deutsche Notation.\n' + o.engineLines + '\n\n' +
      '=== WENN DER GEGNER JETZT AM ZUG WÄRE (zeigt seine Drohung) ===\n' + o.threatLines + '\n\n' +
      '=== SCHLAGZÜGE UND SCHACHGEBOTE ===\n' +
      'Der Spieler kann: ' + o.myTactics + '\n' +
      'Der Gegner könnte (wäre er am Zug): ' + o.theirTactics + '\n\n' +
      'Legale Züge des Spielers: ' + o.legalMoves + '\n\n' +
      '=== DEINE ANTWORT ===\n' +
      'Führe den Spieler durch die sechs Fragen: ' + COACH_QUESTIONS.join(' / ') + '.'
    );
  }

  /**
   * @param {Object} o
   * @param {string} o.fen
   * @param {string} o.fenAfter
   * @param {string} o.tableBefore
   * @param {string} o.tableAfter
   * @param {string} o.piecesBefore
   * @param {string} o.piecesAfter
   * @param {string} o.sideBefore
   * @param {string} o.sideAfter
   * @param {string} o.playerMove
   * @param {string} [o.playerUci]
   * @param {string} o.legalBeforeStr
   * @param {string} o.legalAfterStr
   * @param {number|string} o.legalMax
   * @param {string} o.cpBeforeStr
   * @param {string} o.betterBlock
   * @param {string} o.task
   * @param {string} [o.situationTitle]
   * @param {string} [o.pvSanLine]
   * @param {string} [o.multiPVBlock]
   */
  function composeExplainUserContent(o) {
    o = o || {};
    var head = '';
    if (o.situationTitle) {
      head += 'ENDSPIEL-KONTEXT (Erkennung aus Material): ' + o.situationTitle + '\n\n';
    }
    head +=
      '=== ZU DEN ZAHLEN ===\n' +
      'Alles in Bauerneinheiten, Weiß-Sicht. „Nach deinem Zug“ / „nach empfohlenem Zug“ = Stellung jeweils direkt nach diesem Weiß-Zug (Schwarz kann danach am Zug sein).\n\n';

    var pvPart = '';
    if (o.pvSanLine) {
      pvPart =
        'Engine-Hauptvariante nach Wurzel (erste Züge, SAN): ' + o.pvSanLine + '\n\n';
    }

    var multi = o.multiPVBlock ? '\n\n' + o.multiPVBlock + '\n' : '';

    return (
      head +
      '=== VOR DEINEM ZUG — am Zug: ' +
      o.sideBefore +
      ' ===\n' +
      'FEN: ' +
      o.fen +
      '\n\nFELDER-TABELLE:\n' +
      o.tableBefore +
      '\n\nSTÜCKLISTE:\n' +
      o.piecesBefore +
      '\n\nLegale Züge ' +
      o.sideBefore +
      ' (Stichprobe, max. ' +
      o.legalMax +
      '): ' +
      o.legalBeforeStr +
      '\n\n' +
      pvPart +
      '=== DEIN ZUG (Weiß) ===\n' +
      'SAN: "' +
      o.playerMove +
      '"' +
      (o.playerUci ? ', UCI: "' + o.playerUci + '"' : '') +
      '\n\n' +
      '=== NACH DEINEM ZUG — am Zug: ' +
      o.sideAfter +
      ' ===\n' +
      'FEN: ' +
      o.fenAfter +
      '\n\nFELDER-TABELLE:\n' +
      o.tableAfter +
      '\n\nSTÜCKLISTE:\n' +
      o.piecesAfter +
      '\n\nLegale Züge ' +
      o.sideAfter +
      ' (Stichprobe): ' +
      o.legalAfterStr +
      '\n\n' +
      '=== ENGINE-EINORDNUNG (Weiß-Sicht) ===\n' +
      'Vor deinem Zug: ' +
      o.cpBeforeStr +
      '\n' +
      o.betterBlock +
      multi +
      '\n' +
      '=== DEINE ANALYSE (frei formuliert) ===\n' +
      o.task
    );
  }

  return {
    EXPLAIN_SYSTEM_PROMPT: EXPLAIN_SYSTEM_PROMPT,
    composeExplainUserContent: composeExplainUserContent,
    COACH_SYSTEM_PROMPT: COACH_SYSTEM_PROMPT,
    COACH_QUESTIONS: COACH_QUESTIONS,
    composeCoachUserContent: composeCoachUserContent,
  };
});
