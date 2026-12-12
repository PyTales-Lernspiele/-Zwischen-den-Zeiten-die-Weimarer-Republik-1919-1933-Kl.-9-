window.ausgaben ||= [];

window.ausgaben[0] = {
  date: "19. Januar 1919",
  year: "1919",
  price: "10 Pfennig",
  place: "Berlin · am Kiosk",
  title: "Ein Exemplar für Marta",
  opening:
    "Mutter zieht ihren guten Mantel an. Der oberste Knopf fehlt. Sie hält den Kragen mit der Hand zusammen. „{name}, heb mir unser Blatt von heute auf. Eins ohne Knick.“ Auf dem Küchentisch liegt ihr Stimmzettel. Als sie so alt war wie du, durfte sie bei keiner Reichstagswahl mitentscheiden. Heute wählt sie mit über die Versammlung, die Deutschland eine Verfassung geben soll. „Wenn Lottes Satz drinsteht, will ich ihn ihr selber vorlesen.“",
  letter:
    "Liebe {name}, deine Mutter hat mir von dem Exemplar erzählt, das du ihr zurücklegst. Leg es obenauf. Mit einer Zeitung, die von unserem Sonntag erzählt, wickelt man morgen keinen Hering ein. Deine Lotte",
  scene: "Mutter und Tochter sehen einander vor dem verschneiten Zeitungskiosk an.",
  deskIntro:
    "Auf dem Setzschiff ist Platz für eine große Geschichte. Mutter möchte wissen, wie sich dieser Morgen für die Frauen vor der Schultür angefühlt hat. Zwei Leute am Kiosk wollen wissen, was sie mit ihrem Zettel tun sollen. Neben dem Winkelhaken liegt ein Bleistiftstummel. Jemand hat damit eine Zeile am Rand der Fahne angestrichen.",
  routes: {
    lokal: {
      lead: "Lotte Kroll, die Näherin aus eurem Hinterhaus, steht schon vor der Schule. Du erinnerst dich an das Gespräch in eurer Küche und an ihren Satz: „In der Kabine gehört die Minute mir.“ Heute trägt sie am Mantel einen Knopf, der genau wie Mutters fehlender aussieht. Bis die Presse anläuft, reicht die Zeit für einen Weg.",
      methods: [
        {
          label: "Mit Marta bis zur Schultür gehen",
          text: "Mutter leiht dir den Arm, obwohl du dachtest, du hättest ihn ihr angeboten. Vor der Tür lässt sie los. Als sie wiederkommt, zeigt sie ihre leeren Hände. „Meinen Namen hat er auf der Liste gesucht. Was ich im Umschlag hatte, hat er nicht gesehen.“ Ihr geht ein Stück zusammen. Erst an der Ecke fragt sie, ob du ihr das versprochene Exemplar noch heute bringen kannst.",
          line: "Vor der Schultür zeigt eine Wählerin ihre leeren Hände. Den Namen habe man auf der Liste gefunden, sagt sie. Den Zettel im Umschlag habe niemand gesehen.",
          bond: "Marta hat dir zuerst von ihrer Stimmabgabe erzählt. Sie erwartet, dass du ihr das erste Blatt persönlich bringst.",
        },
        {
          label: "Mit Lotte den Setzer aufsuchen",
          text: "Lotte kennt die Hintertreppe. In der Setzerei hilft sie dir, die spiegelverkehrten Buchstaben im Satz zu entziffern. Als der Setzer nach ihrem Namen fragt, schaut sie zu den Frauen am Fenster hinaus. „Gib mir mal den Stift.“ Du gehst die Wahlordnung holen. Bei deiner Rückkehr hat Lotte den Stift hinter ihr Ohr gesteckt.",
          line: "Von der Hintertreppe führt der Weg ins Blatt. Heute kam eine Leserin bis an den Setzkasten und bat um einen Stift.",
          bond: "Lotte hat dir den Weg in die Setzerei gezeigt. Über eine Zuschrift will sie künftig mit dir selbst sprechen.",
        },
      ],
    },
  },
  cards: [
    {
      label: "Das Recht zu wählen",
      origin: "Rat der Volksbeauftragten · Reichswahlgesetz",
      excerpt:
        "Die Verordnung vom 30. November 1918 gibt deutschen Frauen und Männern ab dem vollendeten 20. Lebensjahr grundsätzlich das Wahlrecht. Die Mitglieder der Nationalversammlung werden unmittelbar und geheim nach Verhältniswahl gewählt.",
      question: "Welche Zeile gibst du Emil für die Wahlausgabe?",
      answers: [
        "Marta wählt heute mit, wer in der Nationalversammlung die Verfassung ausarbeiten soll.",
        "Marta stimmt heute mit darüber ab, welchen Verfassungstext Deutschland bekommt.",
      ],
      hint: "Lies den letzten Satz im Auszug noch einmal. Wen oder was wählt Marta genau?",
      explain:
        "Marta entscheidet mit, wer einen Sitz in der Nationalversammlung bekommt. Erst die gewählte Versammlung wird über den Verfassungstext beraten.",
      source: "wahlrecht",
      press: {
        title: "Ein Berliner Aufruf in einem Zürcher Blatt",
        text: "Lotte schiebt dir einen Ausschnitt vom November zu. Die Neue Zürcher Zeitung druckte unter „Ausland“ eine Berliner Meldung der Agentur Wolff. Mitglieder der Zentrumsfraktionen hatten einen Aufruf veröffentlicht, an dem auch Vertreter katholischer Frauenbünde beteiligt waren. Darin forderten sie Frauenwahlrecht im Reich, in den Bundesstaaten und in den Gemeinden.",
        question: "Wie führst du den Ausschnitt im Blatt ein?",
        answers: [
          "Die Neue Zürcher Zeitung meldete über die Agentur Wolff, wer das Wahlrecht forderte.",
          "Die Neue Zürcher Zeitung forderte mit den Frauenbünden das Wahlrecht und verbreitete ihren Aufruf über Wolff.",
        ],
        hint: "Folge der Meldung von Berlin nach Zürich. Wer hat den Aufruf verfasst, wer die Nachricht weitergegeben?",
        explain:
          "Die Forderung kam von den Verfassern des Aufrufs. Wolff berichtete am 22. November aus Berlin. Die Zürcher Zeitung druckte die Meldung zwei Tage später. Ob die Redaktion den Aufruf unterstützte, bleibt offen.",
        source: "nzz1918",
      },
    },
    {
      label: "Der gestempelte Umschlag",
      origin: "Reichsamt des Innern · Wahlordnung",
      excerpt:
        "Nach § 37 nimmt die Wählerin einen gestempelten Umschlag. Im Nebenraum oder am Nebentisch steckt sie den Stimmzettel hinein. Am Vorstandstisch nennt sie ihren Namen. Der Wahlvorsteher legt den Umschlag ungeöffnet in die Urne.",
      question: "Du hast nur die Wahlordnung vor dir. Welche Zeile kannst du setzen?",
      answers: [
        "Für das Einlegen des Zettels sieht die Wahlordnung einen geschützten Platz vor.",
        "In unserer Schule stecken die Wählerinnen ihren Zettel in einem eigenen Nebenraum in den Umschlag.",
      ],
      hint: "Achte auf das Wort „oder“. Steht hier, welche Möglichkeit die Schule gewählt hat?",
      explain:
        "Die Wahlordnung erlaubt einen Nebenraum oder einen Nebentisch. Wenn du beschreiben willst, wie es in der Schule aussah, kannst du Marta fragen.",
      source: "wahlordnung",
    },
  ],
  stories: [
    {
      title: "Heute zählt auch Martas Stimme",
      deck: "Eine Wählerin aus dem Hinterhaus geht zur Wahl der Nationalversammlung.",
      text: "Marta hat ihren Zettel von zu Hause mitgebracht. Zum ersten Mal kann sie bei einer Wahl für ganz Deutschland ihre Stimme abgeben. Auch ihre Nachbarinnen können heute mitentscheiden, wer an der neuen Verfassung arbeiten wird. Im Wahlraum wird Martas Name in der Liste gesucht. Wen sie gewählt hat, behält sie für sich.",
      consequence:
        "Marta streicht die Seite auf dem Küchentisch glatt. Ihren Namen sieht sie sofort. Dann fährt ihr Finger die ganze Spalte noch einmal hinunter.",
      source: "wahlrecht",
    },
    {
      title: "Wozu der Umschlag einen Stempel trägt",
      deck: "Ein Gang vom Eingang der Schule bis zur Wahlurne.",
      text: "Wer heute zur Wahl kommt, erhält einen gestempelten Umschlag. Am geschützten Tisch kommt der mitgebrachte Stimmzettel hinein. Vorne wird der Name mit der Liste verglichen. Der Wahlvorsteher nimmt den Umschlag und legt ihn ungeöffnet in die Urne. In welcher Hand der Zettel gesteckt hat, ist beim Auszählen nicht mehr zu sehen.",
      consequence:
        "Eine Käuferin am Kiosk nimmt das Blatt mit zur Schule. Marta liest dir am Abend die Anleitung fast fehlerfrei vor. Bei der letzten Zeile hebt sie den Kopf. Sie hatte auf eine andere gewartet.",
      source: "wahlordnung",
    },
  ],
  sources: [
    {
      id: "wahlrecht",
      title:
        "Verordnung über die Wahlen zur verfassunggebenden deutschen Nationalversammlung, 30.11.1918, §§ 1–2",
      url: "https://www.digitale-sammlungen.de/de/view/bsb00000144?page=11",
      note: "RGBl. 1918, S. 1345. Hier im Handbuch der verfassunggebenden deutschen Nationalversammlung, Berlin 1919, S. 10. Das Handbuch bestätigt den tatsächlichen Wahltag 19. Januar auf S. 293. Bayerische Staatsbibliothek.",
    },
    {
      id: "wahlordnung",
      title:
        "Wahlordnung für die Wahlen zur verfassunggebenden deutschen Nationalversammlung, 30.11.1918, § 37",
      url: "https://www.digitale-sammlungen.de/de/view/bsb00000144?page=39",
      note: "Handbuch der verfassunggebenden deutschen Nationalversammlung, Berlin 1919, S. 38. Der Paragraph beschreibt Umschlag, geschützten Platz, Namensprüfung und Urne.",
    },
    {
      id: "nzz1918",
      title: "Neue Zürcher Zeitung, 24.11.1918, S. 2, „Ausland“",
      url: "https://impresso-project.ch/app/page/NZZ-1918-11-24-a-p0002",
      note: "Bericht der Agentur Wolff aus Berlin vom 22.11. über einen Aufruf von Mitgliedern der Zentrumsfraktionen. Bestandskennung NZZ-1918-11-24-a-p0002. Eine Parteiforderung, kein Gesetzestext.",
    },
    {
      id: "nzztext",
      title: "Neue Zürcher Zeitung, 24.11.1918, S. 2 · Transkription",
      url: "https://github.com/hipe-eval/HIPE-2022-data/blob/147f5bc3c7fb7e5c6b024a9ffd6503cd019fb9ea/data/v2.1/hipe2020/de/HIPE-2022-v2.1-hipe2020-train-de.tsv#L50235-L50576",
      note: "HIPE 2022, Fassung 2.1, Bestand HIPE 2020. Die wissenschaftlich annotierte Zeitungsseite nennt Datum, Agentur und Forderungen im Wortlaut. Die Wörter stehen im Korpus einzeln untereinander.",
    },
    {
      id: "wahltext",
      title: "Handbuch 1919 · erschlossener Volltext",
      url: "https://github.com/deutschestextarchiv/reichstagsprotokolle/blob/34f2489f4fbaa396fcedcee938ed0ccdcc78f6b6/data/bsb00000144.txt.xml",
      note: "BSB-Digitalisierung, kuratiert im Zentrum für digitale Lexikographie der deutschen Sprache. Die Bildnummern 11 und 39 entsprechen den gedruckten Seiten 10 und 38. Die automatische Texterkennung enthält Lesefehler.",
    },
  ],
};

