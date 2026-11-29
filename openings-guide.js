/**
 * Endspielgott — Leitfäden zum Eröffnungstrainer: das „Warum“ hinter den Zügen.
 *
 * OPENINGS[<Eröffnungs-ID>]: goal (Ziel), plan (woran du arbeitest), watch (worauf du achtest),
 * prevent (was der Gegner will und du verhinderst), mistakes (typische Fehler).
 * LINES[<Eröffnung/Linie>]: goal (worum es in der Linie geht), next (wie es danach weitergeht).
 * Geprüft mit tests/openings-check.js: jede Eröffnung und jede Linie braucht einen Eintrag.
 */
(function (global) {
  var OPENINGS = {
    italian: {
      goal: 'Du bringst Springer und Läufer so schnell wie möglich ins Spiel, rochierst und baust dann mit c3 und d4 ein Bauernzentrum. Der Läufer auf c4 schaut die ganze Zeit auf f7 — das Feld, das bei Schwarz nur der König deckt.',
      plan: [
        'Entwicklung in fester Reihenfolge: e4, Sf3, Lc4, dann c3 und d3, dann Rochade.',
        'Mit Te1 den Bauern e4 überdecken, damit d3–d4 später ohne Risiko geht.',
        'Den Springer von b1 über d2 und f1 nach g3 führen: Von dort schaut er auf f5 und h5 am Königsflügel.',
        'Erst wenn alles steht, d4 spielen und das Zentrum öffnen — dann sind deine Figuren besser aufgestellt.'
      ],
      watch: [
        'Dein Läufer c4 ist dein wichtigstes Stück. Gib ihm mit c3 ein Rückzugsfeld (b3 oder c2), bevor Schwarz Sa5 spielt.',
        'Der Bauer e4 muss gedeckt sein, bevor du d4 spielst.',
        'h3 ist oft nützlich: Es verhindert Lg4, das deinen Springer f3 fesseln würde.'
      ],
      prevent: [
        'Schwarz will mit d5 selbst das Zentrum sprengen. Solange dein e4 gut gedeckt ist und der Läufer auf c4 steht, ist das schwer.',
        'Schwarz will deinen Läufer mit Sa5 abtauschen. Dann zieht er sich zurück, statt sich tauschen zu lassen.',
        'Fallen wie 3…Sd4: Nie den Bauern e5 schlagen, wenn danach Dg5 mit Doppelangriff kommt.'
      ],
      mistakes: [
        'Zu früh Sg5 spielen, ohne dass es etwas droht — der Springer muss dann wieder zurück.',
        'd4 spielen, bevor c3 und die Rochade erledigt sind: Dann hängt e4 oder der König steht in der Mitte.',
        'Dieselbe Figur zweimal ziehen, solange andere noch auf der Grundreihe stehen.'
      ]
    },
    spanish: {
      goal: 'Du greifst nicht direkt an, sondern den Verteidiger: Der Läufer b5 drückt auf den Springer c6, der e5 hält. Daraus entsteht dauerhafter Druck auf das schwarze Zentrum, und du baust in Ruhe c3 und d4 auf.',
      plan: [
        'Früh rochieren und mit Te1 den Bauern e4 decken — erst dann droht Lxc6 und Sxe5 wirklich.',
        'Den Läufer behalten: Auf a6 geht er nach a4, auf b5 nach b3, später nach c2.',
        'Mit c3 und d4 das Zentrum besetzen. h3 vorher verhindert die Fesselung Lg4.',
        'Der Springer b1 wandert über d2 und f1 nach g3 oder e3 zum Königsflügel.'
      ],
      watch: [
        'Der Bauer e5 ist anfangs nicht zu gewinnen: Nach Lxc6 dxc6 Sxe5 holt Schwarz ihn mit Dd4 zurück.',
        'Dein Läufer darf nicht eingesperrt werden: Nach …b5 und …c4 braucht er das Feld c2.',
        'Geduld. Spanisch gewinnt man selten in 15 Zügen, sondern durch besseren Aufbau.'
      ],
      prevent: [
        'Schwarz will mit …Sa5 und …c5 am Damenflügel Raum gewinnen. Du hältst mit d4 im Zentrum dagegen.',
        'Schwarz will deinen e4-Bauern schlagen (Berliner). Dann holst du ihn mit d4 und Druck auf der e-Linie zurück.',
        '…Lg4 würde den Springer f3 fesseln und d4 schwächen — deshalb h3.'
      ],
      mistakes: [
        'Zu früh auf e5 schlagen und den Bauern nach Dd4 wieder verlieren.',
        'Den Läufer gegen den Springer tauschen, ohne etwas dafür zu bekommen.',
        'd4 ohne c3 spielen: Dann fällt das Zentrum nach …exd4 auseinander.'
      ]
    },
    'queens-gambit': {
      goal: 'Du bietest den c-Bauern an, um den schwarzen d-Bauern aus dem Zentrum zu locken. Danach willst du e4 spielen und mit zwei Bauern nebeneinander das Zentrum beherrschen. Den Bauern bekommst du praktisch immer zurück.',
      plan: [
        'Druck auf d5 aufbauen: Sc3, dann Lg5 (fesselt den Verteidiger f6).',
        'Erst den Läufer c1 herausbringen, dann e3 — sonst sperrst du ihn selbst ein.',
        'Nimmt Schwarz auf c4, holst du den Bauern mit e3 und Lxc4 zurück.',
        'Später Tc1 und Druck auf der c-Linie, oder e4, wenn es sicher geht.'
      ],
      watch: [
        'Jage dem Bauern c4 nicht hinterher — entwickle dich, er kommt von selbst zurück.',
        'Hält Schwarz ihn mit …b5 fest, hebelst du mit a4. Danach wird die Diagonale nach a8 gefährlich für ihn.',
        'Dein d4 muss gedeckt bleiben, wenn Schwarz mit …c5 angreift.'
      ],
      prevent: [
        'Schwarz will mit …c5 oder …e5 dein Zentrum auflösen. Stell deine Figuren so, dass du nach dem Tausch aktiv stehst.',
        'Schwarz will seinen eingesperrten Läufer c8 befreien (…b6 und …Lb7 oder …dxc4 und …b5). Halte den Druck auf d5 aufrecht.',
        'In der Slawischen Verteidigung droht …dxc4 und …b5 — deshalb a4.'
      ],
      mistakes: [
        'e3 spielen, bevor der Läufer c1 draußen ist.',
        'Den Bauern c4 mit der Dame zurückholen und sich dabei jagen lassen.',
        'Zu früh auf d5 tauschen und Schwarz damit den Läufer c8 befreien, ohne einen Plan dafür zu haben.'
      ]
    },
    london: {
      goal: 'Du spielst fast unabhängig vom Gegner denselben Aufbau: d4, Lf4, e3, c3, Sf3, Sbd2, Ld3. Das ergibt eine feste Bauernpyramide und einen aktiven Läufer außerhalb der Kette. Wenig auswendig lernen, viel verstehen.',
      plan: [
        'Den Läufer nach f4 bringen, bevor du e3 spielst — das ist der ganze Witz des Systems.',
        'Die Pyramide c3–d4–e3 bauen, dann Sbd2, Sf3, Ld3 und rochieren.',
        'Den Springer nach e5 stellen und mit f4 oder Df3 am Königsflügel angreifen.',
        'Wenn Schwarz …Ld6 anbietet: Lg3 spielen, damit nach dem Tausch die h-Linie für deinen Turm aufgeht.'
      ],
      watch: [
        'Der Bauer b2 ist dein wunder Punkt, weil der Läufer c1 verlassen hat. Auf …Db6 antwortest du mit Db3.',
        'Dein Läufer f4 braucht ein Rückzugsfeld: h3 gibt ihm h2, falls …Sh5 kommt.',
        'Gegen …g6 ist dein Angriff auf h7 stumpf. Dann spielst du ruhig mit Le2 und h3.'
      ],
      prevent: [
        'Schwarz will mit …c5 und …Db6 Druck auf b2 und d4 machen. c3 und Db3 halten alles zusammen.',
        'Schwarz will deinen Läufer mit …Sh5 oder …Ld6 abtauschen. Gib ihn nicht ohne Gegenwert her.',
        'Schwarz will mit …e5 das Zentrum öffnen. Dein Springer auf e5 oder der Läufer f4 verhindern das.'
      ],
      mistakes: [
        'e3 vor Lf4 spielen — dann ist der Läufer eingesperrt und es ist kein Londoner mehr.',
        'Auf …Db6 mit b3 antworten: Das schwächt c3 und die lange Diagonale.',
        'Stur denselben Aufbau spielen, obwohl Schwarz etwas Konkretes droht.'
      ]
    },
    sicilian: {
      goal: 'Du spielst nicht auf Ausgleich, sondern auf Ungleichgewicht. Mit c5 bekämpfst du d4 von der Flanke: Tauscht Weiß auf d4, hast du zwei Zentrumsbauern gegen einen und die halboffene c-Linie. Dafür hat Weiß Raum und schnellere Entwicklung.',
      plan: [
        'Nach …cxd4 gehört dir die halboffene c-Linie: Turm nach c8, Druck auf c3 und c2.',
        'Mit …a6 das Feld b5 kontrollieren und …b5 vorbereiten, danach …Lb7 mit Druck auf e4.',
        'Im Zentrum …e5 oder …e6 spielen und den Befreiungszug …d5 vorbereiten.',
        'Am Damenflügel angreifen, während Weiß am Königsflügel kommt — wer schneller ist, gewinnt.'
      ],
      watch: [
        'Du bist in der Entwicklung hinten. Mach keine unnötigen Bauernzüge, bevor der König sicher steht.',
        'Das Feld d5 ist nach …e5 ein Loch. Halte es mit Sf6, Le6 und notfalls …Sbd7–b6 unter Kontrolle.',
        'Opfer auf e6, d5 und b5 sind das Markenzeichen von Weiß. Rechne dort immer nach.'
      ],
      prevent: [
        'Weiß will mit f4–f5 oder g4–g5 deinen Königsflügel überrennen. Dein Gegenspiel am Damenflügel muss rechtzeitig kommen.',
        'Weiß will einen Springer auf d5 einpflanzen. Tausche ihn ab oder decke das Feld.',
        'Gegen Nebenvarianten (c3, Morra, geschlossen) will Weiß dich aus deinem Wissen holen. Dort reicht gesunde Entwicklung.'
      ],
      mistakes: [
        'Den Bauern b2 oder e4 schnappen, während der eigene König noch in der Mitte steht.',
        'Zu früh …d5 spielen, wenn Weiß danach mit e5 Raum gewinnt.',
        'Passiv abwarten. Sizilianisch ohne Gegenspiel verliert langsam.'
      ]
    },
    'caro-kann': {
      goal: 'Du willst mit …d5 im Zentrum Fuß fassen, ohne deinen Läufer c8 einzusperren. Deshalb bereitet c6 den Vorstoß vor (statt e6 wie im Französischen). Du bekommst eine feste Stellung ohne Schwächen.',
      plan: [
        'Erst den Läufer c8 nach f5 oder g4 bringen, dann …e6 spielen — niemals umgekehrt.',
        'Danach …Sd7, …Sgf6, …Le7 und Rochade: alles solide hinter der Bauernkette.',
        'Gegen das Vorstoßzentrum (e5) mit …c5 die Basis d4 angreifen.',
        'Im Endspiel ist deine Bauernstruktur oft die bessere. Tausche gern ab.'
      ],
      watch: [
        'Dein Läufer auf f5/g6 kann gejagt werden (Sg3, h4–h5). Mit …h6 hat er immer das Feld h7.',
        'In der Vorstoßvariante hast du weniger Raum. Ohne …c5 erstickst du.',
        'Entwickle den Königsflügel zügig — Caro-Kann ist solide, aber nicht schnell.'
      ],
      prevent: [
        'Weiß will mit h4–h5 deinen Läufer fangen: …h6 rechtzeitig.',
        'Weiß will mit Raumvorteil am Königsflügel angreifen. Dein Gegenspiel kommt über …c5 und die c-Linie.',
        'In der Abtauschvariante zielt Weiß mit Ld3 und Db3 auf b7 und d5. Decke mit …Dd7 oder …Dc8.'
      ],
      mistakes: [
        '…e6 spielen, solange der Läufer noch auf c8 steht.',
        'Auf h4 nicht reagieren und den Läufer nach h5 verlieren.',
        'Zu lange auf …c5 verzichten und sich einschnüren lassen.'
      ]
    },
    'kings-indian': {
      goal: 'Du lässt Weiß ein großes Bauernzentrum bauen und greifst es dann an. Dein Läufer g7 ist die wichtigste Figur: Er zielt quer über das Brett. Nach …e5 und d5 von Weiß wird das Zentrum geschlossen — dann stürmst du mit den Bauern am Königsflügel.',
      plan: [
        'Feste Reihenfolge: …Sf6, …g6, …Lg7, …d6, Rochade. Erst danach das Zentrum angreifen.',
        'Mit …e5 das weiße Zentrum herausfordern.',
        'Schließt Weiß mit d5: Springer weg von f6 (nach e8, d7 oder h5) und …f5 spielen.',
        'Dann rollt der Angriff: …f4, …g5, …g4 gegen den weißen König.'
      ],
      watch: [
        'Du hast wenig Raum. Deine Figuren brauchen gute Felder — plane die Springerwege im Voraus.',
        'Am Damenflügel ist Weiß schneller (c5, b4). Dein Angriff am Königsflügel muss früher durchschlagen.',
        'Tausche den Läufer g7 nicht leichtfertig. Er ist dein Angreifer und der Schutz deines Königs.'
      ],
      prevent: [
        'Weiß will mit c5 am Damenflügel durchbrechen und auf der c-Linie eindringen. Verzögere es, aber verteidige dort nicht passiv.',
        'Weiß will mit Le3, Dd2 und Lh6 deinen Läufer g7 tauschen (Sämisch). Halte dagegen oder weiche aus.',
        'Nimmt Weiß auf e5, kommt es oft zum Damentausch. Das ist harmlos für dich.'
      ],
      mistakes: [
        '…e5 spielen, bevor du rochiert hast.',
        'Nach d5 den Springer auf f6 stehen lassen — dann kommt …f5 nie.',
        'Am Damenflügel Züge verschwenden, statt am Königsflügel anzugreifen.'
      ]
    },
    'vs-italian': {
      goal: 'Du stellst dich genauso gesund auf wie Weiß: Springer nach c6 und f6, Läufer nach c5, kurze Rochade. Dein Ziel ist voller Ausgleich — und der Befreiungszug …d5, sobald er geht. Wer ihn durchsetzt, steht mit Schwarz meist bequem.',
      plan: [
        'Mit …Lc5 das Feld d4 kontrollieren und auf f2 zielen.',
        'Mit …Sf6 den Bauern e4 angreifen, damit Weiß nicht in Ruhe d4 spielen kann.',
        'Dem Läufer mit …a6 das Rückzugsfeld a7 geben.',
        'Rochieren, dann …Te8 oder …Le6 und auf den richtigen Moment für …d5 warten.'
      ],
      watch: [
        'Der Punkt f7: Läufer c4 plus Springer g5 oder Dame können dort einschlagen. Rochiere rechtzeitig.',
        'Wenn Weiß d4 spielt und dein Läufer angegriffen ist: nie passiv zurück, sondern mit Schach nach b4.',
        'Fesselungen mit Lg5: Antworte mit …h6 und, wenn nötig, …g5 — aber nur, wenn du noch nicht kurz rochiert hast oder es sicher ist.'
      ],
      prevent: [
        'Weiß will das Zentrum c3 plus d4 aufbauen und mit e5 deine Figuren verjagen. Du triffst es mit …d5.',
        'Weiß will deinen Läufer mit b4 und a4–a5 einsperren. Deshalb …a6.',
        'Gambits (Evans) wollen dich aus der Entwicklung bringen. Im Zweifel ablehnen und gesund weiterspielen.'
      ],
      mistakes: [
        'Auf d4 mit dem Läufer nach b6 zurückgehen und nach d5/e5 überrollt werden.',
        'Mit dem Springer von c6 wegziehen und e5 ungedeckt lassen.',
        'Geschenkte Bauern annehmen, ohne die Folgen zu kennen.'
      ]
    },
    'vs-spanish': {
      goal: 'Weiß macht langfristigen Druck auf e5. Du vertreibst zuerst den Läufer (…a6, …b5), hältst e5 mit …d6 fest und holst dir dann am Damenflügel Raum mit …Sa5 und …c5. Deine Stellung ist eng, aber sehr stabil.',
      plan: [
        'Den Läufer befragen: …a6, und im richtigen Moment …b5.',
        '…Sf6, …Le7 und Rochade — erst die Entwicklung, dann die Aktion.',
        'e5 mit …d6 decken und den Punkt halten. Er ist der Anker deiner Stellung.',
        'Mit …Sa5 und …c5 am Damenflügel expandieren und auf d4 drücken.'
      ],
      watch: [
        'Der Moment für …b5: Sobald Weiß e4 gedeckt hat (Te1), droht Lxc6 und Sxe5 wirklich.',
        'Nach Lxc6 immer mit dem d-Bauern zurücknehmen — das öffnet deine Figuren.',
        'Dein Springer auf a5 steht am Rand. Bring ihn über c6 oder c4 zurück ins Spiel.'
      ],
      prevent: [
        'Weiß will c3 und d4 spielen und dein Zentrum knacken. Halte e5 und antworte mit …c5.',
        'Weiß will seinen Springer über d2–f1–g3 nach f5 bringen. Dort stört er gewaltig — kontrolliere f5 mit …g6 oder dem Läufer.',
        'In der Abtauschvariante will Weiß Damen tauschen und mit der Bauernmehrheit am Königsflügel gewinnen. Behalte deine Läufer und halte die Stellung offen.'
      ],
      mistakes: [
        'Den Bauern e4 schlagen, ohne die Folgen auf der e-Linie zu kennen.',
        '…b5 vergessen und e5 verlieren.',
        'Nach Lxc6 mit dem b-Bauern nehmen und die Dame eingesperrt lassen.'
      ]
    },
    'vs-queens-gambit': {
      goal: 'Du hältst den Punkt d5 mit …e6 fest und entwickelst dich solide dahinter. Deine Stellung hat ein einziges Problem: den Läufer c8, der hinter e6 eingesperrt ist. Fast jeder deiner Pläne dreht sich darum, ihn ins Spiel zu bringen.',
      plan: [
        'Solide Entwicklung: …Sf6, …Le7, Rochade.',
        'Den Läufer befreien: über …b6 und …Lb7, oder nach cxd5 exd5 über die offene Diagonale.',
        'Im richtigen Moment …c5 spielen und das weiße Zentrum angreifen.',
        'Figuren tauschen entlastet dich, weil du weniger Raum hast.'
      ],
      watch: [
        'Die Fesselung Lg5: sofort mit …Le7 aufheben, damit auf d5 nichts passiert.',
        'Schlage nicht zu früh auf c4 — du gibst das Zentrum auf und Weiß bekommt e4.',
        '…h6 ist fast immer nützlich: Es fragt den Läufer und gibt dem König Luft.'
      ],
      prevent: [
        'Weiß will e4 durchsetzen und das Zentrum übernehmen. Dein d5 und der Springer f6 halten das Feld.',
        'In der Abtauschvariante plant Weiß den Minoritätsangriff b4–b5, um dir auf c6 eine Schwäche zu machen. Dein Gegenspiel liegt am Königsflügel (…Se4, …f5).',
        'Weiß will Druck auf der c-Linie. Halte c7/c6 gedeckt oder löse mit …c5 auf.'
      ],
      mistakes: [
        'Den Läufer c8 für immer vergessen und mit einer Figur weniger spielen.',
        '…c5 spielen, solange d5 nicht ausreichend gedeckt ist.',
        'Den Bauern c4 nehmen und mit …b5 festhalten wollen.'
      ]
    },
    'vs-london': {
      goal: 'Der Londoner Läufer verlässt c1 — und damit ist b2 ungedeckt. Du greifst mit …c5 das Zentrum an und stellst die Dame nach b6. Weiß muss reagieren, statt seinen Lieblingsaufbau in Ruhe aufzustellen.',
      plan: [
        '…d5 und …c5: sofort Druck auf d4.',
        '…Sc6 und …Db6: Angriff auf b2 und d4 zugleich.',
        'Deckt Weiß mit Db3, gewinnst du mit …c4 Raum und Zeit.',
        'Deinen Läufer c8 nach f5 bringen, bevor du …e6 spielst.'
      ],
      watch: [
        'Schlage b2 nur, wenn die Dame danach wieder herauskommt. Nach Sb5 oder Tb1 kann sie gefangen werden.',
        'Nach …c4 ist dein Bauer d5 rückständig. Weiß will mit e4 oder b3 hebeln — sei darauf vorbereitet.',
        'Nach dem Damentausch auf b6 mit dem a-Bauern zurücknehmen: offene a-Linie für deinen Turm.'
      ],
      prevent: [
        'Weiß will in Ruhe Sf3, Sbd2, Ld3 und Se5 aufbauen und am Königsflügel angreifen. Dein früher Druck lässt ihm dafür keine Zeit.',
        'Weiß will mit e4 das Zentrum sprengen, sobald du …c4 gespielt hast. Kontrolliere e4 mit Sf6 und Lf5.',
        'Weiß will deinen Läufer f5 mit Sh4 abtauschen. Halte ihm mit …h6 das Feld h7 frei oder weiche nach g6 aus.'
      ],
      mistakes: [
        'Passiv mitspielen und Weiß seinen Aufbau schenken.',
        'Gierig auf b2 schlagen und die Dame verlieren.',
        '…e6 spielen, bevor der Läufer c8 draußen ist.'
      ]
    },
    traps: {
      goal: 'Fallen entscheiden Partien unter Vereinsspielern in den ersten zehn Zügen. Hier lernst du drei Muster: eine, die du selbst stellst, eine, die du bestrafst, und eine, die du abwehrst. Das Muster zu erkennen ist wichtiger als die genaue Zugfolge.',
      plan: [
        'Den Schwachpunkt f7 (bei Weiß f2) kennen: Nur der König deckt ihn.',
        'Auf ungedeckte Figuren und gefesselte Figuren achten — dort entstehen fast alle Tricks.',
        'Bei jedem Opfer drei Züge weit rechnen: Was passiert nach jedem Schlagen?'
      ],
      watch: [
        'Eine Falle ist nur gut, wenn dein Zug auch ohne Fehler des Gegners gesund ist.',
        'Eine frühe Dame des Gegners ist ein Angriffsziel: Entwickle dich mit Tempo gegen sie.',
        'Eine Fesselung ist nur so stark wie die Figur dahinter. Kann der gefesselte Springer mit einer Drohung wegziehen?'
      ],
      prevent: [
        'Schäfermatt: Dame und Läufer zielen auf f7. Mit …g6 und …Sf6 ist alles gedeckt.',
        'Fried Liver: Nach Sg5 und exd5 nicht mit dem Springer auf d5 zurücknehmen.',
        'Seekadettenmatt: Nimm nie eine Dame, ohne zu prüfen, was auf f7 passiert.'
      ],
      mistakes: [
        'Auf eine Falle hoffen und dafür einen schlechten Zug spielen.',
        'Material schnappen, ohne zu fragen: Warum gibt er mir das?',
        'Bei einem Schach in Panik geraten statt alle Königszüge zu prüfen.'
      ]
    }
  };

  var LINES = {
    'italian/piano': {
      goal: 'Schwarz spiegelt dich mit Lc5. Du baust mit c3 und d3 leise auf, rochierst und bereitest d4 so lange vor, bis es mit voller Wirkung kommt.',
      next: 'Führe den Springer b1 über d2 und f1 nach g3. Spiel h3 gegen Lg4, zieh den Läufer bei Bedarf nach b3 zurück — und stoße dann d4.'
    },
    'italian/two-knights': {
      goal: 'Schwarz greift sofort e4 an. Du deckst ruhig mit d3 und spielst denselben Aufbau wie gegen Lc5 — nur dass der schwarze Läufer passiver auf e7 steht.',
      next: 'Sbd2–f1–g3, Läufer nach b3, dann d4. Der schwarze Läufer e7 macht keinen Druck, also hast du Zeit.'
    },
    'italian/shilling': {
      goal: 'Schwarz stellt mit Sd4 eine Falle: Schlägst du gierig e5, kommt Dg5 mit Doppelangriff auf Springer und g2. Du tauschst einfach den Springer und hast Entwicklungsvorsprung.',
      next: 'Spiel c3: Der Bauer d4 wird angegriffen und fällt oft. Du bist zwei Züge voraus — öffne das Zentrum.'
    },
    'spanish/closed': {
      goal: 'Die Hauptlinie. Schwarz vertreibt deinen Läufer nach b3 und hält e5 fest. Du bereitest mit c3 und h3 in aller Ruhe d4 vor.',
      next: 'Jetzt d4. Danach Sbd2–f1–g3. Auf …Sa5 geht der Läufer nach c2 und bleibt dir erhalten.'
    },
    'spanish/berlin': {
      goal: 'Schwarz schlägt e4 und steuert ein damenloses Endspiel an. Du holst den Bauern zurück und nimmst Schwarz die Rochade.',
      next: 'Du hast die gesündere Bauernstruktur: vier gegen drei am Königsflügel. Spiel Sc3, h3 und Td1, bring den König nach vorn — der e-Bauer ist dein Gewinnplan. Schwarz hat dafür das Läuferpaar.'
    },
    'spanish/steinitz': {
      goal: 'Schwarz deckt e5 passiv mit d6. Du besetzt sofort das Zentrum mit d4 und entwickelst dich ungestört.',
      next: 'Du hast Raumvorteil. Halte die Spannung im Zentrum, spiel h3 und Lg5 oder tausche auf c6 und e5, wenn es einen Bauern gewinnt.'
    },
    'queens-gambit/declined': {
      goal: 'Schwarz stützt d5 mit e6. Du erhöhst den Druck mit Sc3 und Lg5 und entwickelst dich harmonisch dahinter.',
      next: 'Stell den Turm nach c1 und den Läufer nach d3, rochiere. Dann wählst du: auf d5 tauschen und am Damenflügel spielen, oder e4 vorbereiten.'
    },
    'queens-gambit/accepted': {
      goal: 'Schwarz nimmt den Bauern. Du jagst ihm nicht hinterher, sondern spielst e3 und holst ihn mit dem Läufer zurück — gratis entwickelt.',
      next: 'Spiel De2 und Td1, dann e4. Auf …b5 zieht der Läufer nach b3 oder d3 zurück. Du hast das Zentrum.'
    },
    'queens-gambit/greedy': {
      goal: 'Schwarz will den Bauern mit b5 behalten. Du hebelst mit a4 die Bauernkette auf und triffst den Turm auf a8.',
      next: 'Die Dame greift a8 an. Schwarz kann den Turm nur mit Figurenverlust retten. Nimm das Material und entwickle dich dann ruhig zu Ende.'
    },
    'queens-gambit/slav': {
      goal: 'Schwarz stützt d5 mit c6 und hält den Läufer c8 frei. Nimmt er auf c4, verhinderst du …b5 mit a4 und holst den Bauern zurück.',
      next: 'Rochiere und spiel De2, dann e4. Schwarz hat seinen Läufer draußen, du hast das Zentrum.'
    },
    'london/main': {
      goal: 'Dein Standardaufbau gegen klassisches Schwarzspiel. Schwarz bietet mit Ld6 den Läufertausch an — du lässt ihn auf g3 tauschen, damit die h-Linie aufgeht.',
      next: 'Rochiere, stell den Springer nach e5 und spiel f4. Nimmt Schwarz auf g3, schlägst du mit dem h-Bauern und dein Turm schaut auf h7.'
    },
    'london/kid': {
      goal: 'Schwarz spielt g6: Dein Angriff auf h7 trifft auf Granit. Du baust dich deshalb bescheiden mit Le2 und h3 auf und spielst auf Raum.',
      next: 'Rochiere, spiel c4 oder c3 und halte das Zentrum. Kommt …e5, tauschst du auf e5 oder ziehst den Läufer nach h2.'
    },
    'london/qb6': {
      goal: 'Schwarz greift sofort b2 an. Du deckst mit Db3 und weichst nach …c4 mit der Dame nach c2 aus.',
      next: 'Der schwarze Bauer c4 hat den Druck von d4 genommen. Jetzt hebelst du mit e4 oder b3 — beides öffnet die Stellung zu deinen Gunsten. Achtung: …Lf5 nicht mit der Dame schlagen, sonst fällt b2 und der Turm a1.'
    },
    'sicilian/najdorf': {
      goal: 'Weiß öffnet das Zentrum mit d4. Du kontrollierst mit …a6 das Feld b5 und gewinnst mit …e5 Raum — der Springer d4 muss weichen.',
      next: 'Rochiere, spiel …Le6 und …Sbd7. Halte d5 unter Kontrolle und bereite …b5 mit …Lb7 vor. Dein Befreiungszug ist …d5.'
    },
    'sicilian/alapin': {
      goal: 'Weiß will mit c3 und d4 ein volles Zentrum. Du greifst sofort e4 an und stellst den Springer nach d5, wo er nicht zu vertreiben ist.',
      next: 'Weiß hat einen Einzelbauern auf d4. Blockiere ihn, entwickle dich mit …e6 und …Le7, und tausche Figuren — im Endspiel wird d4 schwach.'
    },
    'sicilian/closed': {
      goal: 'Weiß verzichtet auf d4. Du baust dich spiegelbildlich mit g6 und Lg7 auf und beherrschst das Feld d4.',
      next: 'Spiel …Tb8 und …b5–b4: Dein Angriff läuft am Damenflügel, der weiße am Königsflügel. Mit …e6 und …Sge7 steht dein König sicher.'
    },
    'sicilian/morra': {
      goal: 'Weiß opfert einen Bauern für schnelle Entwicklung. Du nimmst ihn und baust dich mit d6 und e6 so auf, dass auf f7 und e6 nichts einschlägt.',
      next: 'Spiel …Le7 und rochiere. Dann …a6 und …b5. Wenn du die nächsten Züge überstehst, bist du einfach einen Bauern vorn.'
    },
    'caro-kann/advance': {
      goal: 'Weiß schließt das Zentrum mit e5. Du bringst erst den Läufer nach f5, spielst dann e6 und greifst mit c5 die Basis der Bauernkette an.',
      next: 'Spiel …Sc6 und …Db6 mit Druck auf d4 und b2. Der Springer g8 geht über e7 nach f5 oder c6.'
    },
    'caro-kann/classical': {
      goal: 'Weiß tauscht im Zentrum. Du entwickelst den Läufer mit Tempo nach f5 und rettest ihn vor h4–h5 mit …h6.',
      next: 'Spiel …Sgf6, …e6 und …Le7, dann rochierst du. Deine Stellung hat keine Schwäche; Weiß muss etwas zeigen.'
    },
    'caro-kann/exchange': {
      goal: 'Weiß tauscht früh auf d5. Du entwickelst dich natürlich und bringst den Läufer nach g4, bevor …e6 ihn einsperrt.',
      next: 'Nach …Dd7 ist b7 gedeckt. Spiel …e6, …Ld6 und rochiere. Langfristig hast du den Minoritätsangriff …b5–b4.'
    },
    'kings-indian/classical': {
      goal: 'Die Hauptlinie. Nach …e5 und …Sc6 schließt Weiß mit d5 das Zentrum — und dein Springer geht nach e7, um den Königsflügel zu verstärken.',
      next: 'Jetzt beginnt das Wettrennen: Springer von f6 weg (nach d7 oder e8), dann …f5, …f4, …g5. Weiß spielt c5 am Damenflügel. Dein Ziel ist der König.'
    },
    'kings-indian/saemisch': {
      goal: 'Weiß stützt e4 mit f3 und will Le3, Dd2 und oft die lange Rochade. Du schlägst mit …e5 im Zentrum zu und stellst nach d5 den Springer nach h5.',
      next: 'Spiel …f5. Der Springer h5 schaut nach f4. Rochiert Weiß lang, öffnest du mit …a6 und …b5 Linien gegen seinen König.'
    },
    'kings-indian/vs-london': {
      goal: 'Weiß spielt den Londoner Aufbau. Du stellst dich normal auf und bereitest mit …d6 und …Sbd7 den Vorstoß …e5 vor — mit Angriff auf den Läufer f4.',
      next: 'Spiel …De8 und dann …e5. Der Läufer muss nach h2, und du hast das Zentrum. Alternativ …c5 mit Druck auf d4.'
    },
    'vs-italian/piano': {
      goal: 'Weiß baut langsam auf. Du machst dasselbe: Figuren heraus, e5 decken, dem Läufer mit …a6 und …La7 ein sicheres Zuhause geben.',
      next: 'Rochiere und spiel …h6 gegen Lg5. Dann …Te8 und …Le6. Sobald Weiß nachlässt, kommt …d5.'
    },
    'vs-italian/center': {
      goal: 'Weiß stößt sofort d4 vor und will dich mit d5 und e5 überrennen. Du antwortest genau: nehmen, Schach auf b4, tauschen — und dann der Gegenschlag …d5.',
      next: 'Nach exd5 nimmst du mit dem Springer zurück. Weiß hat einen Einzelbauern auf d4: Blockiere ihn mit einem Springer auf d5, rochiere und tausche Figuren.'
    },
    'vs-italian/evans': {
      goal: 'Weiß opfert den b-Bauern für Tempo. Du lehnst ab, behältst deinen Läufer auf der Diagonale und achtest darauf, dass er nicht mit a5 gefangen wird.',
      next: 'Spiel …d6 und rochiere. Auf Sd5 tauschst du den Springer. Die weißen Bauern am Damenflügel sind vorgerückt und später Angriffsziele.'
    },
    'vs-spanish/closed': {
      goal: 'Die Hauptlinie aus schwarzer Sicht: Läufer vertreiben, e5 halten, rochieren — und dann mit …Sa5 und …c5 am Damenflügel Raum nehmen.',
      next: 'Auf d4 spielst du …Dc7 und hältst e5. Dann …Ld7 und …Tac8. Der Springer kommt über c6 zurück. Halte den Punkt e5.'
    },
    'vs-spanish/exchange': {
      goal: 'Weiß tauscht auf c6, um dir Doppelbauern zu geben. Du nimmst mit dem d-Bauern, deckst e5 mit …f6 und bekommst das Läuferpaar.',
      next: 'Nach Sb3 tauschst du die Damen und spielst …Ld7 und lange Rochade. Halte die Stellung offen für deine Läufer und vermeide ein reines Bauernendspiel.'
    },
    'vs-spanish/exchange-greedy': {
      goal: 'Weiß schlägt sofort auf e5. Das ist der Grund, warum 3…a6 geht: Mit …Dd4 holst du den Bauern per Doppelangriff zurück.',
      next: 'Die Damen sind getauscht, der weiße König steht auf e2. Du hast das Läuferpaar: Spiel …Lf5 oder …Lg4, rochiere lang und stell die Türme auf die offenen Linien.'
    },
    'vs-queens-gambit/tartakower': {
      goal: 'Weiß fesselt mit Lg5. Du hebst die Fesselung auf, rochierst, fragst den Läufer mit …h6 — und löst mit …b6 dein Läuferproblem.',
      next: 'Spiel …Lb7 und …Sbd7, dann …c5. Nimmt Weiß auf d5, schlägst du so zurück, dass der Läufer b7 offen bleibt oder d5 fest gestützt ist.'
    },
    'vs-queens-gambit/exchange': {
      goal: 'Weiß tauscht auf d5. Gut für dich: Die Diagonale deines Läufers c8 ist offen. Du sicherst d5 mit …c6 und entwickelst dich.',
      next: 'Rochiere, spiel …Te8 und führe den Springer von d7 über f8 nach g6 oder e6. Gegen b4–b5 spielst du am Königsflügel mit …Se4.'
    },
    'vs-queens-gambit/bf4': {
      goal: 'Weiß stellt den Läufer nach f4 statt g5. Dort macht er keinen Druck auf d5 — also kannst du sofort mit …c5 das Zentrum angreifen.',
      next: 'Spiel …Sc6 und entwickle den Läufer c8 über …dxc4 und …b6 oder direkt. Du stehst frei und hast kein Problem mehr.'
    },
    'vs-london/qb6': {
      goal: 'Die Kernidee gegen London: …c5, …Sc6, …Db6 mit Angriff auf b2. Nach Db3 gewinnst du mit …c4 Raum, und …Lf5 ist ein Trick, der die Dame noch einmal jagt.',
      next: 'Spiel …e6, …Le7 und rochiere. Am Damenflügel rollt …b5–b4. Pass auf e4 auf: Deine Figuren f6 und f5 kontrollieren das Feld.'
    },
    'vs-london/nf3-first': {
      goal: 'Weiß spielt erst Sf3 und dann den Londoner Aufbau. Dein Rezept bleibt gleich — und nach dem Damentausch auf b6 hast du die offene a-Linie.',
      next: 'Spiel …b5 und …b4: Du öffnest den Damenflügel, wo dein Turm schon steht. Der Doppelbauer ist hier eine Stärke, keine Schwäche.'
    },
    'vs-london/qc1': {
      goal: 'Weiß deckt b2 passiv mit Dc1. Du hast damit schon etwas erreicht: Seine Dame steht schlecht. Jetzt entwickelst du dich aktiv.',
      next: 'Spiel …e6, …Le7 und rochiere. Dann …Tc8 und …cxd4 mit Druck auf der c-Linie. Auf Sh4 weicht der Läufer nach g6 oder e4 aus.'
    },
    'traps/fried-liver': {
      goal: 'Schwarz nimmt nach Sg5 und exd5 falsch mit dem Springer zurück. Du opferst auf f7 und holst den König mitten aufs Brett.',
      next: 'Der Springer d5 ist dreimal angegriffen und gefesselt. Spiel d4 und rochiere — alle deine Figuren kommen mit Tempo, der König auf e6 überlebt das selten.'
    },
    'traps/scholars': {
      goal: 'Weiß versucht das Schäfermatt mit Dame und Läufer auf f7. Du deckst alles in Ruhe und entwickelst dich dabei.',
      next: 'Die weiße Dame steht deinen eigenen Figuren im Weg. Spiel …Lg7 und rochiere, dann …Sd4 mit Angriff auf Dame und c2. Du bist in der Entwicklung vorn.'
    },
    'traps/legal': {
      goal: 'Schwarz fesselt deinen Springer an die Dame — aber die Fesselung ist nicht echt. Du schlägst auf e5, opferst die Dame und setzt mit drei Leichtfiguren matt.',
      next: 'Matt. Merke dir das Muster: Läufer auf f7, Springer auf e5 und d5. Spielt Schwarz statt Lxd1 lieber dxe5, nimmst du mit der Dame auf g4 und hast einen Bauern mehr.'
    }
  };

  var api = { OPENINGS: OPENINGS, LINES: LINES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.EndspielgottGuides = api;
})(typeof window !== 'undefined' ? window : this);
