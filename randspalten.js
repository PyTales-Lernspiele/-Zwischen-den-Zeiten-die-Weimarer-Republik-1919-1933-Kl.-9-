"use strict";

// Die kleinen Mitteilungen sind Zusagen des fiktiven Viertelblatts.
// Der gedruckte Wortlaut und die spätere Antwort wandern in die gespeicherte Ausgabe.
const randspalten = {
  1923: {
    lokal: {
      question:
        "Paul lässt ein Freiexemplar springen. Wo erreicht es die Leute, die es sich heute nicht leisten können?",
      options: [
        {
          title: "Leseplatz im Hof",
          text: "Ein Exemplar liegt bis zum Abend auf der Bank im zweiten Hof. Bitte dort lassen.",
          result:
            "Lotte trägt die Bank unters Vordach. Bis zum Abend ist die rechte Ecke des Blatts vom vielen Umblättern ganz grau.",
          reply:
            "Die Bank aus eurem Aufruf von 1923 steht heute an der hinteren Wand der Lesestube. Lotte klopft auf den freien Platz neben sich. »Hier hat das angefangen, weißt du noch?«",
        },
        {
          title: "Ein Blatt auf Wanderschaft",
          text: "Wer das Haus nicht verlassen kann, bekommt unser Leseexemplar reihum an die Wohnungstür.",
          result:
            "Mutter läuft zum ersten Mal bis in den vierten Stock hinauf. Als sie herunterkommt, kennt sie die Namen der beiden alten Frauen unter dem Dach.",
          reply:
            "Mutter hat vier Jahre lang die Zeitung nach oben getragen. Heute bringt sie die beiden Frauen vom Dachboden mit. Eine von ihnen hat für die Lesestube eine Brille zu verschenken.",
        },
      ],
    },
    verlag: {
      question:
        "Der Papierhändler wartet auf sein Geld. Du kannst einen Teil des nächsten Bogens verkaufen oder die Austräger für einen Tag abbestellen.",
      options: [
        {
          title: "Platz für kleine Anzeigen",
          text: "Für die nächste Nummer nehmen wir am Kiosk kurze Anzeigen an. Nur gegen Barzahlung.",
          result:
            "Paul erhält das Geld für die ersten drei Zeilen noch vor Ladenschluss. Emil nimmt dafür die Rätselspalte aus dem Satz. Mutter hatte das Lösungswort schon.",
          reply:
            "Die erste Kundin aus der Anzeigenspalte von 1923 ist wieder da. Damals suchte sie einen gebrauchten Ofen. Heute bezahlt sie für einen Anschlag und gibt der Lesestube das Wechselgeld.",
        },
        {
          title: "Morgen nur am Kiosk",
          text: "Unsere nächste Nummer bitte am Kiosk abholen. Die Zustellung setzt für einen Tag aus.",
          result:
            "Du bezahlst das Papier. Den beiden Austrägern fehlt ein Tagesverdienst. Einer bleibt vor der Kasse stehen, bis du ihm die Rechnung zeigst.",
          reply:
            "Der Austräger, dem du 1923 eine Schicht gestrichen hast, zieht heute die Beiträge für die Lesestube ein. Bevor die Sitzung beginnt, legt er das Kassenheft so hin, dass alle hineinsehen können.",
        },
      ],
    },
  },
  1927: {
    lokal: {
      question:
        "Eine Frau würde gern vorlesen, eine andere kommt mit zwei kleinen Kindern. Lotte kann noch einen Tisch freiräumen. Wem sagst du ihn zu?",
      options: [
        {
          title: "Zum Vorlesen",
          text: "Wer die kleine Schrift schlecht sieht, findet am Tisch beim Fenster jemanden zum Vorlesen.",
          result:
            "Beim ersten Abend liest die Frau am Fenster drei Absätze zweimal. Die Kinder sitzen bei ihrer Mutter auf dem Schoß. Als der Kleine einschläft, muss sie gehen.",
          reply:
            "Lotte erkennt die Stimme vom Fenstertisch auf der Treppe. Die Vorleserin von 1927 hat sich jede Ausgabe für ihre Nachbarin gemerkt. Heute bittet sie dich um einen Satz, den sie sich genau einprägen kann.",
        },
        {
          title: "Auch die Kleinen haben Platz",
          text: "Am Tisch beim Fenster liegen Papier und Stifte für die Kinder unserer Leserinnen bereit.",
          result:
            "Lotte nimmt den Rest vom Packpapier mit. Zum ersten Mal kann die Mutter bis zum Schluss bleiben. Die Vorleserin zieht mit ihrem Stuhl auf den Flur.",
          reply:
            "Ein Mädchen steckt seinen Kopf in den Satzraum. Es hat früher am Fenstertisch gemalt. »Meine Mutter hat gesagt, ich soll warten, bis ihr fertig seid.« Du erkennst die Zahnlücke auf dem Selbstbildnis an der Wand wieder.",
        },
      ],
    },
    verlag: {
      question:
        "Mit dem letzten Geld aus dem Lesekreis könnt ihr eine zweite Lampe mieten oder zusätzliche Leseexemplare bezahlen. Beides reicht für vier Abende.",
      options: [
        {
          title: "Ein zweiter heller Tisch",
          text: "Der Lesekreis stellt für die kommenden vier Treffen eine zweite Lampe bereit. Bitte die Zeitungen teilen.",
          result:
            "Emil stellt die Lampe neben die älteste Leserin. Den Artikel hat ihr Tischnachbar noch in der Hand. Sie einigen sich darauf, abwechselnd laut zu lesen.",
          reply:
            "Nach vier Abenden war die zweite Lampe wieder weg. Das gemeinsame Vorlesen blieb. Emil bringt dir heute eine Abschrift der Rede für das alte Paar, das sich seither am hinteren Tisch trifft.",
        },
        {
          title: "Mehr Leseblätter",
          text: "Für die nächsten vier Treffen gibt der Lesekreis zusätzliche Exemplare aus. Bitte nach der Runde abgeben.",
          result:
            "Der Buchbinder schiebt jedem Paar ein Blatt zu. Hinten ist das Licht zu schwach. Zwei Männer nehmen ihre Stühle unter den Arm und rücken näher zur Lampe.",
          reply:
            "Der Buchbinder hat die übrigen Leseblätter von 1927 zu einem dünnen Heft gebunden. Heute legt er es in deine Schublade. »Eins von der letzten Nummer für mich, wenn es geht.«",
        },
      ],
    },
  },
  1933: {
    lokal: {
      question:
        "Lotte gibt ihren Brief nur für eine letzte Rückfrage frei. Ihr könnt die Zuschriften persönlich zurückgeben oder die Abschriften ohne Namen verwahren.",
      options: [
        {
          title: "An unsere Briefschreiber",
          text: "Ungedruckte Briefe geben wir persönlich zurück. Bitte keine weiteren Zuschriften einwerfen.",
          result:
            "Auf dem Heimweg klingelst du an sieben Türen. Beim achten Haus ist das Namensschild schon aus dem Rahmen gezogen.",
          reply:
            "Der achte Brief liegt noch in deiner Manteltasche. Mutter erkennt die kleine Schrift. »Ich weiß, wo sie jetzt wohnt.« Diesmal geht ihr den Weg zusammen.",
        },
        {
          title: "Aus der Briefmappe",
          text: "Wir heben nur Abschriften auf, die uns ausdrücklich überlassen werden. Anschriften lassen wir fort.",
          result:
            "Lotte besteht darauf, ihren eigenen Text abzuschreiben. Über einer Zeile sitzt sie lange. Am Ende steht da nur noch »bei uns«.",
          reply:
            "Lotte hat ihre Abschrift selbst gefaltet. »Bei uns«, liest Mutter. Dann legt sie den Zettel in die Falte vom Januar 1919.",
        },
      ],
    },
    verlag: {
      question:
        "Eine letzte Kiste bleibt für sechs Haushalte. Paul kann sie zum Abholen bereitstellen oder die übrigen Exemplare an den Lesekreis geben.",
      options: [
        {
          title: "Für unsere Abholer",
          text: "Zurückgelegte Exemplare können heute bis sechs Uhr gegen die Bezugsmarke abgeholt werden.",
          result:
            "Paul schiebt die letzte Marke durch den Schlitz der Kasse. Eine Frau kommt um fünf nach sechs. Er gibt ihr sein eigenes Blatt.",
          reply:
            "Pauls Exemplar fehlt im Stapel. Am Sonntag bringt die verspätete Kundin es wieder, sauber gefaltet. Zwischen den Seiten steckt seine letzte Bezugsmarke.",
        },
        {
          title: "Für den Lesekreis",
          text: "Die noch verfügbaren Leseexemplare gehen heute gemeinsam an den Lesekreis.",
          result:
            "Emil trägt die Kiste selbst in die Stube. Paul muss zwei Stammkunden erklären, warum er ihnen kein Heft mehr verkaufen kann.",
          reply:
            "Aus der Stube kommt die leere Kiste zurück. Auf dem Boden liegt ein Stück Kreide. Paul schreibt damit ein einziges Wort auf sein Preisbrett. »Geschlossen.«",
        },
      ],
    },
  },
};
