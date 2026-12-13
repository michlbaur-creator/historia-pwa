import { withFishAudio } from './fish-audio';
import type { HistoriaScene } from './data';

const episode2Asset = '/assets/historia/episode2';

const episode2AudioScenes = new Set([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,
]);

const secondaryMedia: Record<
  number,
  Pick<
    HistoriaScene,
    'secondaryImage' | 'secondaryImageTitle' | 'secondaryImageSubtitle'
  >
> = {
  1: {
    secondaryImage: `${episode2Asset}/secondary/scene01.jpg`,
    secondaryImageTitle: 'Damaskus als Machtzentrum',
    secondaryImageSubtitle:
      'Verwaltung und Boten verbinden das weit gespannte Kalifenreich.',
  },
  2: {
    secondaryImage: `${episode2Asset}/secondary/scene02.jpg`,
    secondaryImageTitle: 'Aachen als Herrschaftszentrum',
    secondaryImageSubtitle:
      'Winterpfalz, Hof und Verwaltung bündeln politische Macht.',
  },
  4: {
    secondaryImage: `${episode2Asset}/secondary/scene04.jpg`,
    secondaryImageTitle: 'Kaiserkrönung in Rom',
    secondaryImageSubtitle:
      'Geistliche und weltliche Macht verbinden sich in einem politischen Ritual.',
  },
  7: {
    secondaryImage: `${episode2Asset}/secondary/scene07.jpg`,
    secondaryImageTitle: 'Nach der Pest',
    secondaryImageSubtitle:
      'Arbeitskräftemangel verändert Löhne und alte Abhängigkeiten.',
  },
  8: {
    secondaryImage: `${episode2Asset}/secondary/scene08.jpg`,
    secondaryImageTitle: 'Die Krönung in Reims',
    secondaryImageSubtitle:
      'Das öffentliche Ritual stärkt die Stellung Karls VII.',
  },
  10: {
    secondaryImage: `${episode2Asset}/secondary/scene10.jpg`,
    secondaryImageTitle: 'Tenochtitlan vor der Eroberung',
    secondaryImageSubtitle:
      'Die Spanier treffen auf eine große, dicht bewohnte Metropole.',
  },
  15: {
    secondaryImage: `${episode2Asset}/secondary/scene15.jpg`,
    secondaryImageTitle: 'Französische Hilfe vor Yorktown',
    secondaryImageSubtitle:
      'Flotte, Soldaten und Nachschub entscheiden den Krieg mit.',
  },
};

const videoMedia: Record<
  number,
  Pick<HistoriaScene, 'video' | 'videoPlayback'>
> = {
  9: {
    video: `${episode2Asset}/Videos/S9.mp4`,
    videoPlayback: 'hold',
  },
  11: {
    video: `${episode2Asset}/Videos/S11.mp4`,
    videoPlayback: 'hold',
  },
};

