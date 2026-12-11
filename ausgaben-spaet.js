window.ausgaben ||= [];

window.ausgaben[1] = {
  date: "22. November 1923",
  year: "1923",
  price: "50 Milliarden Papiermark",
  place: "Pauls Kiosk",
  title: "Was ein Strich noch wert ist",
  opening:
    "An Pauls Kiosk hängt der Bleistift jetzt an einer Schnur. Früher brauchte er ihn zum Anschreiben. Heute streicht er damit Preise durch. Deine Mutter hat das Viertelblatt schon für die ganze Woche bezahlt. Paul hält die heutige Nummer fest. „Wenn ich sie ihr gebe, fehlt sie mir beim Papierhändler.“ Auf dem Rücken ihrer Bezugskarte stehen sieben Striche. Drei davon hat Marta mit blauem Zwirn nachgestickt. Die Tinte war verwischt.",
  letter:
    "Liebe {name}, mein Bruder wollte Martas Karte zerschneiden. Ich habe sie ihm abgenommen. Kannst du auf eurer ersten Seite einmal so schreiben, dass ich weiß, was ich mit dem Zettel anfangen soll? Deine Lotte",
  scene:
    "In der Druckerei setzt eine junge Frau Buchstaben aus dem Setzkasten. Hinter ihr bedient ein Mann die Presse, an den Fenstern stapeln sich Papierbogen.",
  deskIntro:
    "Emil hat die Zahl für den Ladenpreis schon gesetzt. Eine zweite Zahl auf der Seite hält er für ein schlechtes Versprechen. Auf seinem Tisch liegen ein Oktoberblatt aus Berlin und der Bericht aus dem Reichstag vom heutigen Nachmittag. Bevor die letzte Straßenbahn kommt, reicht der Satz für eine große Geschichte.",
  routes: {
    lokal: {
      lead: "Marta hat Lottes Jacke geflickt. Lotte hat dafür die Zeitung mit ihr geteilt. Auf Pauls Liste steht nur eine Käuferin. Wen begleitest du?",
      methods: [
        {
          label: "Mit Marta die Bezugskarte prüfen",
          text: "Paul schiebt die Karte unter das Licht. Er erkennt seinen eigenen Knick an der Ecke. Neben dem Knick steht das Datum der Zahlung. Was bei einer Preiserhöhung gelten soll, hat niemand vermerkt. Paul legt seine Hand aufs letzte Bündel. Marta nimmt dich beiseite. „Wenn du von der Karte schreibst, lass den Flicken aus dem Spiel. Was Lotte und ich einander geben, geht die Straße nichts an.“",
          bond: "Marta vertraut dir ihre Bezugskarte an. Sie weiß, dass du eine private Abmachung für dich behältst.",
        },
        {
          label: "Mit Paul zum Papierlager gehen",
          text: "Der Händler hält einen Bogen neben einen Geldschein. „Das Papier hier kann ich morgen verkaufen. Was kann ich morgen mit dem da?“ Auf der Treppe gibt Paul zu, wem er gestern noch auf Kredit ein Blatt hingehängt hat. Du schließt dein Heft, bevor er den Namen sagt.",
          bond: "Paul erkennt dein geschlossenes Notizheft wieder. Seither sagt er dir auch, wo seine Rechnungen nicht aufgehen.",
        },
      ],
    },
    verlag: {
      lead: "Im Kassenbuch hat Emil die offenen Bezugskarten als Schulden eingetragen. Paul hat sie als verkaufte Zeitungen gezählt. Beide haben für dieselben sieben Striche eine Rechnung.",
      methods: [
        {
          label: "Die Karten mit Paul einzeln abrechnen",
          text: "Ihr legt für jede bezahlte Ausgabe ein kleines Stück Blindmaterial aus Emils Setzkasten auf den Ladentisch. Am Ende fehlen drei Münzen für neues Papier. Paul schreibt seinen Anteil daneben. Neben deinen setzt er zum ersten Mal keinen Bleistiftstrich, sondern Tinte.",
          bond: "Paul hat deinen Anteil mit Tinte ins Kassenbuch geschrieben. Er betrachtet dich als jemanden, mit dem sich verbindlich rechnen lässt.",
        },
        {
          label: "Mit Emil den Umfang neu kalkulieren",
          text: "Emil faltet einen Bogen zweimal. Aus weniger Papier lassen sich mehr dünne Hefte machen. Dafür muss ein Teil der Anzeigen auf die nächste Nummer warten. Du übernimmst den Gang zu den Geschäftsleuten. Emil legt dir den Schlüssel zum Papierschrank hin.",
          bond: "Emil lässt dich an den Papierschrank. Die unangenehmen Gespräche mit den Anzeigenkunden hast du ihm abgenommen.",
        },
      ],
    },
  },
  cards: [
    {
      label: "Die kleine Zeile am Zeitungskopf",
      origin: "Historische Zeitung · Berliner Abendblatt vom 13. Oktober",
      excerpt:
        "Im Kopf der Deutschen Allgemeinen Zeitung verlangt der Verlag von Bestellern, auch spätere notwendige Erhöhungen während der Bezugszeit zu bezahlen. Die Klausel steht über den Nachrichten.",
      question: "Was kannst du damit über Martas Karte belegen?",
      answers: [
        "Ein Berliner Verlag verlangte Nachzahlungen. Für Martas Viertelblatt-Karte gilt seine Klausel nicht automatisch.",
        "Jede Berliner Zeitung durfte bereits verkaufte Exemplare ein zweites Mal berechnen.",
      ],
      explain:
        "Herausgeber und Datum grenzen den Beleg ein. Eine Geschäftsbedingung der DAZ vom Oktober verrät weder den Novemberpreis noch die Bedingungen am fiktiven Kiosk.",
      source: "daz",
    },
    {
      label: "Das Heft des Parlamentsberichterstatters",
      origin: "Amtlicher Hintergrund · Bericht aus der Reichstagssitzung",
      excerpt:
        "Stresemann spricht über die Verzweiflung in Berlin während der Geldentwertung und nennt den 15. November als Beginn der Rentenmark. Er verbindet ihre Stabilität mit einem ausgeglichenen Staatshaushalt.",
      question: "Welchen Satz trägt dieser Beleg?",
      answers: [
        "Die Regierung setzt auf eine neue Währung. Ob Marta ihr Blatt bekommt, müssen wir vor Ort klären.",
        "Seit dem 15. November hat jeder Berliner Haushalt Rentenmark und sein Erspartes zurück.",
      ],
      explain:
        "Eine Regierungserklärung belegt den Zeitpunkt und den politischen Anspruch. Was Menschen am Kiosk tatsächlich besitzen, sagt sie nicht.",
      source: "stresemann",
    },
  ],
  stories: [
    {
      title: "Sieben Striche für sieben Zeitungen",
      deck: "Was mit vorausbezahlten Blättern geschieht.",
      text: "Auf der Berliner Deutschen Allgemeinen Zeitung stand im Oktober eine Bedingung für Abonnenten. Wer bestellte, sollte auch Erhöhungen während der Bezugszeit tragen. Auf unseren Bezugskarten steht nur die Zahl der Hefte. Das Viertelblatt löst jeden Strich ein. Wer eine alte Karte hat, kann sie heute am Kiosk vorlegen.",
      consequence:
        "Marta schiebt die Karte wortlos über den Tresen. Diesmal reißt Paul eine Ecke ab und gibt ihr das Blatt. Abends holt Emil den dünneren Papierstapel aus dem Schrank. Für die nächste Nummer reicht er gerade.",
      source: "daz",
    },
    {
      title: "Eine neue Mark am alten Tresen",
      deck: "Was die Rentenmark schon verändert und was offen ist.",
      text: "Seit dem 15. November wird die Rentenmark ausgegeben. Im Reichstag hat der Kanzler heute daran erinnert, wie die Unbeständigkeit des Geldes die Menschen in der Reichshauptstadt zur Verzweiflung brachte. Vor Pauls Tresen ist das keine vergangene Geschichte. Hier zahlt eine Frau mit den gestern verdienten Scheinen. Paul dreht das Schild für sie noch einmal um.",
      consequence:
        "Paul hängt die Seite neben das Preisbrett. Beim dritten Kunden legt er beide Scheinsorten daneben. Marta hält ihre Karte immer noch für ein Versprechen. Mit der Frage, wer sie nun einlöst, geht sie diesmal zu Emil.",
      source: "stresemann",
    },
  ],
  sources: [
    {
      id: "daz",
      title:
        "Deutsche Allgemeine Zeitung, Ausgabe für Groß-Berlin, Abendblatt, 13. Oktober 1923, Nr. 476, S. 1",
      url: "https://zefys.staatsbibliothek-berlin.de/kalender/auswahl/date/1923-10-13/2807323X/",
      note: "Abonnementbedingungen im Zeitungskopf. Die Klausel wird sinngemäß wiedergegeben. Der Ladenpreis des Viertelblatts und die Bezugskarten im Spiel sind erfunden.",
    },
    {
      id: "daz-text",
      title:
        "Deutsche Allgemeine Zeitung, 13. Oktober 1923, Abendblatt, Nr. 476, S. 1 · Text der Staatsbibliothek im Europeana-Newspapers-Korpus",
      url: "https://github.com/EuropeanaNewspapers/ner-corpora/blob/6bf838d23112c255fd81431b1187ab30ef6c2d90/enp_DE.sbb.bio/enp_DE.sbb.bio#L30196-L30383",
      note: "Seitenbezogener Datensatz mit Titelkopf, Seitenverweis und Bezugsbedingungen. Die automatische Texterkennung hat Lesefehler.",
    },
    {
      id: "forschung",
      title:
        "Thomas J. Sargent, The Ends of Four Big Inflations (1982), S. 41–98 · Deutschland-Reihen bei QuantEcon",
      url: "https://github.com/QuantEcon/lecture-python-intro/blob/7646400fc9f224e223aca03ff49ad5749d21497d/lectures/inflation_history.md#L563-L636",
      note: "Die rückblickende Untersuchung arbeitet mit einem Großhandelspreisindex und dem Dollarkurs. Beide Reihen zeigen die Geldentwertung in Deutschland. Der Preis eines Exemplars des erfundenen Viertelblatts gehört zur Spielhandlung.",
    },
    {
      id: "stresemann",
      title:
        "Verhandlungen des Reichstages, 22. November 1923, 392. Sitzung, S. 12185",
      url: "https://www.digitale-sammlungen.de/de/view/bsb00000045?page=450",
      note: "Bayerische Staatsbibliothek. Die Rede Stresemanns belegt den Beginn der Rentenmark am 15. November und die Lage in Berlin. Das Heft des Berichterstatters ist eine Spielsituation.",
    },
  ],
};