window.ausgaben[2] = {
  date: "8. Juli 1927",
  year: "1927",
  price: "10 Reichspfennig",
  place: "Berlin · Lesestube am Kiosk",
  title: "Die Stühle nach sechs",
  opening:
    "Aus drei Obstkisten hat Lotte ein Regal gebaut. Auf der obersten liegt ein Paar Kinderhandschuhe, seit März liegengeblieben. Die Lesestube hinter dem Kiosk hat jetzt zwölf Stühle und vierzehn Leserinnen. Auf dem Tisch liegt die Nachricht aus dem Reichstag. Die Arbeitslosenversicherung ist gestern beschlossen worden. Lotte hat ihre Näharbeit mitgebracht. Sie verdient nach Stück. Als jemand die Tür für die Abendrunde schließen will, steckt sie den Schuh dazwischen. Die Frauen von der Spätschicht sind noch unterwegs.",
  letter:
    "Liebe {name}, eure Ausgabe von Martas Wahltag liegt bei ihr noch immer oben in der Schublade. Heute lese ich einer Frau aus der Nähstube nach Feierabend vor, weil sie kleine Schrift schlecht sieht. Wenn die Tür um sechs zugeht, nützt ihr der schönste Artikel nichts. Deine Lotte",
  scene:
    "Zwei Frauen lesen vor dem Kiosk eine Zeitung, die auf einem hölzernen Lesepult liegt.",
  deskIntro:
    "Gleich wird gesetzt. Auf der Fahne steht „Versicherung für alle?“ Das Fragezeichen ist winzig. Eine Leserin will das Blatt an ihren Bruder schicken, der seine Arbeit verloren hat. Lotte legt daneben die Karte mit der neuen Öffnungszeit. Die möchte sie morgen früh am Kiosk lesen können.",
  routes: {
    lokal: {
      lead: "Du sitzt mit dem Notizbuch auf dem Fensterbrett. In der Runde ruft einer „Seit gestern sind wir versichert!“ Lotte will wissen, was ein Beschluss mit einer Auszahlung zu tun hat. In zehn Minuten stimmt die Lesestube über eine spätere zweite Runde ab.",
      methods: [
        {
          label: "Die verspäteten Leserinnen zur Abstimmung holen",
          text: "Die ersten zwei Frauen siehst du schon an der Ecke. Du hältst ihnen die Tür auf. Lotte lässt den Antrag noch einmal vorlesen. Die Hände gehen hoch. Schon am nächsten Donnerstag gibt es eine zweite Lesestunde nach der Spätschicht. Lotte übernimmt den Schlüssel. Als ihr die neue Zeit an die Tür schreibt, holt endlich jemand die Kinderhandschuhe ab.",
          line: "Zwei Frauen kommen in Arbeitskleidern in die Lesestube. Für sie wird der Antrag auf eine zweite Lesestunde noch einmal vorgelesen.",
          bond: "Lotte merkt sich, dass du auf ihre Kolleginnen gewartet hast. Zur Abendrunde lässt sie dir einen Stuhl frei.",
        },
        {
          label: "Den Bericht mit einem Erwerbslosen lesen",
          text: "Hinter dem Ofen sitzt ein Buchbinder mit seiner Tochter. Ihr lest die Stelle über den Rechtsanspruch zweimal. Er streicht den Satz über die Voraussetzungen an. „Das sag ich meinem Bruder selber.“ Nebenan stimmen die Mitglieder für eine zweite Lesestunde nach der Spätschicht. Der Buchbinder holt zwei weitere Stühle aus dem Hof.",
          line: "Ein Buchbinder aus dem Hof hat einen Bleistiftstrich unter das Wort »Voraussetzungen« gesetzt. Er möchte seinem Bruder den Bericht schicken.",
          bond: "Der Buchbinder schickt dir später Berichtigungen. Lotte lässt dir seine Briefe auf dem Fensterbrett liegen.",
        },
      ],
    },
    verlag: {
      lead: "Die Lesestube führt ein Heft. Zwölf Stühle sind darin verzeichnet, zwei kaputte Lampendochte und sieben Pfennige für eine neue Kreide. Nach sechs kostet der Raum Licht. Eine zweite Runde bedeutet auch eine zweite Schicht für jemanden mit Schlüssel.",
      methods: [
        {
          label: "Mit Lotte die Spätschicht durchrechnen",
          text: "Du ziehst den Heftumschlag von der Lampe weg und rechnest mit Lotte. Eine gemeinsame Lesekopie kann die Runde behalten. Ihr schreibt auf, wer zum Schließen bleibt. Jetzt ist der Antrag so genau, dass die Mitglieder darüber abstimmen können. Er bekommt die Mehrheit. Ab Montag hängt ein neuer Plan, am Donnerstag schließt Lotte später ab.",
          line: "Auch das Licht kostet Geld. Im Heft der Lesestube steht nun neben jeder Abendrechnung, wer nach der letzten Runde abschließt.",
          bond: "Lotte nimmt dich ins Kassenheft der Lesestube auf. Die Abrechnung geht künftig auch über deinen Tisch.",
        },
        {
          label: "Den Setzer zur Abendrunde bitten",
          text: "Du bittest den Setzer herunter. Er sagt, was ein zweiter Anschlag tatsächlich kostet. Zwei Frauen bieten an, die Uhrzeit von Hand auf die übrigen Aushänge zu schreiben. Die Mitglieder stimmen zu. Am Donnerstag beginnt die zweite Runde nach der Spätschicht. Der Setzer reicht den Frauen einen flachen Bleistift, den man hinterm Ohr tragen kann.",
          line: "Zwei Leserinnen beschriften die Anschläge der Lesestube von Hand. So spart die kleine Kasse den zweiten Druck.",
          bond: "Der Setzer rechnet dir an, dass du ihn vor dem Beschluss gefragt hast. Für Kostenanschläge gibt er dir künftig sein Heft.",
        },
      ],
    },
  },
  cards: [
    {
      label: "Die Stimmen im Reichstag",
      origin: "Stenographischer Bericht · Reichstag",
      excerpt:
        "Bei der Schlussabstimmung am 7. Juli gaben die Abgeordneten Karten ab. Reichstagspräsident Löbe teilte das Ergebnis mit. Das Gesetz über Arbeitsvermittlung und Arbeitslosenversicherung war angenommen.",
      question: "Welche Schlagzeile trägt das Protokoll vom 7. Juli?",
      answers: [
        "Die Arbeitslosenversicherung findet eine Mehrheit im Reichstag",
        "Arbeitslosenversicherung seit dem 7. Juli in Kraft",
      ],
      hint: "Löbe nennt das Ergebnis einer Abstimmung. Findest du auch ein Datum für den Beginn der Versicherung?",
      explain:
        "Am 7. Juli stimmte der Reichstag zu. Ab wann das Gesetz gilt und wer Unterstützung bekommt, musst du im verkündeten Gesetz nachlesen.",
      source: "abstimmung",
    },
    {
      label: "Der Einwand aus den Bänken",
      origin: "Stenographischer Bericht · Debatte vom 5. Juli",
      excerpt:
        "In der Beratung unterscheidet der Abgeordnete Schneider (Berlin) den Versicherungsanspruch von der bisherigen Fürsorge. Bei erfüllten Voraussetzungen soll die Unterstützung ohne Bedürftigkeitsprüfung gezahlt werden. Ein Zwischenruf erinnert an Bedingungen wie Arbeitsfähigkeit und Arbeitswilligkeit.",
      question: "Was schreibst du dem Buchbinder über die Debatte?",
      answers: [
        "Schneider zufolge sollen Versicherte unter bestimmten Bedingungen Hilfe erhalten, ohne ihre Armut nachzuweisen.",
        "Wer arbeiten kann und will, erfüllt laut Debatte bereits alle Bedingungen für die Unterstützung.",
      ],
      hint: "Im Zwischenruf werden zwei Bedingungen genannt. Ist das schon eine vollständige Liste?",
      explain:
        "Schneider erklärt den Unterschied zur Fürsorge. Der Zwischenruf nennt Beispiele für Bedingungen. Ob der Buchbinder selbst einen Anspruch hat, ist damit noch offen.",
      source: "debatte",
    },
  ],
  stories: [
    {
      title: "Ein Anspruch bekommt eine Mehrheit",
      deck: "Gestern stimmte der Reichstag über die Arbeitslosenversicherung ab.",
      text: "Der Reichstag hat das Gesetz über Arbeitsvermittlung und Arbeitslosenversicherung angenommen. Darüber entschieden die gewählten Abgeordneten in namentlicher Abstimmung. Für Versicherte soll bei Erwerbslosigkeit unter bestimmten Voraussetzungen ein Anspruch auf Unterstützung entstehen. Eine Auszahlung kann man aus dem gestrigen Beschluss allein noch nicht verlangen. Wer den Beschluss nachlesen möchte, findet den Bericht am Kiosk.",
      consequence:
        "Am Kiosk kommt ein Mann mit einem gefalteten Briefumschlag vorbei. Ob du die Stelle für seinen Bruder noch einmal unterstreichen könntest. Die neue Lesezeit steht nur an der Tür. Lotte schreibt sie auf drei Zettel für die Nähstube.",
      source: "abstimmung",
    },
    {
      title: "Donnerstags bleibt die Tür länger auf",
      deck: "Die Mitglieder der Lesestube richten eine zweite Runde nach der Spätschicht ein.",
      text: "Was ändert die neue Versicherung für einen Erwerbslosen? Über die Voraussetzungen haben sich in dieser Woche schon die Abgeordneten gestritten. In der Stube hinter unserem Kiosk will man den Bericht gemeinsam lesen. Bisher waren die Plätze längst leergeräumt, wenn die Frauen von der Spätschicht kamen. Heute stimmte die Runde über eine spätere Lesezeit ab. Der Vorschlag bekam die Mehrheit. Am nächsten Donnerstag hat Lotte Kroll den Schlüssel.",
      consequence:
        "Lotte hängt die aufgeschlagene Zeitung von innen an die Scheibe. Am Donnerstag kommen zwei Frauen, die noch nie mit am Tisch saßen. Der Buchbinder muss seinem Bruder den Reichstagsbeschluss in einem eigenen Brief erklären.",
      source: "debatte",
    },
  ],
  sources: [
    {
      id: "abstimmung",
      title:
        "Verhandlungen des Reichstags, Bd. 393, 336. Sitzung, 7.7.1927, S. 11368",
      url: "https://www.digitale-sammlungen.de/de/view/bsb00000077?page=1365",
      note: "Der stenographische Bericht verzeichnet die Annahme der Arbeitslosenversicherung. Das amtliche Gesetz trägt das Datum 16.7.1927 (RGBl. I, S. 187). Die Spielausgabe vom 8. Juli berichtet über die Abstimmung des Vortags.",
    },
    {
      id: "debatte",
      title:
        "Verhandlungen des Reichstags, Bd. 393, 334. Sitzung, 5.7.1927, S. 11276",
      url: "https://www.digitale-sammlungen.de/de/view/bsb00000077?page=1273",
      note: "Beitrag Schneider (Berlin) und Zwischenruf Rädel zum Versicherungsanspruch und zu den Leistungsvoraussetzungen. Die Stube, ihre Mitglieder und ihre Abstimmung sind für das Viertelblatt erfunden.",
    },
    {
      id: "protokolltext",
      title: "Reichstagsprotokolle 1927 · erschlossener Volltext",
      url: "https://raw.githubusercontent.com/deutschestextarchiv/reichstagsprotokolle/34f2489f4fbaa396fcedcee938ed0ccdcc78f6b6/data/bsb00000077.txt.xml",
      note: "BSB/ZDL, Deutsches Textarchiv. Gedruckte Seiten 11276 und 11368, Bilder 1273 und 1365. Das XML enthält die Transkription des gesamten Bandes.",
    },
  ],
};