const episode2Scenes: HistoriaScene[] = [
  {
    id: 1,
    shortTitle: 'Kalifenreich',
    title: 'Mohammed und das Kalifenreich',
    date: '622–750',
    place: 'Arabien, Vorderer Orient und Mittelmeerraum',
    people: 'Mohammed und die ersten Kalifen',
    imageTitle: 'Von Medina in drei Kontinente',
    imageSubtitle: 'Aus einer Glaubensgemeinschaft wird ein Großreich.',
    duration: 31,
    narration:
      'Wir schreiben das Jahr 622. Mohammed zieht von Mekka nach Medina. Diese Reise heißt Hidschra und mit ihr beginnt die islamische Zeitrechnung. In Medina entsteht eine neue religiöse und politische Gemeinschaft. Nach Mohammeds Tod einigen die ersten Kalifen große Teile Arabiens und erobern Syrien, Ägypten, Persien, Nordafrika und Spanien. Auf unserer Karte wächst das Reich erstaunlich schnell – verwalten lässt sich so viel Land allerdings nicht mit einem einzigen Kamelritt.',
    mapConcept:
      'Exakte physische Karte von der Iberischen Halbinsel bis zum Indus nach dem Prinzip der freigegebenen Karten. Punkt 1 zeigt Medina und die Hidschra 622, Punkt 2 Damaskus als Machtzentrum der Umayyaden. Die Ausbreitungsrichtungen sind als zeitlich getrennte, bewusst vereinfachte Pfeile dargestellt; keine scharf behaupteten Grenzen.',
    mapDetails: [
      '1 · Medina · Hidschra 622',
      '2 · Damaskus · Machtzentrum ab 661',
      'Ausbreitung unter den ersten Kalifen',
      'West- und Ostexpansion unter den Umayyaden',
    ],
    imageConcept:
      'Eine frühe Stadt- und Verwaltungsszene in Medina; Mohammed selbst wird aus Respekt nicht bildlich dargestellt. Boten und Karten deuten die spätere Ausbreitung an.',
    discoveries: [
      {
        label: 'Zeitpunkt verstehen',
        title: 'Medina und die Hidschra',
        text: 'Die Auswanderung Mohammeds von Mekka nach Medina heißt Hidschra. Sie markiert den Beginn der islamischen Zeitrechnung, nicht Mohammeds Geburt.',
      },
      {
        label: 'Ausbreitung verfolgen',
        title: 'Damaskus als Machtzentrum',
        text: 'Unter den Umayyaden wurde Damaskus zum politischen Zentrum. Von dort regierten Kalifen ein Reich, das sich in wenigen Generationen vom Atlantik bis zum Indus erstreckte.',
      },
    ],
    quiz: [
      {
        question: 'Welches Ereignis beginnt die islamische Zeitrechnung?',
        options: [
          'Die Hidschra nach Medina',
          'Die Eroberung Konstantinopels',
          'Die Krönung Karls des Großen',
        ],
        correctIndex: 0,
        explanation:
          'Die Hidschra von Mekka nach Medina im Jahr 622 ist der Ausgangspunkt der islamischen Zeitrechnung.',
      },
      {
        question: 'Was entstand unter Mohammeds Nachfolgern?',
        options: [
          'Ein weitreichendes Kalifenreich',
          'Nur eine Handelsstadt',
          'Das Heilige Römische Reich',
        ],
        correctIndex: 0,
        explanation:
          'Die ersten Kalifen verbanden religiöse Führung mit politischer Herrschaft und erweiterten das Reich stark.',
      },
    ],
  },
  {
    id: 2,
    shortTitle: 'Karl',
    title: 'Karl der Große wird Kaiser',
    date: '800',
    place: 'Rom und Frankenreich',
    people: 'Karl der Große und Papst Leo III.',
    imageTitle: 'Kaiserkrönung in Rom',
    imageSubtitle: 'Der Frankenkönig erhält eine neue, alte Würde.',
    duration: 29,
    narration:
      'Wir schreiben das Jahr 800. Es ist Weihnachten und wir sind in Rom. Papst Leo der Dritte setzt dem Frankenkönig Karl die Kaiserkrone auf. Karl beherrscht da längst große Teile West- und Mitteleuropas. Grafen, Bischöfe und königliche Boten sollen dieses riesige Reich zusammenhalten, Klöster und Hofschulen fördern Bildung und Schrift. Nach Karls Tod wird das Reich geteilt. Die Kaiseridee aber bleibt – gute Titel verschwinden offenbar nicht so schnell.',
    mapConcept:
      'Exakte physische Europakarte nach dem Prinzip von Szene 4. Die ungefähre Ausdehnung von Karls Reich ist weich markiert; Punkt 1 zeigt Aachen als politischen Mittelpunkt, Punkt 2 Rom und die Kaiserkrönung 800. Keine Reiseroute.',
    mapDetails: [
      'Ungefähres Frankenreich um 800',
      '1 · Aachen · Winterpfalz und politisches Zentrum',
      '2 · Rom · Kaiserkrönung 800',
    ],
    imageConcept:
      'Die Kaiserkrönung in Alt-St. Peter: Karl und Leo III. im Mittelpunkt, umgeben von Geistlichen und fränkischen Großen, feierlich, aber nicht überladen.',
    discoveries: [
      {
        label: 'Zentrum des Reiches',
        title: 'Aachen als Winterpfalz',
        text: 'Ab 794/795 nutzte Karl Aachen nahezu regelmäßig als Winterpfalz und machte die Stadt zum politischen Zentrum seines Reiches.',
      },
      {
        label: 'Macht verbinden',
        title: 'König und Papst',
        text: 'Die Krönung verbindet Karls militärisch errungene Herrschaft mit der religiösen Autorität des Papstes und belebt die weströmische Kaiseridee neu.',
      },
    ],
    quiz: [
      {
        question: 'Wer krönt Karl im Jahr 800 zum Kaiser?',
        options: ['Sultan Mehmed II.', 'Papst Leo III.', 'Otto I.'],
        correctIndex: 1,
        explanation: 'Papst Leo III. krönt Karl am Weihnachtstag 800 in Rom.',
      },
      {
        question: 'Was geschieht nach Karls Tod mit seinem Reich?',
        options: [
          'Es wird geteilt',
          'Es erobert China',
          'Es bleibt unverändert bis 1815',
        ],
        correctIndex: 0,
        explanation:
          'Karls Nachfolger teilen das Reich; die erneuerte Kaiseridee wirkt trotzdem weiter.',
      },
    ],
  },
  {
    id: 3,
    shortTitle: 'Wikinger',
    title: 'Die weiten Wege der Wikinger',
    date: '793–1066',
    place: 'Nordatlantik, Nordsee und Osteuropa',
    people: 'Wikingerfahrer und Knut der Große',
    imageTitle: 'Zwischen Überfall und Handel',
    imageSubtitle: 'Nordische Schiffe verbinden erstaunlich ferne Küsten.',
    duration: 31,
    narration:
      'Wir schreiben das Jahr 793. Nordische Seefahrer überfallen das Kloster Lindisfarne – für viele beginnt damit die Wikingerzeit. Doch die Wikinger sind nicht nur Plünderer. Sie handeln, siedeln und gründen eigene Herrschaften. Ihre Schiffe erreichen Island, Grönland und sogar Nordamerika; über osteuropäische Flüsse kommen Händler bis nach Byzanz. Im 11. Jahrhundert regiert Knut der Große zeitweise England, Dänemark und Norwegen. Aus gefürchteten Fremden werden vielerorts Nachbarn mit erstaunlich langen Reisewegen.',
    mapConcept:
      'Exakte physische Karte des Nordatlantiks und Europas nach dem Prinzip der freigegebenen Karten. Punkt 1 zeigt Lindisfarne und den Überfall 793, Punkt 2 die nordische Siedlung L’Anse aux Meadows um 1000. Zeitlich beschriftete Wege führen von Skandinavien westwärts über Island und Grönland bis Nordamerika sowie ostwärts über die Flüsse Osteuropas bis Byzanz.',
    mapDetails: [
      '1 · Lindisfarne · Überfall 793',
      '2 · L’Anse aux Meadows · nordische Siedlung um 1000',
      'Westweg über Island und Grönland',
      'Ostweg über die Flüsse bis Byzanz',
    ],
    imageConcept:
      'Ein nordisches Langschiff erreicht einen lebhaften Handelsplatz. Waren, Werkzeuge und Siedler zeigen mehr als nur den bekannten Überfall.',
    discoveries: [
      {
        label: 'Auftakt',
        title: 'Der Überfall auf Lindisfarne',
        text: '793 greifen nordische Seefahrer das Kloster Lindisfarne vor der englischen Küste an. Der Überfall gilt häufig als Beginn der Wikingerzeit, obwohl Kontakte zwischen Skandinavien und anderen Regionen schon vorher bestanden.',
      },
      {
        label: 'Archäologie',
        title: 'Nordamerika um das Jahr 1000',
        text: 'In L’Anse aux Meadows auf Neufundland belegen Gebäudereste eine nordische Siedlung um das Jahr 1000. Damit ist sicher: Europäische Seefahrer erreichten Nordamerika lange vor Kolumbus.',
      },
    ],
    quiz: [
      {
        question: 'Was taten Wikinger außer zu plündern?',
        options: [
          'Sie gründeten das Kalifenreich',
          'Sie bauten die Pyramiden',
          'Sie handelten und siedelten',
        ],
        correctIndex: 2,
        explanation:
          'Handel, Siedlung und Herrschaft gehörten ebenso zur Wikingerzeit wie Überfälle.',
      },
      {
        question: 'Welche Räume verbanden ihre Routen?',
        options: [
          'Atlantik und Osteuropa',
          'Nur Skandinavien und England',
          'Nur das Mittelmeer',
        ],
        correctIndex: 0,
        explanation:
          'Ihre Wege reichten westwärts über den Atlantik und ostwärts über Flüsse bis nach Byzanz.',
      },
    ],
  },
  {
    id: 4,
    shortTitle: 'Otto I.',
    title: 'Otto I. und das neue Kaiserreich',
    date: '962',
    place: 'Ostfrankenreich und Rom',
    people: 'Otto I. und Papst Johannes XII.',
    imageTitle: 'Ein Kaiser reist nach Rom',
    imageSubtitle: 'Aus königlicher Macht wird eine dauerhafte Reichsidee.',
    duration: 28,
    narration:
      'Wir schreiben das Jahr 955. König Otto der Erste besiegt ungarische Reiter auf dem Lechfeld und stärkt damit seine Stellung im Ostfrankenreich. Sieben Jahre später reist er nach Rom, wo ihn Papst Johannes der Zwölf zum Kaiser krönt. Otto stützt sich auf Herzöge und besonders auf Bischöfe, die wichtige Reichsaufgaben übernehmen. Aus seinem Herrschaftsverband entwickelt sich später das Heilige Römische Reich – mit vielen Fürsten und natürlich ebenso vielen Meinungen.',
    mapConcept:
      'Exakte physische Europakarte im Stil von Episode 1. Die ungefähre Ausdehnung von Ottos Reich ist weich markiert; Punkt 1 zeigt das Lechfeld 955, Punkt 2 Rom und die Kaiserkrönung 962. Keine Reiseroute.',
    mapDetails: [
      'Ungefähres Reich Ottos I. um 962',
      '1 · Lechfeld 955',
      '2 · Rom 962',
    ],
    imageConcept:
      'Otto I. bei der Kaiserkrönung in Rom; Bischöfe und weltliche Große zeigen die beiden Stützen seiner Herrschaft.',
    discoveries: [
      {
        label: 'Vorgeschichte',
        title: 'Der Sieg auf dem Lechfeld',
        text: 'Ottos Sieg 955 beendet die großen ungarischen Raubzüge nach Westen und stärkt seinen Anspruch auf die Kaiserwürde.',
      },
      {
        label: 'Kaiseridee',
        title: 'Die Kaiserkrönung in Rom',
        text: 'Am 2. Februar 962 krönt Papst Johannes XII. Otto in Rom zum Kaiser. Damit verbindet Otto sein ostfränkisches Königtum dauerhaft mit der römischen Kaiseridee – ein wichtiger Ausgangspunkt des späteren Heiligen Römischen Reiches.',
      },
    ],
    quiz: [
      {
        question: 'Welcher Sieg stärkt Otto I. vor seiner Kaiserkrönung?',
        options: [
          'Der Sieg bei Waterloo',
          'Der Sieg auf dem Lechfeld',
          'Die Einnahme Jerusalems',
        ],
        correctIndex: 1,
        explanation:
          'Der Lechfeld-Sieg von 955 stärkt Ottos Königtum erheblich.',
      },
      {
        question: 'Auf wen stützt Otto seine Herrschaft besonders?',
        options: [
          'Auf Herzöge und Bischöfe',
          'Nur auf Bauern',
          'Auf mongolische Reiter',
        ],
        correctIndex: 0,
        explanation:
          'Herzöge und Bischöfe waren wichtige Träger der ottonischen Herrschaft.',
      },
    ],
  },
  {
    id: 5,
    shortTitle: 'Kreuzzüge',
    title: 'Kreuzfahrer ziehen nach Jerusalem',
    date: '1096–1291',
    place: 'Europa und östlicher Mittelmeerraum',
    people: 'Urban II., Saladin und Richard Löwenherz',
    imageTitle: 'Kampf um Jerusalem',
    imageSubtitle:
      'Religiöse Versprechen und Machtpolitik treiben lange Kriege an.',
    duration: 32,
    narration:
      'Jetzt kommen wir zu einem sehr düsteren Kapitel. 1095 ruft Papst Urban der Zweite zum Kreuzzug nach Jerusalem auf. 1099 erobern Kreuzfahrer die Stadt, richten ein Blutbad an und gründen eigene Herrschaften. Später gewinnt Sultan Saladin Jerusalem zurück. Richard Löwenherz zieht daraufhin ebenfalls in den Krieg, kann die Stadt aber nicht erobern. Erst 1291 fällt der letzte große Kreuzfahrerstützpunkt. Fast zwei Jahrhunderte Gewalt – und Leid auf allen Seiten.',
    mapConcept:
      'Exakte physische Karte Europas und des östlichen Mittelmeerraums nach dem Prinzip von Szene 4. Punkt 1 zeigt Clermont und den Aufruf 1095, Punkt 2 Jerusalem und die Eroberung 1099. Geprüfte Hauptrouten des Ersten Kreuzzugs führen getrennt über Ungarn und Italien, treffen am Bosporus zusammen und verlaufen durch Anatolien und Syrien nach Jerusalem.',
    mapDetails: [
      '1 · Clermont · Aufruf 1095',
      '2 · Jerusalem · Eroberung 1099',
      'Hauptroute über Ungarn',
      'Hauptroute über Italien',
      'Gemeinsamer Zug durch Anatolien und Syrien',
    ],
    imageConcept:
      'Eine angespannte Begegnung vor Jerusalem mit christlichen und muslimischen Heeren; keine triumphale Siegerpose und keine drastische Gewalt.',
    discoveries: [
      {
        label: 'Ausgangspunkt',
        title: 'Der Aufruf in Clermont',
        text: '1095 ruft Papst Urban II. in Clermont zum bewaffneten Zug nach Jerusalem auf. Religiöse Ziele verbinden sich dabei mit politischen Interessen, Beutehoffnungen und persönlichem Ehrgeiz.',
      },
      {
        label: 'Folgen sehen',
        title: 'Jerusalem wechselt die Herrschaft',
        text: '1099 erobern Kreuzfahrer Jerusalem und richten ein Blutbad an. In den Kreuzzügen werden Muslime, Juden und auch Christen anderer Traditionen Opfer von Gewalt. 1187 gewinnt Saladin die Stadt zurück.',
      },
    ],
    quiz: [
      {
        question: 'Wer ruft 1095 zum Kreuzzug auf?',
        options: ['Ludwig XIV.', 'Dschingis Khan', 'Papst Urban II.'],
        correctIndex: 2,
        explanation:
          'Papst Urban II. ruft 1095 in Clermont zum bewaffneten Zug nach Jerusalem auf.',
      },
      {
        question: 'Wer gewinnt Jerusalem 1187 zurück?',
        options: ['Saladin', 'Richard Löwenherz', 'Karl der Große'],
        correctIndex: 0,
        explanation:
          'Sultan Saladin besiegt die Kreuzfahrer und gewinnt Jerusalem 1187 zurück.',
      },
    ],
  },
  {
    id: 6,
    shortTitle: 'Mongolen',
    title: 'Dschingis Khan einigt die Mongolen',
    date: '1206–1227',
    place: 'Mongolei und Eurasien',
    people: 'Dschingis Khan und seine Nachfolger',
    imageTitle: 'Das Reich der schnellen Reiter',
    imageSubtitle: 'Strenge Organisation trägt Eroberungen über Eurasien.',
    duration: 30,
    narration:
      'Wir schreiben das Jahr 1206 und reisen in die Mongolei. Temüdschin wird zum Dschingis Khan ausgerufen. Er einigt mongolische Gruppen und organisiert ein außergewöhnlich bewegliches Reiterheer mit Kundschaftern und klaren Befehlen. Seine Feldzüge erobern große Teile Zentralasiens und Nordchinas. Städte, die Widerstand leisten, werden oft brutal zerstört. Nach seinem Tod wächst das Reich noch weiter. Die Karte wird riesig – der Preis für die Eroberten leider ebenfalls.',
    mapConcept:
      'Natürliche Eurasienkarte nach dem freigegebenen Muster der vorangegangenen Szenen. Die ungefähre Ausdehnung von Dschingis Khans Reich um 1227 ist weich markiert; Punkt 1 zeigt den Kuriltai am Onon 1206, Punkt 2 Zhongdu und die Einnahme 1215. Zwei zurückhaltende Feldzugspfeile führen nach Nordchina und Zentralasien.',
    mapDetails: [
      'Ungefähres Reich Dschingis Khans um 1227',
      '1 · Onon · Erhebung zum Großkhan 1206',
      '2 · Zhongdu · Einnahme 1215',
      'Feldzugsrichtungen nach Nordchina und Zentralasien',
    ],
    imageConcept:
      'Dschingis Khan vor einem beweglichen Reiterheer in offener Steppe; Boten, Ersatzpferde und geordnete Verbände betonen Organisation statt Heldenkult.',
    discoveries: [
      {
        label: 'Ausgangspunkt',
        title: 'Am Onon zum Großkhan',
        text: '1206 erhebt ein Kuriltai an den Quellen des Onon Temüdschin zum Dschingis Khan. Die geeinten Verbände organisiert er in festen Heeresabteilungen; Kundschafter, Signalgebung und mehrere Pferde je Kämpfer erhöhen ihre Beweglichkeit.',
      },
      {
        label: 'Eroberung',
        title: 'Zhongdu fällt 1215',
        text: 'Nach langen Kämpfen gegen die Jin-Dynastie nehmen mongolische Truppen 1215 deren Hauptstadt Zhongdu, das heutige Beijing, ein. Die Eroberung zeigt: Das bewegliche Reiterheer kann auch befestigte Städte bezwingen – für die Bevölkerung mit verheerenden Folgen.',
      },
    ],
    quiz: [
      {
        question: 'Wie hieß Dschingis Khan ursprünglich?',
        options: ['Temüdschin', 'Mehmed', 'Galilei'],
        correctIndex: 0,
        explanation: 'Temüdschin erhielt 1206 den Titel Dschingis Khan.',
      },
      {
        question: 'Was machte das mongolische Heer besonders wirksam?',
        options: [
          'Nur größere Burgen',
          'Beweglichkeit und klare Organisation',
          'Eine starke Mittelmeerflotte',
        ],
        correctIndex: 1,
        explanation:
          'Schnelle Reiterverbände, Aufklärung und klare Befehle ermöglichten weiträumige Feldzüge.',
      },
    ],
  },
  {
    id: 7,
    shortTitle: 'Pest',
    title: 'Der Schwarze Tod erreicht Europa',
    date: '1347–1353',
    place: 'Europa, Mittelmeerraum und Asien',
    people: 'Händler, Herrscher und Stadtbevölkerungen',
    imageTitle: 'Eine Krankheit reist mit',
    imageSubtitle: 'Handelswege verbinden Kontinente – auch für Erreger.',
    duration: 31,
    narration:
      'Wir schreiben das Jahr 1347. Über Handelswege erreicht die Pest europäische Häfen und breitet sich erschreckend schnell aus. Beim Bakterium Yersinia pestis spielen Flöhe, Nagetiere und wahrscheinlich weitere Übertragungswege eine Rolle. In wenigen Jahren stirbt ein großer Teil der europäischen Bevölkerung; auch Nordafrika und Asien sind schwer betroffen. Danach fehlen überall Arbeitskräfte, Löhne und soziale Beziehungen verändern sich. Die gut vernetzte Welt zeigt plötzlich ihre gefährliche Seite.',
    mapConcept:
      'Natürliche Karte von Europa und dem Mittelmeerraum nach dem freigegebenen Muster. Punkt 1 zeigt Kaffa am Schwarzen Meer 1346, Punkt 2 Messina 1347. Farbige Pfeile verfolgen die Ausbreitung entlang der See- und Handelswege, ohne eine scheinpräzise Fläche zu behaupten.',
    mapDetails: [
      '1 · Kaffa · Pest im Schwarzmeerraum 1346',
      '2 · Messina · Ankunft auf Sizilien 1347',
      'Ausbreitung entlang der See- und Handelswege',
    ],
    imageConcept:
      'Ein mittelalterlicher Hafen mit ankommendem Handelsschiff und besorgten Menschen; Krankheit wird zurückhaltend und ohne drastische Leidensbilder gezeigt.',
    discoveries: [
      {
        label: 'Ausgangspunkt',
        title: 'Kaffa am Schwarzen Meer',
        text: '1346 erfasst die Pest das Umfeld der genuesischen Handelsstadt Kaffa auf der Krim. Die lange erzählte Geschichte von verseuchten Leichen als Waffe ist umstritten; sicher ist, dass sich die Krankheit über die Handelsnetze des Schwarzen Meeres weiter ausbreitet.',
      },
      {
        label: 'Ankunft',
        title: 'Messina 1347',
        text: '1347 erreicht die Pest den sizilianischen Hafen Messina. Von den eng verbundenen Mittelmeerhäfen breitet sie sich weiter nach West- und Nordeuropa aus. Schiffe befördern dabei nicht nur Waren und Menschen, sondern wahrscheinlich auch infizierte Nagetiere und Flöhe.',
      },
    ],
    quiz: [
      {
        question: 'Über welche Verbindungen erreicht die Pest viele Häfen?',
        options: ['Über Handelswege', 'Über Eisenbahnen', 'Über Pilgerflüge'],
        correctIndex: 0,
        explanation:
          'Fernhandel und Schifffahrt verbanden die betroffenen Regionen und beschleunigten die Ausbreitung.',
      },
      {
        question: 'Welche gesellschaftliche Folge nennt die Szene?',
        options: [
          'Alle Städte verschwinden',
          'Arbeit wird knapper',
          'Der Handel endet für immer',
        ],
        correctIndex: 1,
        explanation:
          'Durch den Bevölkerungsverlust fehlten Arbeitskräfte; das veränderte unter anderem Löhne und Abhängigkeiten.',
      },
    ],
  },
  {
    id: 8,
    shortTitle: 'Jeanne',
    title: 'Jeanne d’Arc im Hundertjährigen Krieg',
    date: '1337–1453',
    place: 'Frankreich und England',
    people: 'Jeanne d’Arc, Karl VII. und englische Könige',
    imageTitle: 'Eine junge Frau verändert den Krieg',
    imageSubtitle: 'Jeanne d’Arc wird zur Symbolfigur Frankreichs.',
    duration: 31,
    narration:
      'Jetzt springen wir ins Jahr 1429. England und Frankreich kämpfen schon seit Jahrzehnten um den französischen Thron und um Land. Da tritt Jeanne d’Arc auf. Sie hilft, die Belagerung von Orléans zu beenden, und begleitet Karl den Siebten zu seiner Krönung. Kurz darauf wird sie gefangen genommen und 1431 hingerichtet. Frankreich gewinnt später fast alle umkämpften Gebiete zurück – Jeanne wird zur nationalen Symbolfigur.',
    mapConcept:
      'Natürliche Frankreichkarte nach dem freigegebenen Muster. Punkt 1 zeigt Orléans und das Ende der Belagerung 1429, Punkt 2 Reims und die Krönung Karls VII. im selben Jahr. Farbige Wege verbinden Chinon, Orléans und Reims; die spätere Gefangennahme und der Weg nach Rouen bleiben als gestrichelte Fortsetzung sichtbar.',
    mapDetails: [
      '1 · Orléans · Ende der Belagerung 1429',
      '2 · Reims · Krönung Karls VII. 1429',
      'Jeannes Weg von Chinon über Orléans nach Reims',
    ],
    imageConcept:
      'Jeanne d’Arc vor Orléans zwischen Soldaten und Stadtmauern, entschlossen, aber nicht als übernatürliche Heldin inszeniert.',
    discoveries: [
      {
        label: 'Wendepunkt',
        title: 'Orléans 1429',
        text: 'Im Mai 1429 trägt Jeanne d’Arc dazu bei, die englische Belagerung von Orléans zu beenden. Der Erfolg stärkt die französische Seite militärisch und psychologisch – aus einer bedrängten Lage wird wieder eine echte Chance.',
      },
      {
        label: 'Krönung',
        title: 'Karl VII. in Reims',
        text: 'Im Juli 1429 wird Karl VII. in der Kathedrale von Reims gekrönt. Jeanne erreicht damit ein zentrales Ziel ihrer Mission: Der bisher umstrittene Thronanwärter erhält am traditionellen Krönungsort sichtbar königliche Legitimität.',
      },
    ],
    quiz: [
      {
        question: 'Welche Stadt wird 1429 mit Jeannes Hilfe entsetzt?',
        options: ['Rom', 'Orléans', 'Wittenberg'],
        correctIndex: 1,
        explanation:
          'Das Ende der Belagerung von Orléans wird zum Wendepunkt für die französische Seite.',
      },
      {
        question: 'Warum ist der Name „Hundertjähriger Krieg“ vereinfacht?',
        options: [
          'Er dauerte nur zehn Jahre',
          'Er dauerte länger und hatte Unterbrechungen',
          'Er fand nur auf See statt',
        ],
        correctIndex: 1,
        explanation:
          'Der Konflikt erstreckte sich über 116 Jahre, allerdings nicht als ununterbrochener Krieg.',
      },
    ],
  },
  {
    id: 9,
    shortTitle: 'Konstantinopel',
    title: 'Mehmed II. erobert Konstantinopel',
    date: '1453',
    place: 'Bosporus',
    people: 'Sultan Mehmed II. und Kaiser Konstantin XI.',
    imageTitle: 'Das Ende von Byzanz',
    imageSubtitle: 'Kanonen und Blockade brechen die Mauern Konstantinopels.',
    duration: 29,
    narration:
      'Wir schreiben das Jahr 1453 und stehen vor Konstantinopel. Der erst 21-jährige Sultan Mehmed der Zweite belagert die Stadt. Große Kanonen beschießen ihre berühmten Mauern, osmanische Schiffe werden sogar über Land ins Goldene Horn gezogen. Nach fast zwei Monaten fällt Konstantinopel, der letzte byzantinische Kaiser stirbt im Kampf. Das Byzantinische Reich endet und Mehmed macht die Stadt zur osmanischen Hauptstadt. Ihre Lage am Bosporus bleibt dabei so wertvoll wie eh und je.',
    mapConcept:
      'Natürliche Karte des Bosporusraums nach dem freigegebenen Muster. Punkt 1 zeigt Edirne als Ausgangspunkt der osmanischen Belagerung, Punkt 2 Konstantinopel als Ziel und späteres Machtzentrum. Der Heeresweg und der über Land geführte Schiffsweg zum Goldenen Horn werden farblich getrennt.',
    mapDetails: [
      '1 · Edirne · Ausgangspunkt der Belagerung',
      '2 · Konstantinopel · Eroberung am 29. Mai 1453',
      'Heeresweg und Schiffsweg zum Goldenen Horn',
    ],
    imageConcept:
      'Mehmed II. beobachtet aus sicherer Entfernung die Belagerung; Mauern, Kanonen und Schiffe im Goldenen Horn bleiben räumlich klar lesbar.',
    discoveries: [
      {
        label: 'Vorbereitung',
        title: 'Von Edirne zur Belagerung',
        text: 'Edirne ist Mehmeds Ausgangspunkt für den Feldzug. Dort werden schwere Geschütze vorbereitet, die anschließend mühsam nach Konstantinopel gebracht werden. Vor den berühmten Landmauern verstärken sie den Druck auf die Verteidiger.',
      },
      {
        label: 'Eroberung',
        title: 'Konstantinopel fällt',
        text: 'Am 29. Mai 1453 fällt Konstantinopel nach fast zweimonatiger Belagerung. Mehmed macht die Stadt zur osmanischen Hauptstadt. Ihre Lage am Bosporus verbindet weiterhin Europa und Asien sowie Schwarzes Meer und Mittelmeer.',
      },
    ],
    quiz: [
      {
        question: 'Wer erobert Konstantinopel 1453?',
        options: ['George Washington', 'Richard Löwenherz', 'Mehmed II.'],
        correctIndex: 2,
        explanation:
          'Sultan Mehmed II. führt die erfolgreiche osmanische Belagerung.',
      },
      {
        question: 'Warum war Konstantinopel strategisch wichtig?',
        options: [
          'Wegen seiner Lage in Amerika',
          'Wegen seiner Lage am Bosporus',
          'Wegen seiner Kohleminen',
        ],
        correctIndex: 1,
        explanation:
          'Die Stadt lag an einer zentralen Meerenge und verband Handels- und Machträume.',
      },
    ],
  },
  {
    id: 10,
    shortTitle: 'Amerika',
    title: 'Kolumbus, Cortés und Pizarro',
    date: '1492–1533',
    place: 'Atlantik und Amerika',
    people: 'Kolumbus, Cortés, Pizarro und indigene Herrscher',
    imageTitle: 'Eroberung einer bewohnten Welt',
    imageSubtitle: 'Spanische Expeditionen treffen auf große Reiche Amerikas.',
    duration: 32,
    narration:
      'Wir schreiben das Jahr 1492. Kolumbus erreicht im Auftrag Spaniens Inseln der Karibik und glaubt tatsächlich, einen Weg nach Asien gefunden zu haben. Für die Menschen, die dort längst leben, beginnt eine Katastrophe: Eroberung, Zwangsarbeit und eingeschleppte Krankheiten zerstören ganze Gemeinschaften. Später besiegt Cortés mit indigenen Verbündeten das Aztekenreich, Pizarro nutzt eine Krise im Inkareich. Europa entdeckt keine leere Welt – es dringt gewaltsam in bewohnte Welten ein.',
    mapConcept:
      'Natürliche Atlantik- und Amerikakarte nach dem freigegebenen Muster. Punkt 1 zeigt Tenochtitlan und seine Eroberung 1521, Punkt 2 Cajamarca und die Gefangennahme Atahualpas 1532. Kolumbus’ Route in die Karibik und die beiden späteren Eroberungswege bleiben farblich getrennt.',
    mapDetails: [
      '1 · Tenochtitlan · Eroberung 1521',
      '2 · Cajamarca · Gefangennahme Atahualpas 1532',
      'Kolumbusroute 1492 und getrennte Eroberungswege',
    ],
    imageConcept:
      'Eine erste Begegnung in der Karibik mit klarer Distanz und Unsicherheit; keine leere Landschaft und keine triumphale Erobererpose.',
    discoveries: [
      {
        label: 'Bewohnte Welt',
        title: 'Tenochtitlan 1521',
        text: 'Tenochtitlan war eine der größten Städte ihrer Zeit – Amerika war keine leere Welt. Cortés eroberte die Stadt 1521 nicht mit wenigen Spaniern allein: Zahlreiche indigene Verbündete und eine Pockenepidemie waren entscheidend.',
      },
      {
        label: 'Innere Krise',
        title: 'Cajamarca 1532',
        text: 'Als Pizarro Cajamarca erreichte, hatte ein Bürgerkrieg das Inkareich geschwächt. Dort nahmen die Spanier Atahualpa gefangen. Auch diese Eroberung war kein einfacher Sieg einer kleinen Gruppe, sondern nutzte eine bestehende Krise aus.',
      },
    ],
    quiz: [
      {
        question: 'Was glaubte Kolumbus 1492 erreicht zu haben?',
        options: ['Australien', 'Einen Weg nach Asien', 'Das Mongolenreich'],
        correctIndex: 1,
        explanation:
          'Kolumbus hielt die Karibik zunächst für einen Teil der von ihm gesuchten Asienroute.',
      },
      {
        question: 'Was erleichterte die spanischen Eroberungen?',
        options: [
          'Lokale Bündnisse und eingeschleppte Krankheiten',
          'Eine völlig unbewohnte Landschaft',
          'Die Hilfe Napoleons',
        ],
        correctIndex: 0,
        explanation:
          'Indigene Verbündete, innere Konflikte und Krankheiten waren neben Waffentechnik entscheidend.',
      },
    ],
  },
  {
    id: 11,
    shortTitle: 'Luther',
    title: 'Luther und die Reformation',
    date: 'ab 1517',
    place: 'Wittenberg und Europa',
    people: 'Martin Luther, Fürsten und Kirchenvertreter',
    imageTitle: 'Ein Streit wird europaweit',
    imageSubtitle: 'Druckerpresse und Politik beschleunigen die Reformation.',
    duration: 30,
    narration:
      'Wir schreiben das Jahr 1517. Martin Luther kritisiert den Ablasshandel – und dank des Buchdrucks verbreiten sich seine Gedanken rasend schnell. Luther stellt die Autorität des Papstes infrage und übersetzt die Bibel ins Deutsche. Einige Fürsten schützen ihn, teils aus Überzeugung, teils aus eigenem Interesse. Weitere Reformbewegungen entstehen, die katholische Kirche reagiert mit eigenen Reformen und Europa spaltet sich in verschiedene Konfessionen. Aus einem Glaubensstreit wird ein politischer Machtkampf mit enormer Auflage.',
    mapConcept:
      'Natürliche Mitteleuropakarte nach dem freigegebenen Muster. Punkt 1 zeigt Wittenberg als Ausgangspunkt der öffentlichen Auseinandersetzung 1517, Punkt 2 Worms und den Reichstag 1521. Die Reise nach Worms und der anschließende Weg zur Wartburg werden farblich getrennt.',
    mapDetails: [
      '1 · Wittenberg · Thesen und Druckschriften ab 1517',
      '2 · Worms · Reichstag und Wormser Edikt 1521',
      'Reiseweg nach Worms und Schutz auf der Wartburg',
    ],
    imageConcept:
      'Luther in einer Druckerwerkstatt mit Flugschriften; Setzer, Leser und ein Bote zeigen, wie der Buchdruck die Debatte verbreitet.',
    discoveries: [
      {
        label: 'Medienwirkung',
        title: 'Wittenberg ab 1517',
        text: 'Von Wittenberg aus verbreitet sich Luthers Kritik durch Flugschriften und gedruckte Texte. Der Buchdruck macht die theologischen Streitfragen für viel mehr Menschen erreichbar und vervielfacht ihre Wirkung.',
      },
      {
        label: 'Politik erkennen',
        title: 'Worms 1521',
        text: 'Auf dem Reichstag in Worms soll Luther seine Schriften widerrufen. Danach wird über ihn die Reichsacht verhängt. Friedrich der Weise lässt ihn auf der Wartburg schützen – ein Beispiel dafür, wie eng Glaubensstreit und Fürstenpolitik verbunden sind.',
      },
    ],
    quiz: [
      {
        question: 'Was kritisiert Luther 1517 besonders?',
        options: [
          'Die Kaiserkrönung Karls',
          'Die Dampfmaschine',
          'Den Ablasshandel',
        ],
        correctIndex: 2,
        explanation:
          'Die Kritik am Ablasshandel steht am Anfang des öffentlich sichtbaren Konflikts.',
      },
      {
        question: 'Welches Medium beschleunigt die Verbreitung seiner Ideen?',
        options: ['Das Radio', 'Der Buchdruck', 'Die Eisenbahn'],
        correctIndex: 1,
        explanation:
          'Gedruckte Flugschriften und Bücher verbreiteten Luthers Positionen in kurzer Zeit.',
      },
    ],
  },
  {
    id: 12,
    shortTitle: 'Dreißig Jahre',
    title: 'Der Dreißigjährige Krieg',
    date: '1618–1648',
    place: 'Mitteleuropa',
    people: 'Kaiser, Fürsten und europäische Mächte',
    imageTitle: 'Ein Krieg verwüstet Mitteleuropa',
    imageSubtitle:
      'Aus einem Konflikt im Reich wird ein europäischer Machtkampf.',
    duration: 31,
    narration:
      'Wir schreiben das Jahr 1618 und sind in Prag. Protestantische Adelige werfen zwei kaiserliche Statthalter aus einem Fenster. Dieser Fenstersturz ist nicht der einzige Grund für den Krieg, aber sein berühmtes Startsignal. Aus Streit um Religion, Reichsordnung und Macht wird ein europäischer Großkonflikt. Jahrzehntelang ziehen Heere durch Mitteleuropa, plündern Dörfer und verbreiten Hunger und Seuchen. Erst 1648 beendet der Westfälische Friede den Krieg und ordnet die Machtverhältnisse neu.',
    mapConcept:
      'Natürliche Mitteleuropakarte nach dem freigegebenen Muster. Punkt 1 zeigt Prag und den Fenstersturz 1618, Punkt 2 die Friedensorte Münster und Osnabrück 1648. Eine rote Linie führt durch wichtige Kriegsräume, eine gestrichelte grüne Fortsetzung zu den Verhandlungsorten.',
    mapDetails: [
      '1 · Prag · Fenstersturz 1618',
      '2 · Münster und Osnabrück · Westfälischer Friede 1648',
      'Kriegsräume und Weg zu den Friedensorten',
    ],
    imageConcept:
      'Ein erschöpftes Dorf nach dem Durchzug verschiedener Heere; Soldaten bleiben im Hintergrund, Zerstörung wird sichtbar, aber nicht drastisch gezeigt.',
    discoveries: [
      {
        label: 'Auftakt',
        title: 'Prag 1618',
        text: 'Der Prager Fenstersturz wird zum sichtbaren Startsignal des Krieges. Konfessionelle Gegensätze sind wichtig, doch ebenso geht es um die Rechte der Reichsstände, die Macht des Kaisers und die Interessen auswärtiger Staaten.',
      },
      {
        label: 'Frieden verstehen',
        title: 'Münster und Osnabrück 1648',
        text: 'Der Westfälische Friede wird in Münster und Osnabrück ausgehandelt. Er besteht aus mehreren Verträgen, beendet den Krieg im Reich und verändert das Verhältnis von Kaiser, Reichsständen und europäischen Nachbarn.',
      },
    ],
    quiz: [
      {
        question: 'Welches Ereignis gilt 1618 als Startsignal?',
        options: [
          'Die Boston Tea Party',
          'Der Prager Fenstersturz',
          'Die Schlacht bei Waterloo',
        ],
        correctIndex: 1,
        explanation:
          'Der Prager Fenstersturz wird zum sichtbaren Auftakt des langen Konflikts.',
      },
      {
        question: 'Was beendet den Krieg 1648?',
        options: [
          'Der Westfälische Friede',
          'Die Magna Carta',
          'Das Konzil von Nicäa',
        ],
        correctIndex: 0,
        explanation:
          'Die Friedensverträge von Münster und Osnabrück beenden den Dreißigjährigen Krieg.',
      },
    ],
  },
  {
    id: 13,
    shortTitle: 'Ludwig XIV.',
    title: 'Ludwig XIV. und Versailles',
    date: '1643–1715',
    place: 'Frankreich und Europa',
    people: 'Ludwig XIV.',
    imageTitle: 'Der Sonnenkönig inszeniert Macht',
    imageSubtitle:
      'Versailles wird Bühne, Regierungssitz und Kontrollinstrument.',
    duration: 29,
    narration:
      'Jetzt besuchen wir Ludwig den Vierzehnten. Er regiert Frankreich mehr als siebzig Jahre und lässt Versailles zu einem riesigen Hof ausbauen. Dort versammelt er viele Adelige um sich und macht sie von seiner Gunst abhängig. Minister und Beamte stärken die königliche Verwaltung, während Ludwigs Kriege Frankreichs Grenzen und Einfluss erweitern sollen. Seine prachtvolle Selbstdarstellung bringt ihm den Namen Sonnenkönig ein. Doch Hof und Kriege verschlingen enorme Summen – auch der hellste Glanz wirft einen langen Schatten.',
    mapConcept:
      'Präzise Europakarte nach dem freigegebenen Muster. Punkt 1 zeigt Versailles als Hof- und Regierungszentrum, Punkt 2 Straßburg als Beispiel für Ludwigs territoriale Expansion. Frankreich wird nur weich und ungefähr hervorgehoben.',
    mapDetails: [
      '1 · Versailles · Hof und Regierungszentrum',
      '2 · Straßburg · französische Besetzung 1681',
      'Ungefähre Ausdehnung Frankreichs unter Ludwig XIV.',
    ],
    imageConcept:
      'Ludwig XIV. im Spiegelsaal von Versailles, umgeben von Adeligen und Beamten; Pracht und politische Kontrolle werden zugleich sichtbar.',
    discoveries: [
      {
        label: 'Hof verstehen',
        title: 'Versailles bindet den Adel',
        text: 'Nähe zum König brachte Ämter und Ansehen. Das aufwendige Hofleben beschäftigte Adelige und machte sie stärker von königlicher Gunst abhängig.',
      },
      {
        label: 'Grenze erkennen',
        title: 'Straßburg 1681',
        text: 'Ludwig XIV. lässt Straßburg 1681 besetzen und erweitert damit Frankreichs Einfluss am Rhein. Doch auch seine Macht bleibt begrenzt: Kriege, Verwaltung und Hof benötigen enorme Summen, Beamte und Verhandlungen.',
      },
    ],
    quiz: [
      {
        question: 'Welche politische Funktion hatte Versailles?',
        options: [
          'Es ersetzte alle französischen Städte',
          'Es war nur ein Bauernhof',
          'Es band den Adel an den König',
        ],
        correctIndex: 2,
        explanation:
          'Der Hof bündelte Regierung, Selbstdarstellung und die Kontrolle über viele Adelige.',
      },
      {
        question: 'Welche Belastung nennt die Szene?',
        options: [
          'Die Abschaffung der Verwaltung',
          'Den Verlust aller Häfen',
          'Hohe Kosten für Hof und Kriege',
        ],
        correctIndex: 2,
        explanation:
          'Prachtentfaltung und lange Kriege beanspruchten die französischen Finanzen stark.',
      },
    ],
  },
  {
    id: 14,
    shortTitle: 'Aufklärung',
    title: 'Wissenschaft und Aufklärung',
    date: '17.–18. Jahrhundert',
    place: 'Europa und Atlantikraum',
    people: 'Galilei, Newton und Denker der Aufklärung',
    imageTitle: 'Beobachten, rechnen, widersprechen',
    imageSubtitle: 'Neue Methoden verändern Naturbild und Politik.',
    duration: 31,
    narration:
      'Wir sind im 17. Jahrhundert. Galilei und andere Forscher richten neue Instrumente auf Himmel und Natur. Newton beschreibt Bewegung und Schwerkraft mit mathematischen Regeln. Plötzlich zählen Experimente, Messungen und überprüfbare Belege immer mehr. Im 18. Jahrhundert übertragen Aufklärer diese Denkweise auf Politik und Gesellschaft. Sie fragen nach Vernunft, Rechten und Gewaltenteilung. Herrscher und andere Autoritäten sollen ihre Ansprüche nun begründen – für manche eine ziemlich unbequeme neue Idee.',
    mapConcept:
      'Präzise Europakarte nach dem freigegebenen Muster. Punkt 1 zeigt London und Newtons Principia von 1687, Punkt 2 Paris als Zentrum der politischen Aufklärung. Eine gestrichelte Linie steht für Brief-, Druck- und Publikationswege.',
    mapDetails: [
      '1 · London · Newtons Principia 1687',
      '2 · Paris · politische Aufklärung im 18. Jahrhundert',
      'Brief-, Druck- und Publikationswege',
    ],
    imageConcept:
      'Eine helle Arbeitsstube mit Teleskop, Prisma, Büchern und Briefen; mehrere Forschende diskutieren Beobachtungen statt eines einsamen Genies.',
    discoveries: [
      {
        label: 'Methode erkennen',
        title: 'London 1687',
        text: 'Newtons Principia erscheint 1687 in London. Neue Wissenschaft entsteht nicht durch eine einzelne Erfindung: Instrumente, Experimente, Mathematik, Druck und Austausch wirken zusammen.',
      },
      {
        label: 'Politik weiterdenken',
        title: 'Paris im 18. Jahrhundert',
        text: 'In Paris und darüber hinaus streiten Aufklärer über Vernunft, Toleranz, Rechte und die Teilung staatlicher Macht. Viele ihrer Ideen bleiben zunächst auf privilegierte Gruppen begrenzt.',
      },
    ],
    quiz: [
      {
        question: 'Womit beschreibt Newton Bewegung und Schwerkraft?',
        options: [
          'Mit Landkarten allein',
          'Mit königlichen Befehlen',
          'Mit mathematischen Regeln',
        ],
        correctIndex: 2,
        explanation:
          'Newton formulierte Naturvorgänge in mathematischen Gesetzen.',
      },
      {
        question: 'Welche politische Idee gehört zur Aufklärung?',
        options: [
          'Erbliche Leibeigenschaft als Naturgesetz',
          'Gewaltenteilung',
          'Verbot jeder Kritik',
        ],
        correctIndex: 1,
        explanation:
          'Die Aufklärung diskutierte unter anderem Rechte, Toleranz und die Teilung staatlicher Macht.',
      },
    ],
  },
  {
    id: 15,
    shortTitle: 'Washington',
    title: 'Die amerikanische Revolution',
    date: '1775–1783',
    place: 'Dreizehn Kolonien in Nordamerika',
    people: 'George Washington und die Unabhängigkeitsbewegung',
    imageTitle: 'Kolonien lösen sich von Großbritannien',
    imageSubtitle:
      'Unabhängigkeit und republikanische Ordnung entstehen im Krieg.',
    duration: 31,
    narration:
      'Wir schreiben das Jahr 1775. Dreizehn nordamerikanische Kolonien beginnen ihren Krieg gegen Großbritannien. Viele Kolonisten wollen keine Steuern zahlen, solange sie im Londoner Parlament nicht vertreten sind. 1776 erklären sie ihre Unabhängigkeit, George Washington führt ihre Armee. Mit entscheidender französischer Hilfe gewinnen sie den Krieg; 1783 erkennt Großbritannien die Vereinigten Staaten an. Freiheit wird zum großen Versprechen – für versklavte Menschen, Frauen und indigene Nationen gilt es zunächst allerdings nur sehr eingeschränkt.',
    mapConcept:
      'Die dreizehn Kolonien an der Atlantikküste; Boston, Philadelphia und Yorktown. Französische Hilfe kommt als Seeroute, Feldzüge nur mit wenigen Pfeilen.',
    mapDetails: [
      'Boston',
      'Philadelphia',
      'Yorktown',
      'Dreizehn Kolonien',
      'Französische Hilfe',
    ],
    imageConcept:
      'Washington mit Offizieren und zivilen Vertretern über einer Karte; Soldaten im Hintergrund, französische Unterstützung durch Schiffe angedeutet.',
    discoveries: [
      {
        label: 'Unabhängigkeit erklären',
        title: 'Philadelphia 1776',
        text: 'In Philadelphia erklärt der Kongress 1776 die Unabhängigkeit. Die Erklärung formuliert allgemeine Rechte – Sklaverei und politische Ausschlüsse bleiben jedoch bestehen.',
      },
      {
        label: 'Entscheidung im Krieg',
        title: 'Yorktown 1781',
        text: 'Bei Yorktown zwingen amerikanische und französische Truppen die britische Armee zur Kapitulation. Eine französische Flotte verhindert Hilfe über das Meer.',
      },
    ],
    quiz: [
      {
        question: 'Wer führt die amerikanische Kontinentalarmee?',
        options: ['Martin Luther', 'Ludwig XIV.', 'George Washington'],
        correctIndex: 2,
        explanation:
          'George Washington war Oberbefehlshaber der Armee und wurde später erster Präsident.',
      },
      {
        question: 'Welche Hilfe war für den Sieg entscheidend?',
        options: [
          'Französische Militär- und Finanzhilfe',
          'Mongolische Reiter',
          'Osmanische Kanonen vor Konstantinopel',
        ],
        correctIndex: 0,
        explanation:
          'Frankreich unterstützte die Aufständischen mit Geld, Soldaten und einer wichtigen Flotte.',
      },
    ],
  },
  {
    id: 16,
    shortTitle: 'Napoleon',
    title: 'Revolution und Napoleon',
    date: '1789–1815',
    place: 'Frankreich und Europa',
    people: 'Revolutionäre, Napoleon Bonaparte und europäische Gegner',
    imageTitle: 'Die alte Ordnung gerät ins Wanken',
    imageSubtitle:
      'Revolutionäre Ideen und napoleonische Kriege verändern Europa.',
    duration: 34,
    narration:
      'Wir schreiben das Jahr 1789. In Frankreich gerät die alte Ordnung ins Wanken. Die Revolution erklärt Menschen- und Bürgerrechte, schafft später die Monarchie ab und mündet zugleich in Krieg, Terror und Machtkämpfe. 1799 übernimmt Napoleon Bonaparte die Regierung. Er krönt sich zum Kaiser und beherrscht zeitweise große Teile Europas. Seine Feldzüge verbreiten Reformen, kosten aber unzählige Leben. 1815 wird Napoleon bei Waterloo besiegt. Die Herrscher kehren zurück – viele Ideen der Revolution bleiben trotzdem.',
    mapConcept:
      'Frankreich 1789 und Napoleons wichtigste Feldzüge bis 1815. Europa bleibt als Grundkarte stabil; Ausdehnung zeitbezogen weich, Russland- und Waterloo-Route mit Pfeilen.',
    mapDetails: [
      'Paris',
      'Frankreich',
      'Europa um 1812',
      'Russlandfeldzug',
      'Waterloo',
    ],
    imageConcept:
      'Eine geteilte, ruhige Szene: links Nationalversammlung und Erklärung der Rechte, rechts Napoleon über einer Europakarte; kein Schlachtenpanorama.',
    discoveries: [
      {
        label: 'Revolution ordnen',
        title: 'Paris 1789',
        text: 'Die Revolution formulierte neue Rechte und beseitigte Privilegien. Zugleich radikalisierte sie sich, führte Krieg und ließ politische Gegner hinrichten.',
      },
      {
        label: 'Napoleon bewerten',
        title: 'Waterloo 1815',
        text: 'Bei Waterloo endet Napoleons Rückkehr an die Macht. Er verbreitete Rechts- und Verwaltungsreformen, errichtete aber zugleich eine persönliche Herrschaft und führte verlustreiche Eroberungskriege.',
      },
    ],
    quiz: [
      {
        question: 'Was schafft Frankreich 1792 ab?',
        options: ['Die Atlantikschifffahrt', 'Den Buchdruck', 'Die Monarchie'],
        correctIndex: 2,
        explanation:
          '1792 wird Frankreich zur Republik und die Monarchie abgeschafft.',
      },
      {
        question: 'Wo wird Napoleon 1815 endgültig besiegt?',
        options: ['Auf dem Lechfeld', 'Bei Zama', 'Bei Waterloo'],
        correctIndex: 2,
        explanation:
          'Die Niederlage bei Waterloo beendet Napoleons Rückkehr an die Macht.',
      },
    ],
  },
];