window.ausgaben[3] = {
  date: "24. März 1933",
  year: "1933",
  price: "10 Pfennig",
  place: "Im hinteren Satzraum",
  title: "Der Name auf der Rückseite",
  opening:
    "Seit Reichspräsident Hindenburg am 30. Januar Hitler zum Reichskanzler ernannt hat, schließt Emil abends beide Riegel. Seit dem 28. Februar liegt das Adressbuch im Ofenfach, wo schon lange kein Feuer mehr brennt. Heute steht Lotte im Mantel am Setzkasten. Sie hat gestern die Debatte in der Krolloper nicht hören können. Sie will wissen, ob überhaupt jemand Nein gesagt hat. Auf der Rückseite ihres Briefs steht die Adresse ihrer Werkstatt. „Wenn ihr fertig seid, gibst du mir den Zettel zurück?“",
  letter:
    "Liebe {name}, könnt ihr drucken, was gestern gesprochen wurde? Wenn mein Geselle danach fragt, möchte ich ihm etwas in die Hand geben können. Meinen Laden findet er von allein. Lotte Kroll",
  scene:
    "Eine Frau hält eine gefaltete Zeitung fest. Hinter ihr ist der Rollladen am Kiosk geschlossen. Zwei Männer gehen die nasse Straße hinunter.",
  deskIntro:
    "Emil hat die Rückseite des Briefs nach unten gelegt. Die Maschine kann heute nur kurz laufen. Paul will die fertigen Hefte abholen, bevor vor seinem Kiosk wieder Namen aufgeschrieben werden. Auf einer Fahne steht eine Rede, auf der anderen der Beschluss. Beides passt nicht in großer Schrift.",
  routes: {
    lokal: {
      lead: "In der Werkstatt erinnert sich jede anders an den Satz, den jemand draußen vor der Krolloper gehört haben will. Deine Aufzeichnungen aus dem Parlament liegen auf dem Tisch. Lotte hat eine andere Sorge.",
      methods: [
        {
          label: "Die Frage der Werkstatt ohne Adresse notieren",
          text: "Lotte hat euch früher ihr ganzes Ladenschild diktiert. Heute buchstabiert sie das Wort „Nachbarin“. Du gibst ihr den Brief zurück und notierst nur die Frage an die Zeitung. Sie knöpft den Mantel auf und setzt sich neben die Presse, bis du fertig bist.",
          bond: "Lotte hat ihren Brief zurück und bleibt neben dir sitzen. Sie weiß, was mit einer Adresse in deinen Händen geschieht.",
        },
        {
          label: "Paul die Meldung laut gegenlesen lassen",
          text: "Paul bleibt an einem einzigen Wort hängen. „Die Deutschen haben beschlossen. Bin ich hier die Deutschen?“ Du streichst die Zeile. Jetzt steht da, welches Organ abgestimmt hat und welche Abgeordneten widersprachen. Er liest den Satz zweimal, bis er ihn am Kiosk sagen kann.",
          bond: "Paul hat deinen Satz korrigiert. Am Tresen benutzt er die Worte, die ihr gemeinsam geprüft habt.",
        },
      ],
    },
    verlag: {
      lead: "Eine Kiste für Verkaufshefte steht fertig. Daneben die alte Liste mit den Stammkunden. Emil fragt, ob er diesmal ausnahmsweise mit zum Kiosk soll.",
      methods: [
        {
          label: "Mit Emil die Liste aus der Kiste nehmen",
          text: "Die Auflage lässt sich nach Stück zählen. Dafür braucht Paul keine Namen. Emil holt einen Klebestreifen, setzt sich dir gegenüber und klebt die gerissene Kistenecke. Es ist das erste Mal seit Wochen, dass ihr wieder schweigend arbeiten könnt.",
          bond: "Emil zählt mit dir Stücke statt Adressen. Du bist die Person, der er die letzte Kiste übergibt.",
        },
        {
          label: "Mit Paul eine letzte Abholung vereinbaren",
          text: "Paul rechnet aus, wie viele Hefte unter seinen Arm passen. „Ein Gang. Die andere Hälfte holt ihr ab.“ Du trägst die Restauflage auf deine Seite im Buch. Zum ersten Mal schließt Paul die Kasse, obwohl du noch im Raum bist.",
          bond: "Paul verlässt sich darauf, dass du den Rest der Auflage selbst verantwortest. Er kommt zu der verabredeten Zeit.",
        },
      ],
    },
  },
  cards: [
    {
      label: "Die Gegenstimme",
      origin: "Amtlicher Hintergrund · Stenographischer Bericht des Reichstags",
      excerpt:
        "Am 23. März begründet Otto Wels für die SPD die Ablehnung des Ermächtigungsgesetzes. Er spricht von der Verfolgung der Sozialdemokratie und von der Presse, deren Bewegungsfreiheit verloren gegangen sei.",
      question: "Wessen Haltung kannst du aus der Rede erkennen?",
      answers: [
        "Wels begründete öffentlich das Nein der SPD. Seine Rede belegt den Widerspruch unter Verfolgung.",
        "Jede gewählte Partei konnte an der Sitzung teilnehmen und ihre Meinung frei verbreiten.",
      ],
      explain:
        "Das Protokoll bewahrt die Worte des Redners. Die KPD-Abgeordneten konnten ihre Mandate nicht ausüben, auch viele SPD-Abgeordnete fehlten infolge der Verfolgung.",
      source: "wels",
      press: {
        title: "Eine Zeitung aus Riga fragt nach",
        text: "Jaunākās Ziņas berichtete am 1. März auf Seite 1 aus Berlin. Ausländische Journalisten hatten nach Belegen für den Vorwurf gefragt, die SPD sei am Reichstagsbrand beteiligt gewesen. Laut Bericht konnte der Regierungsvertreter keine direkte Verbindung nachweisen. Zugleich meldete das Blatt, dass sozialdemokratische Zeitungen verboten waren.",
        question: "Was erfährst du hier zusätzlich zu Wels’ Rede?",
        answers: [
          "Schon vor der Wahl am 5. März meldete eine Zeitung außerhalb Deutschlands Druck auf die SPD-Presse. Nach dem Beleg für den Vorwurf musste jemand eigens fragen.",
          "Die Redaktion in Riga hatte selbst ermittelt, wer den Reichstag angezündet hatte.",
        ],
        explain:
          "Der Zeitungsbericht unterscheidet den Vorwurf, die Rückfrage und die Antwort. Drei Wochen später spricht Wels im Reichstag von den Folgen der Verfolgung. Über die Brandursache geben diese beiden Quellen keine eigene Auskunft.",
        source: "riga",
      },
    },
    {
      label: "Zwei Zahlenkolonnen",
      origin: "Amtlicher Hintergrund · Ergebnis der namentlichen Abstimmung",
      excerpt:
        "Der Sitzungsbericht nennt zunächst ein vorläufiges Ergebnis. In der abschließenden Auszählung stehen 444 Ja und 94 Nein. Alle abgegebenen Nein-Stimmen kamen aus der SPD.",
      question: "Was gehört unter die Zahlen?",
      answers: [
        "Es sind Stimmen von Abgeordneten unter Bedingungen des Terrors. Die Zahlen messen keine freie Zustimmung der Bevölkerung.",
        "Am 23. März stimmte die Bevölkerung in geheimer Wahl über Hitlers Ernennung ab.",
      ],
      explain:
        "Die Reichstagswahl fand am 5. März bereits unter Terror und Verfolgung statt. Am 23. März stimmte der Reichstag über ein Gesetz ab. Am 24. März wurde es verkündet.",
      source: "stimmen",
    },
  ],
  stories: [
    {
      title: "Wer gestern Nein sagte",
      deck: "Otto Wels begründet im Reichstag den Widerspruch der SPD.",
      text: "In der Krolloper hat Otto Wels am Donnerstag für die SPD gesprochen. Er erinnerte an Verfolgungen und daran, wie wenig Bewegungsfreiheit der Presse noch blieb. 94 anwesende Sozialdemokraten stimmten gegen das Gesetz. Die KPD-Abgeordneten konnten ihre Mandate nicht wahrnehmen. Auf die Frage aus einer Werkstatt in unserem Viertel lautet die Antwort: Ja, es gab Widerspruch. Das Gesetz wurde angenommen.",
      consequence:
        "Lotte nimmt zwei Exemplare. In eines schlägt sie den Ärmel ein, den sie noch säumen muss. Das andere legt sie offen auf den Arbeitstisch ihres Gesellen. Paul trägt den Stapel mit der Überschrift nach innen hinaus.",
      source: "wels",
    },
    {
      title: "Wer jetzt Gesetze machen kann",
      deck: "Was die Entscheidung vom 23. März für die nächsten Beschlüsse bedeutet.",
      text: "444 Abgeordnete stimmten für das Ermächtigungsgesetz, 94 dagegen. Mit dem heute verkündeten Gesetz kann die Reichsregierung auch ohne Zustimmung des Reichstags Gesetze beschließen, die von der Verfassung abweichen können. Schon die Verordnung vom 28. Februar hat unter anderem die Pressefreiheit außer Kraft gesetzt. Wer die Namen auf dieser Seite sucht, findet die verantwortlichen Staatsorgane: Das Gesetz ermächtigt die Regierung. Der Reichstag hat es beschlossen.",
      consequence:
        "Emil streicht im Korrekturabzug das Wort „Regierung“ mit dem Fingernagel nach. „Damit ich's meinen Jungen erklären kann.“ Als Lotte nach der Rede fragt, blättert er vergeblich um. Er setzt sich mit ihr auf die Stufe und erzählt, was er gelesen hat.",
      source: "gesetz",
    },
  ],
  sources: [
    {
      id: "wels",
      title:
        "Verhandlungen des Reichstages, 23. März 1933, 2. Sitzung, Rede von Otto Wels, S. 33",
      url: "https://www.digitale-sammlungen.de/de/view/bsb00000141?page=37",
      note: "Bayerische Staatsbibliothek. Wels begründete die Ablehnung des Gesetzes durch die SPD und sprach von der eingeschränkten Presse.",
    },
    {
      id: "stimmen",
      title:
        "Verhandlungen des Reichstages, 23. März 1933, 2. Sitzung, Schlussabstimmung, S. 45",
      url: "https://www.digitale-sammlungen.de/de/view/bsb00000141?page=49",
      note: "Die abschließende namentliche Auszählung ergab 444 Ja und 94 Nein. Das zunächst mündlich mitgeteilte Ergebnis auf S. 40 war vorläufig.",
    },
    {
      id: "gesetz",
      title:
        "Reichstag, VIII. Wahlperiode, Drucksache Nr. 6 vom 21. März 1933, Gesetzesvorlage, Art. 1–2",
      url: "https://www.digitale-sammlungen.de/de/view/bsb00000141?page=152",
      note: "Die Vorlage enthält die neue Befugnis der Reichsregierung. Nach dem Beschluss am 23. März erschien das Gesetz zur Behebung der Not von Volk und Reich am 24. März 1933 im Reichsgesetzblatt I, S. 141.",
    },
    {
      id: "riga",
      title:
        "Jaunākās Ziņas (Riga), 1. März 1933, Nr. 49, S. 1 · Korrespondenz aus Berlin",
      url: "https://github.com/nfreire/HistoricalNewspapersCorpus/tree/e5b32a4c4fcca193dcb72212b2526309ee7fda3c/jaunakas_zinas/1933/19330301",
      note: "Nationalbibliothek Lettlands und Europeana Newspapers. Der Direktlink führt zur Ausgabe mit Metadaten und seitenweise erfasstem Text. Im OCR-Archiv enthält jaunakas_zinas_19330301_1.txt den Bericht. Im Spiel steht eine deutsche Inhaltswiedergabe des lettischen Textes.",
    },
    {
      id: "wahl1933",
      title:
        "Peter Selb und Simon Munzert, Examining a Most Likely Case for Strong Campaign Effects: Hitler’s Speeches and the Rise of the Nazi Party, 1927–1933, Forschungsfassung, S. 13–14",
      url: "https://raw.githubusercontent.com/simonmunzert/hitler-speeches/5b3e14bd9ac3d66b44445c9e1b9f58ab2ae76009/preprint.pdf#page=14",
      note: "Die Studie datiert Hitlers Ernennung zum Regierungschef auf den 30. Januar und die Reichstagswahl auf den 5. März. Sie beschreibt den Wechsel der NSDAP von Wahlwerbung zur Unterdrückung ihrer Gegner nach der Ernennung.",
    },
    {
      id: "verordnung",
      title:
        "Verordnung des Reichspräsidenten zum Schutz von Volk und Staat, 28. Februar 1933, Reichsgesetzblatt I, S. 83, § 1",
      url: "https://nuremberg.law.harvard.edu/documents/4905",
      note: "Englische Prozessabschrift, Harvard Law School Library, Nuremberg Trials Project, Dokument 4905. Grundrechte einschließlich der Presse- und Versammlungsfreiheit wurden außer Kraft gesetzt.",
    },
  ],
};
