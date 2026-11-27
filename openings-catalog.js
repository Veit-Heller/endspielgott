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

  OPENINGS.forEach(function (o) {
    o.lines.forEach(function (l) {
      l.moves = l.moves.split(' ');
      l.side = l.side || o.side;
      l.key = o.id + '/' + l.id;
    });
  });

  var api = { OPENINGS: OPENINGS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.EndspielgottOpenings = api;
})(typeof window !== 'undefined' ? window : this);