const historiaEpisode2ScenesOriginal: HistoriaScene[] = episode2Scenes.map(
  (scene) => {
    const mapRevision = scene.id >= 6 && scene.id <= 10 ? '?v=20260910b' : '';

    return {
      ...scene,
      ...secondaryMedia[scene.id],
      ...videoMedia[scene.id],
      mainImage: `${episode2Asset}/main/scene${String(scene.id).padStart(2, '0')}.jpg`,
      imageSequence:
        scene.id === 12
          ? [
              {
                src: `${episode2Asset}/secondary/scene12-prague.jpg`,
                at: 0,
                title: 'Der Prager Fenstersturz',
                subtitle:
                  '1618 werfen böhmische Protestanten kaiserliche Statthalter aus einem Fenster.',
              },
              {
                src: `${episode2Asset}/main/scene12.jpg`,
                at: 0.34,
                title: scene.imageTitle,
                subtitle: scene.imageSubtitle,
              },
              {
                src: `${episode2Asset}/secondary/scene12.jpg`,
                at: 0.7,
                title: 'Verhandeln statt kämpfen',
                subtitle:
                  'In Münster und Osnabrück entsteht der Westfälische Friede.',
              },
            ]
          : undefined,
      secondaryImage:
        scene.id === 12 ? undefined : secondaryMedia[scene.id]?.secondaryImage,
      secondaryImageTitle:
        scene.id === 12
          ? undefined
          : secondaryMedia[scene.id]?.secondaryImageTitle,
      secondaryImageSubtitle:
        scene.id === 12
          ? undefined
          : secondaryMedia[scene.id]?.secondaryImageSubtitle,
      mapImage: `${episode2Asset}/maps/scene${String(scene.id).padStart(2, '0')}.svg${mapRevision}`,
      audio: episode2AudioScenes.has(scene.id)
        ? `${episode2Asset}/audio/scene${String(scene.id).padStart(2, '0')}.m4a`
        : undefined,
    };
  },
);

export const historiaEpisode2Scenes: HistoriaScene[] = historiaEpisode2ScenesOriginal.map((scene) =>
  withFishAudio(2, scene),
);
