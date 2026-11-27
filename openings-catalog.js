/**
 * Endspielgott — Eröffnungs-Katalog für den Eröffnungstrainer.
 *
 * Jede Eröffnung hat Linien; eine Linie steht für eine Antwort des Gegners.
 * `moves` ist englische SAN (chess.js), angezeigt wird deutsche Notation.
 * `ideas` erklärt Züge: Schlüssel = alle Züge bis einschließlich dieses Zugs,
 * durch Leerzeichen getrennt. Gemeinsame Anfänge werden so nur einmal erklärt.
 * Geprüft mit tests/openings-check.js (Legalität + Erklärung für jeden eigenen Zug).
 */
(function (global) {
  var OPENINGS = [
    {
      id: 'italian',
      name: 'Italienische Partie',
      icon: '🇮🇹',
      side: 'w',
      blurb: 'Schnelle Entwicklung, Läufer zielt auf f7. Die beste erste Eröffnung mit Weiß.',
      ideas: {
        'e4': 'Der Bauer besetzt das Zentrum und öffnet Dame und Läufer.',
        'e4 e5 Nf3': 'Der Springer entwickelt sich und greift sofort e5 an.',
        'e4 e5 Nf3 Nc6 Bc4': 'Der Läufer zielt auf f7, den schwächsten Punkt bei Schwarz, und macht die Rochade frei.',
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3': 'Bereitet d4 vor: Du willst ein Bauernzentrum bauen und den Läufer c5 vertreiben.',
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3': 'Deckt e4 solide. Du baust erst alles auf und stößt d4 später vor.',
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O': 'König in Sicherheit, der Turm kommt ins Spiel.',
        'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1': 'Der Turm stützt e4. Als Nächstes folgen Sbd2–f1–g3 und irgendwann d4.',
        'e4 e5 Nf3 Nc6 Bc4 Nf6 d3': 'Deckt e4 ruhig. Sg5 wäre scharf, d3 ist der solide Weg.',
        'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O': 'Erst rochieren, dann den Plan wählen.',
        'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Re1': 'Turm hinter den e-Bauern, der Springer b1 kann über d2 nach f1.',
        'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Re1 d6 c3': 'Gibt dem Läufer ein Rückzugsfeld auf c2 und bereitet d4 vor.',
        'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4': 'Nicht Sxe5? — darauf käme Dg5 mit Doppelangriff. Einfach den Springer tauschen.',
        'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O': 'Schwarz hat Zeit verloren. Du rochierst und bist in der Entwicklung vorn.',
        'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O Nf6 d3': 'Deckt e4. Danach kommt c3 und der Bauer d4 wird schwach.'
      },
      lines: [
        { id: 'piano', name: 'Schwarz spielt 3…Lc5', tag: 'Giuoco Piano',
          moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6' },
        { id: 'two-knights', name: 'Schwarz spielt 3…Sf6', tag: 'Zweispringerspiel',
          moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Re1 d6 c3' },
        { id: 'shilling', name: 'Schwarz spielt 3…Sd4', tag: 'Falle abwehren',
          moves: 'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O Nf6 d3' }
      ]
    },
    {
      id: 'spanish',
      name: 'Spanische Partie',
      icon: '🇪🇸',
      side: 'w',
      blurb: 'Druck auf den Verteidiger von e5. Die Eröffnung der Weltmeister.',
      ideas: {
        'e4': 'Zentrum besetzen, Läufer und Dame öffnen.',
        'e4 e5 Nf3': 'Entwickelt und greift e5 an.',
        'e4 e5 Nf3 Nc6 Bb5': 'Der Läufer greift den Springer an, der e5 deckt. Der Druck bleibt lange bestehen.',
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4': 'Läufer behalten. Lxc6 und Sxe5 gewinnt noch keinen Bauern, weil Dd4 ihn zurückholt.',
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O': 'e4 musst du nicht decken: Nach Sxe4 holst du den Bauern mit Te1 oder d4 zurück.',
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1': 'Jetzt ist e4 gedeckt und Lxc6 nebst Sxe5 wird eine echte Drohung.',
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3': 'Der Läufer steht jetzt auf der Diagonale nach f7.',
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3': 'Bereitet d4 vor und gibt dem Läufer das Feld c2.',
        'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3': 'Verhindert Lg4. Danach kannst du in Ruhe d4 spielen.',
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O': 'Auch hier darf Schwarz e4 nehmen — du bekommst den Bauern zurück.',
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4': 'Öffnet das Zentrum, solange der schwarze König noch in der Mitte steht.',
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6': 'Der Läufer war angegriffen. Du tauschst und verdirbst die schwarzen Bauern.',
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5': 'Bauer zurückgewonnen, der Springer d6 muss ziehen.',
        'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+': 'Damentausch: Schwarz verliert das Rochaderecht. Du hast die bessere Bauernstruktur.',
        'e4 e5 Nf3 Nc6 Bb5 d6 d4': 'Schwarz steht passiv, also sofort das Zentrum angreifen.',
        'e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3': 'Entwickelt und deckt e4.',
        'e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 Nf6 O-O': 'König in Sicherheit. Du hast mehr Raum im Zentrum.',
        'e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 Nf6 O-O Be7 Re1': 'Stützt e4 und erhöht den Druck auf e5.'
      },
      lines: [
        { id: 'closed', name: 'Schwarz spielt 3…a6', tag: 'Geschlossene Verteidigung',
          moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3' },
        { id: 'berlin', name: 'Schwarz spielt 3…Sf6', tag: 'Berliner Mauer',
          moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8' },
        { id: 'steinitz', name: 'Schwarz spielt 3…d6', tag: 'Steinitz-Verteidigung',
          moves: 'e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 Nf6 O-O Be7 Re1' }
      ]
    },
    {
      id: 'queens-gambit',
      name: 'Damengambit',
      icon: '👑',
      side: 'w',
      blurb: 'Du bietest den c-Bauern an, um das Zentrum zu erobern. Kein echtes Opfer.',
      ideas: {
        'd4': 'Besetzt das Zentrum; der Bauer ist von der Dame gedeckt.',
        'd4 d5 c4': 'Greift d5 an. Nimmt Schwarz, bekommst du das Zentrum und holst den Bauern zurück.',
        'd4 d5 c4 e6 Nc3': 'Mehr Druck auf d5.',
        'd4 d5 c4 e6 Nc3 Nf6 Bg5': 'Fesselt den Springer, der d5 verteidigt.',
        'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3': 'Öffnet den Läufer f1 und stützt d4.',
        'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3': 'Normale Entwicklung; der Springer kontrolliert e5.',
        'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4': 'Die Fesselung bleibt. Tauschen würde Schwarz nur entlasten.',
        'd4 d5 c4 dxc4 e3': 'Der Läufer f1 greift c4 an — den Bauern bekommst du sicher zurück.',
        'd4 d5 c4 dxc4 e3 Nf6 Bxc4': 'Bauer zurück, Läufer aktiv auf der Diagonale nach f7.',
        'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3': 'Entwickeln und die Rochade vorbereiten.',
        'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O': 'König sicher. Die Spannung im Zentrum bleibt bestehen.',
        'd4 d5 c4 dxc4 e3 b5 a4': 'Schwarz klammert sich an den Bauern. a4 hebelt die Kette sofort aus.',
        'd4 d5 c4 dxc4 e3 b5 a4 c6 axb5': 'Tauschen — die c-Linie und die lange Diagonale gehen auf.',
        'd4 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5 Qf3': 'Die Dame greift den Turm a8 an. Schwarz verliert mindestens eine Figur.',
        'd4 d5 c4 c6 Nf3': 'Entwickelt und wartet ab, wie Schwarz sich aufbaut.',
        'd4 d5 c4 c6 Nf3 Nf6 Nc3': 'Druck auf d5. Jetzt darf Schwarz auf c4 nehmen.',
        'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4': 'Verhindert b5 — so kann Schwarz den Bauern c4 nicht halten.',
        'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3': 'Öffnet den Läufer; c4 fällt gleich.',
        'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4': 'Bauer zurück, harmonische Aufstellung.'
      },
      lines: [
        { id: 'declined', name: 'Schwarz spielt 2…e6', tag: 'Abgelehnt',
          moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4' },
        { id: 'accepted', name: 'Schwarz spielt 2…dxc4', tag: 'Angenommen',
          moves: 'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6' },
        { id: 'greedy', name: 'Schwarz hält den Bauern fest', tag: 'Falle bestrafen',
          moves: 'd4 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5 Qf3' },
        { id: 'slav', name: 'Schwarz spielt 2…c6', tag: 'Slawisch',
          moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4' }
      ]
    },
    {
      id: 'london',
      name: 'Londoner System',
      icon: '🎩',
      side: 'w',
      blurb: 'Ein fester Aufbau gegen fast alles. Wenig Theorie, klare Pläne.',
      ideas: {
        'd4': 'Zentrum besetzen.',
        'd4 d5 Bf4': 'Der Läufer kommt heraus, bevor e3 ihn einsperrt. Das ist der Kern des Systems.',
        'd4 d5 Bf4 Nf6 e3': 'Stützt d4 und öffnet den Läufer f1.',
        'd4 d5 Bf4 Nf6 e3 c5 c3': 'Hält d4 fest: Die Bauern c3, d4, e3 bilden deine Pyramide.',
        'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2': 'Der Springer geht nach d2, damit c3 gedeckt bleibt und e4 möglich wird.',
        'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3': 'Der zweite Springer kontrolliert e5.',
        'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3': 'Nimmt Schwarz auf g3, öffnet hxg3 die h-Linie für deinen Turm.',
        'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3': 'Der Läufer zielt auf h7. Plan: Se5 und Angriff am Königsflügel.',
        'd4 Nf6 Bf4': 'Derselbe Aufbau funktioniert auch gegen Sf6.',
        'd4 Nf6 Bf4 g6 e3': 'Solide Bauernkette gegen den Läufer g7.',
        'd4 Nf6 Bf4 g6 e3 Bg7 Nf3': 'Entwickeln und e5 kontrollieren.',
        'd4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2': 'Gegen g6 steht der Läufer auf e2 besser — auf d3 würde er auf Granit beißen.',
        'd4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 h3': 'Gibt dem Läufer f4 das Rückzugsfeld h2 gegen Sh5.',
        'd4 d5 Bf4 c5 e3': 'Ruhig weiter aufbauen; dxc5 musst du nicht spielen.',
        'd4 d5 Bf4 c5 e3 Nc6 c3': 'Stützt d4 und öffnet der Dame den Weg nach b3.',
        'd4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3': 'Deckt b2 und bietet den Damentausch an — der wäre gut für dich.',
        'd4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2': 'Weicht aus und behält die Diagonale. Jetzt drohen e4 und b3.'
      },
      lines: [
        { id: 'main', name: 'Schwarz baut klassisch auf', tag: 'Hauptlinie',
          moves: 'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3' },
        { id: 'kid', name: 'Schwarz spielt …g6', tag: 'Gegen Fianchetto',
          moves: 'd4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 h3' },
        { id: 'qb6', name: 'Schwarz spielt …Db6', tag: 'Angriff auf b2',
          moves: 'd4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2' }
      ]
    },
    {
      id: 'sicilian',
      name: 'Sizilianische Verteidigung',
      icon: '🌋',
      side: 'b',
      blurb: 'Die kämpferischste Antwort auf 1.e4. Du spielst von Anfang an auf Gewinn.',
      ideas: {
        'e4 c5': 'Bekämpft d4 von der Flanke. Tauscht Weiß später auf d4, hast du einen Zentrumsbauern mehr.',
        'e4 c5 Nf3 d6': 'Kontrolliert e5 und öffnet den Läufer c8.',
        'e4 c5 Nf3 d6 d4 cxd4': 'Flankenbauer gegen Zentrumsbauer — genau dieser Tausch ist die Idee.',
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6': 'Greift e4 an und zwingt Weiß zu Sc3; damit ist c4 nicht mehr möglich.',
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6': 'Najdorf: nimmt den weißen Figuren das Feld b5 und bereitet b5 und e5 vor.',
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5': 'Vertreibt den Springer und nimmt Raum im Zentrum.',
        'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7': 'Entwickeln und rochieren. Danach kommen Le6 und Sbd7.',
        'e4 c5 c3 Nf6': 'Weiß will d4 mit Bauern stützen. Du greifst sofort e4 an, das c3 nicht mehr decken kann.',
        'e4 c5 c3 Nf6 e5 Nd5': 'Der Springer steht im Zentrum stark — c4 ist nicht möglich, weil c3 dort im Weg war.',
        'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4': 'Tauschen, bevor Weiß das Zentrum festigt.',
        'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6': 'Entwickelt mit Druck auf d4 und e5.',
        'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6': 'Greift den vorgerückten Bauern e5 an und öffnet den Läufer.',
        'e4 c5 Nc3 Nc6': 'Gegen den geschlossenen Aufbau: Kontrolle über d4.',
        'e4 c5 Nc3 Nc6 g3 g6': 'Dein Läufer kommt auf die lange Diagonale und drückt auf d4.',
        'e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7': 'Der Läufer beherrscht d4 und zielt bis b2.',
        'e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6': 'Solide. Danach e6 und Sge7 oder Tb8 mit b5.',
        'e4 c5 d4 cxd4': 'Nimm den Bauern.',
        'e4 c5 d4 cxd4 c3 dxc3': 'Das Gambit annehmen: Mit genauem Spiel bleibt der Bauer mehr.',
        'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6': 'Entwickeln und d4 kontrollieren.',
        'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6': 'Verhindert e5 und öffnet den Läufer.',
        'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6': 'Stumpft den Läufer c4 ab — f7 ist sicher.',
        'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6': 'Entwickeln. Danach Le7 und Rochade, und der Mehrbauer zählt.'
      },
      lines: [
        { id: 'najdorf', name: 'Weiß spielt offen (2.Sf3, 3.d4)', tag: 'Najdorf',
          moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7' },
        { id: 'alapin', name: 'Weiß spielt 2.c3', tag: 'Alapin',
          moves: 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6' },
        { id: 'closed', name: 'Weiß spielt 2.Sc3 und g3', tag: 'Geschlossen',
          moves: 'e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6' },
        { id: 'morra', name: 'Weiß opfert mit 2.d4 und 3.c3', tag: 'Morra-Gambit',
          moves: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6' }
      ]
    },
    {
      id: 'caro-kann',
      name: 'Caro-Kann',
      icon: '🛡️',
      side: 'b',
      blurb: 'Felsenfest gegen 1.e4 — und dein Läufer c8 kommt trotzdem ins Spiel.',
      ideas: {
        'e4 c6': 'Bereitet d5 vor. Anders als im Französischen bleibt die Diagonale des Läufers c8 offen.',
        'e4 c6 d4 d5': 'Greift e4 an. Weiß muss sich entscheiden.',
        'e4 c6 d4 d5 e5 Bf5': 'Erst den Läufer vor die Bauernkette, dann e6.',
        'e4 c6 d4 d5 e5 Bf5 Nf3 e6': 'Feste Kette. Der Läufer steht schon draußen.',
        'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5': 'Angriff auf die Basis der weißen Kette, den Bauern d4.',
        'e4 c6 d4 d5 Nc3 dxe4': 'Löst die Spannung; der Läufer bekommt gleich ein Angriffsziel.',
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5': 'Entwickelt mit Tempo — der Springer muss wegziehen.',
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6': 'Der Läufer bleibt auf seiner guten Diagonale.',
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6': 'Schafft das Fluchtfeld h7 gegen h5.',
        'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7': 'Verhindert Se5 und bereitet Sgf6 vor.',
        'e4 c6 d4 d5 exd5 cxd5': 'Symmetrisches Zentrum mit halboffener c-Linie für dich.',
        'e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6': 'Entwickelt mit Druck auf d4.',
        'e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6': 'Normale Entwicklung.',
        'e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4': 'Der Läufer kommt heraus, bevor du e6 spielst.',
        'e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3 Qd7': 'Deckt b7 und hält die Figuren zusammen.'
      },
      lines: [
        { id: 'advance', name: 'Weiß spielt 3.e5', tag: 'Vorstoßvariante',
          moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5' },
        { id: 'classical', name: 'Weiß spielt 3.Sc3', tag: 'Klassisch',
          moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7' },
        { id: 'exchange', name: 'Weiß spielt 3.exd5', tag: 'Abtausch',
          moves: 'e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3 Qd7' }
      ]
    },
    {
      id: 'kings-indian',
      name: 'Königsindisch',
      icon: '🐅',
      side: 'b',
      blurb: 'Du überlässt Weiß das Zentrum — und greifst es dann an. Für Angriffsspieler.',
      ideas: {
        'd4 Nf6': 'Flexibel: verhindert e4 und legt dich noch nicht fest.',
        'd4 Nf6 c4 g6': 'Der Läufer kommt nach g7 auf die lange Diagonale.',
        'd4 Nf6 c4 g6 Nc3 Bg7': 'Der Läufer zielt auf d4 und weit darüber hinaus.',
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6': 'Verhindert e5 und bereitet deinen eigenen Vorstoß e5 vor.',
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O': 'König sicher, bevor du im Zentrum zuschlägst.',
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5': 'Der Hebel gegen d4. dxe5 dxe5 kostet dich keinen Bauern.',
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6': 'Druck auf d4 — Weiß muss schließen oder tauschen.',
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7': 'Der Springer geht zum Königsflügel. Plan: Sd7, f5 und Bauernsturm.',
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O': 'Weiß stützt e4 mit f3; du rochierst zuerst.',
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5': 'Auch hier der Zentrumshebel.',
        'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 d5 Nh5': 'Macht den Weg für f5 frei und schaut nach f4.',
        'd4 Nf6 Bf4 g6': 'Gegen London: normal aufbauen, der Läufer f4 wird später zum Ziel.',
        'd4 Nf6 Bf4 g6 Nf3 Bg7': 'Fianchetto wie immer.',
        'd4 Nf6 Bf4 g6 Nf3 Bg7 e3 O-O': 'Rochieren.',
        'd4 Nf6 Bf4 g6 Nf3 Bg7 e3 O-O Be2 d6': 'Bereitet e5 vor.',
        'd4 Nf6 Bf4 g6 Nf3 Bg7 e3 O-O Be2 d6 h3 Nbd7': 'Unterstützt e5 — der Vorstoß kommt dann mit Tempo auf den Läufer f4.'
      },
      lines: [
        { id: 'classical', name: 'Weiß spielt Sf3 und Le2', tag: 'Klassisch',
          moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7' },
        { id: 'saemisch', name: 'Weiß spielt f3', tag: 'Sämisch',
          moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 d5 Nh5' },
        { id: 'vs-london', name: 'Weiß spielt Lf4', tag: 'Gegen London',
          moves: 'd4 Nf6 Bf4 g6 Nf3 Bg7 e3 O-O Be2 d6 h3 Nbd7' }
      ]
    },
    {
      id: 'traps',
      name: 'Fallen & Tricks',
      icon: '🪤',
      side: 'w',
      blurb: 'Kurze Linien, die Partien entscheiden — stellen, erkennen, abwehren.',
      ideas: {
        'e4': 'Zentrum besetzen.',
        'e4 e5 Nf3': 'Entwickelt und greift e5 an.',
        'e4 e5 Nf3 Nc6 Bc4': 'Der Läufer zielt auf f7.',
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5': 'Zweiter Angreifer auf f7. Schwarz muss genau antworten.',
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5': 'Nimmt den Bauern und öffnet die Diagonale wieder.',
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7': 'Das Opfer: Der Springer gabelt Dame und Turm, der König muss nehmen.',
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+': 'Schach und Angriff auf den gefesselten Springer d5 zugleich.',
        'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3': 'Dritter Angreifer auf d5. Der König steht mitten auf dem Brett.',
        'e4 e5': 'Ganz normal antworten. Spannend wird es erst mit dem nächsten weißen Zug.',
        'e4 e5 Qh5 Nc6': 'Deckt e5. Die Dame kommt zu früh heraus — bleib ruhig.',
        'e4 e5 Qh5 Nc6 Bc4 g6': 'Wehrt das Matt auf f7 ab und greift die Dame an.',
        'e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6': 'Blockt die neue Mattdrohung und entwickelt. Weiß hat nur Zeit verloren.',
        'e4 e5 Nf3 d6 Bc4': 'Entwickelt mit Blick auf f7.',
        'e4 e5 Nf3 d6 Bc4 Bg4 Nc3': 'Entwickelt weiter. Die Fesselung ist nur scheinbar gefährlich.',
        'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5': 'Der Springer zieht trotz Fesselung! Nimmt Schwarz die Dame, folgt Matt.',
        'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+': 'Schach — der König hat nur e7.',
        'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#': 'Seekadettenmatt: drei Leichtfiguren setzen matt, die Dame war der Köder.'
      },
      lines: [
        { id: 'fried-liver', name: 'Schwarz nimmt auf d5 zurück', tag: 'Fried-Liver-Angriff',
          moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3' },
        { id: 'scholars', name: 'Weiß versucht das Schäfermatt', tag: 'Abwehren', side: 'b',
          moves: 'e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6' },
        { id: 'legal', name: 'Schwarz fesselt mit …Lg4', tag: 'Seekadettenmatt',
          moves: 'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#' }
      ]
    }
  ];

  /**
   * Erklärungen für die Züge des Gegners, aus Sicht des Lernenden.
   * Schlüssel wie bei `ideas`; gilt für jede Eröffnung, in der die Zugfolge vorkommt.
   */
  var REPLIES = {
    // Offene Spiele (du hast Weiß)
    'e4 e5': 'Schwarz stellt sich im Zentrum dagegen und öffnet ebenfalls Dame und Läufer.',
    'e4 e5 Nf3 Nc6': 'Der Springer deckt e5 und entwickelt sich — die natürlichste Antwort.',
    'e4 e5 Nf3 Nc6 Bc4 Bc5': 'Schwarz spiegelt dich: Sein Läufer zielt auf f2 und kontrolliert d4.',
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6': 'Gegenangriff auf e4. Schwarz nutzt, dass dein Springer nicht mehr nach c3 kann.',
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6': 'Deckt e5 und öffnet den Läufer c8.',
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O': 'Auch Schwarz bringt den König in Sicherheit.',
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6': 'Gibt dem Läufer c5 ein Rückzugsfeld auf a7, falls du mit b4 oder d4 kommst.',
    'e4 e5 Nf3 Nc6 Bc4 Nf6': 'Zweispringerspiel: Schwarz greift sofort e4 an, statt den Läufer zu entwickeln.',
    'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7': 'Bescheidene Entwicklung: Der Läufer macht die Rochade frei und bewacht g5.',
    'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O': 'Auch Schwarz bringt den König in Sicherheit.',
    'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Re1 d6': 'Deckt e5 und lässt den Läufer c8 heraus.',
    'e4 e5 Nf3 Nc6 Bc4 Nd4': 'Eine Falle! Schwarz zieht den Springer ein zweites Mal und hofft, dass du gierig auf e5 schlägst.',
    'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4': 'Schwarz nimmt zurück. Sein Bauer auf d4 steht weit vorn, aber allein.',
    'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O Nf6': 'Schwarz entwickelt sich endlich und greift e4 an.',

    'e4 e5 Nf3 Nc6 Bb5 a6': 'Schwarz fragt den Läufer: tauschen oder zurück? Das ist die Hauptvariante.',
    'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6': 'Entwickelt sich und greift e4 an.',
    'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7': 'Schwarz nimmt e4 nicht, sondern entwickelt sich ruhig und macht die Rochade frei.',
    'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5': 'Weil e4 jetzt gedeckt ist, drohte Lxc6 mit Sxe5. Schwarz vertreibt deshalb den Läufer.',
    'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6': 'Deckt e5 fest und öffnet den Läufer c8.',
    'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O': 'Schwarz rochiert. Die Grundstellung der geschlossenen Spanischen ist erreicht.',
    'e4 e5 Nf3 Nc6 Bb5 Nf6': 'Berliner Verteidigung: Gegenangriff auf e4 statt a6.',
    'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4': 'Schwarz nimmt den Bauern. Du holst ihn dir mit d4 und Druck auf der e-Linie zurück.',
    'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6': 'Der Springer weicht zurück und greift dabei deinen Läufer b5 an.',
    'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6': 'Schwarz nimmt mit dem d-Bauern und öffnet seine Dame — er bietet den Damentausch an.',
    'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5': 'Der Springer rettet sich nach f5. Die Damen stehen sich jetzt direkt gegenüber.',
    'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8': 'Der König muss zurückschlagen und darf nicht mehr rochieren. Dafür hat Schwarz das Läuferpaar.',
    'e4 e5 Nf3 Nc6 Bb5 d6': 'Steinitz-Verteidigung: deckt e5 solide, sperrt aber den Läufer f8 ein.',
    'e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7': 'Hebt die Fesselung des Springers c6 auf.',
    'e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 Nf6': 'Entwickelt sich und greift e4 an.',
    'e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 Nf6 O-O Be7': 'Macht die Rochade frei. Schwarz steht fest, aber passiv.',

    // Fallen (offene Spiele)
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5': 'Schwarz sperrt die Läuferdiagonale nach f7 — der einzige gute Zug.',
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5': 'Der natürliche, aber falsche Zug. Richtig wäre Sa5. Jetzt kommt dein Opfer.',
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7': 'Der König muss nehmen, sonst gehen Dame oder Turm verloren.',
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6': 'Der König muss nach vorn, um den Springer d5 zu decken — sonst fällt die Figur zurück.',
    'e4 e5 Nf3 d6': 'Philidor-Verteidigung: deckt e5 mit dem Bauern, sperrt aber den Läufer f8 ein.',
    'e4 e5 Nf3 d6 Bc4 Bg4': 'Schwarz fesselt deinen Springer an die Dame. Genau darauf baut die Falle.',
    'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6': 'Ein Zug ohne Entwicklung — jetzt funktioniert der Trick.',
    'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1': 'Schwarz schnappt sich die Dame und läuft ins Matt. Besser war dxe5.',
    'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7': 'Das einzige Feld für den König.',

    // Schäfermatt abwehren (du hast Schwarz)
    'e4 e5 Qh5': 'Weiß holt die Dame viel zu früh heraus. Sie greift e5 an und schielt auf f7.',
    'e4 e5 Qh5 Nc6 Bc4': 'Jetzt droht Dxf7 matt! Dame und Läufer zielen beide auf f7.',
    'e4 e5 Qh5 Nc6 Bc4 g6 Qf3': 'Die Dame weicht aus und droht schon wieder Matt auf f7.',

    // Damenbauernspiele (du hast Weiß)
    'd4 d5': 'Schwarz besetzt ebenfalls das Zentrum und hindert dich an e4.',
    'd4 d5 c4 e6': 'Abgelehntes Damengambit: Schwarz stützt d5, sperrt aber seinen Läufer c8 ein.',
    'd4 d5 c4 e6 Nc3 Nf6': 'Entwickelt sich und deckt d5 ein weiteres Mal.',
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7': 'Hebt die Fesselung des Springers f6 auf.',
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O': 'Schwarz bringt den König in Sicherheit.',
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6': 'Schwarz fragt den Läufer: tauschen oder zurück?',
    'd4 d5 c4 dxc4': 'Angenommenes Damengambit: Schwarz nimmt den Bauern, gibt dafür aber das Zentrum auf.',
    'd4 d5 c4 dxc4 e3 Nf6': 'Entwickelt sich und kontrolliert e4. Den Bauern c4 will Schwarz gar nicht festhalten.',
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6': 'Öffnet den Läufer f8 und nimmt deinem Läufer c4 die Sicht auf f7.',
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5': 'Angriff auf dein Zentrum — der typische Hebel gegen d4.',
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6': 'Bereitet b5 vor: Dein Läufer soll weichen, der eigene nach b7.',
    'd4 d5 c4 dxc4 e3 b5': 'Schwarz klammert sich an den Bauern. Genau das wird bestraft.',
    'd4 d5 c4 dxc4 e3 b5 a4 c6': 'Stützt b5. Auf a6 käme axb5, und der a-Bauer wäre gefesselt.',
    'd4 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5': 'Schwarz schlägt zurück und öffnet damit die lange Diagonale zum Turm a8.',
    'd4 d5 c4 c6': 'Slawisch: Schwarz stützt d5, ohne den Läufer c8 einzusperren.',
    'd4 d5 c4 c6 Nf3 Nf6': 'Entwickelt sich und deckt d5.',
    'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4': 'Jetzt nimmt Schwarz doch — und droht, den Bauern mit b5 zu halten.',
    'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5': 'Der Läufer kommt heraus, bevor e6 folgt, und bewacht e4.',
    'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6': 'Öffnet den Läufer f8. Schwarz gibt den Bauern c4 zurück.',

    'd4 d5 Bf4 Nf6': 'Entwickelt sich und kontrolliert e4.',
    'd4 d5 Bf4 Nf6 e3 c5': 'Schwarz greift dein Zentrum an und macht der Dame den Weg nach b6 frei.',
    'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6': 'Mehr Druck auf d4.',
    'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6': 'Öffnet den Läufer f8.',
    'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6': 'Schwarz bietet den Tausch deines starken Läufers an.',
    'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O': 'Schwarz rochiert und überlässt dir die Entscheidung über den Läufertausch.',
    'd4 Nf6': 'Schwarz legt sich noch nicht fest und hindert dich an e4.',
    'd4 Nf6 Bf4 g6': 'Königsindischer Aufbau: Der Läufer soll nach g7 auf die lange Diagonale.',
    'd4 Nf6 Bf4 g6 e3 Bg7': 'Der Läufer zielt quer über das Brett auf d4 und b2.',
    'd4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O': 'König in Sicherheit, alles Weitere kommt danach.',
    'd4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6': 'Bereitet e5 vor — das würde deinen Läufer f4 angreifen.',
    'd4 d5 Bf4 c5': 'Schwarz greift sofort d4 an und will schnell Db6 spielen.',
    'd4 d5 Bf4 c5 e3 Nc6': 'Mehr Druck auf d4.',
    'd4 d5 Bf4 c5 e3 Nc6 c3 Qb6': 'Der wunde Punkt im Londoner: Die Dame greift b2 an, weil dein Läufer c1 verlassen hat.',
    'd4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4': 'Schwarz greift deine Dame an und hofft auf den Tausch auf b6.',

    // Sizilianisch (du hast Schwarz)
    'e4': 'Weiß besetzt das Zentrum und öffnet Dame und Läufer.',
    'e4 c5 Nf3': 'Der Springer entwickelt sich und bereitet d4 vor.',
    'e4 c5 Nf3 d6 d4': 'Weiß öffnet das Zentrum — der offene Sizilianer.',
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4': 'Der Springer nimmt zurück und steht stark im Zentrum.',
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3': 'Deckt e4 und entwickelt sich.',
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2': 'Die ruhige Variante: Weiß entwickelt sich und rochiert kurz.',
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3': 'Der Springer weicht zurück und behält d5 im Auge.',
    'e4 c5 c3': 'Alapin: Weiß will mit d4 ein volles Bauernzentrum bauen.',
    'e4 c5 c3 Nf6 e5': 'Weiß stößt vor und vertreibt deinen Springer.',
    'e4 c5 c3 Nf6 e5 Nd5 d4': 'Jetzt kommt das Zentrum, das c3 vorbereitet hat.',
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3': 'Weiß nimmt nicht sofort zurück, sondern entwickelt erst.',
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4': 'Weiß stellt das Zentrum wieder her.',
    'e4 c5 Nc3': 'Geschlossener Sizilianer: Weiß verzichtet auf d4 und baut langsam auf.',
    'e4 c5 Nc3 Nc6 g3': 'Der Läufer soll nach g2 auf die lange Diagonale.',
    'e4 c5 Nc3 Nc6 g3 g6 Bg2': 'Der Läufer drückt über e4 hinweg auf d5 und deinen Damenflügel.',
    'e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3': 'Stützt e4. Weiß plant f4 und einen Angriff am Königsflügel.',
    'e4 c5 d4': 'Weiß bietet einen Bauern an — das Morra-Gambit.',
    'e4 c5 d4 cxd4 c3': 'Das eigentliche Gambit: Weiß opfert einen Bauern für schnelle Entwicklung.',
    'e4 c5 d4 cxd4 c3 dxc3 Nxc3': 'Weiß hat einen Bauern weniger, aber offene Linien und Entwicklungsvorsprung.',
    'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3': 'Weiß entwickelt weiter und zielt auf e5.',
    'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4': 'Der Läufer zielt auf f7 — der gefährlichste Aufbau.',
    'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O': 'Weiß rochiert und will mit De2 und Td1 Druck auf der d-Linie machen.',

    // Caro-Kann (du hast Schwarz)
    'e4 c6 d4': 'Weiß nimmt sich das volle Zentrum.',
    'e4 c6 d4 d5 e5': 'Vorstoßvariante: Weiß schließt das Zentrum und gewinnt Raum.',
    'e4 c6 d4 d5 e5 Bf5 Nf3': 'Ruhige Entwicklung. Weiß baut auf seinen Raumvorteil.',
    'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2': 'Weiß macht die Rochade frei.',
    'e4 c6 d4 d5 Nc3': 'Weiß deckt e4 mit dem Springer — die klassische Variante.',
    'e4 c6 d4 d5 Nc3 dxe4 Nxe4': 'Der Springer nimmt zurück und steht zentral.',
    'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3': 'Der Springer weicht aus und greift deinen Läufer an.',
    'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4': 'Droht h5 — dann hätte dein Läufer kein Feld mehr.',
    'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3': 'Entwickelt sich und nimmt e5 unter Kontrolle.',
    'e4 c6 d4 d5 exd5': 'Abtauschvariante: Weiß löst die Spannung sofort auf.',
    'e4 c6 d4 d5 exd5 cxd5 Bd3': 'Der Läufer besetzt f5, bevor dein Läufer dorthin kann.',
    'e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3': 'Stützt d4.',
    'e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4': 'Der Läufer kommt heraus, bevor e3 ihn einsperren würde, und kontrolliert e5.',
    'e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3': 'Die Dame weicht deinem Läufer aus und greift b7 und d5 an.',

    // Königsindisch (du hast Schwarz)
    'd4': 'Weiß besetzt das Zentrum mit dem Damenbauern.',
    'd4 Nf6 c4': 'Weiß nimmt Raum und kontrolliert d5.',
    'd4 Nf6 c4 g6 Nc3': 'Bereitet e4 vor.',
    'd4 Nf6 c4 g6 Nc3 Bg7 e4': 'Weiß baut ein breites Zentrum. Du lässt es zu und greifst es später an.',
    'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3': 'Die klassische Aufstellung.',
    'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2': 'Weiß entwickelt sich ruhig und rochiert gleich.',
    'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O': 'Weiß nimmt e5 nicht: Nach dem Damentausch hätte er nichts erreicht.',
    'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5': 'Weiß schließt das Zentrum und gewinnt Raum am Damenflügel.',
    'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3': 'Sämisch-Variante: f3 stützt e4 und bereitet Le3, Dd2 und oft die lange Rochade vor.',
    'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3': 'Der Läufer deckt d4. Weiß plant Dd2 und Lh6.',
    'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 d5': 'Weiß schließt das Zentrum.',
    'd4 Nf6 Bf4': 'Londoner System: Weiß spielt seinen Aufbau, egal was du machst.',
    'd4 Nf6 Bf4 g6 Nf3': 'Ruhige Entwicklung.',
    'd4 Nf6 Bf4 g6 Nf3 Bg7 e3': 'Die feste Londoner Bauernkette: d4 ist jetzt solide gedeckt.',
    'd4 Nf6 Bf4 g6 Nf3 Bg7 e3 O-O Be2': 'Weiß macht die Rochade frei.',
    'd4 Nf6 Bf4 g6 Nf3 Bg7 e3 O-O Be2 d6 h3': 'Gibt dem Läufer f4 ein Rückzugsfeld auf h2, falls du Sh5 spielst.'
  };

  OPENINGS.forEach(function (o) {
    o.lines.forEach(function (l) {
      l.moves = l.moves.split(' ');
      l.side = l.side || o.side;
      l.key = o.id + '/' + l.id;
      // Erklärungen für die Züge des Gegners ergänzen.
      l.moves.forEach(function (_, i) {
        var mine = (i % 2 === 0) === (l.side === 'w');
        var key = l.moves.slice(0, i + 1).join(' ');
        if (!mine && !o.ideas[key] && REPLIES[key]) o.ideas[key] = REPLIES[key];
      });
    });
  });

  var api = { OPENINGS: OPENINGS, REPLIES: REPLIES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.EndspielgottOpenings = api;
})(typeof window !== 'undefined' ? window : this);
