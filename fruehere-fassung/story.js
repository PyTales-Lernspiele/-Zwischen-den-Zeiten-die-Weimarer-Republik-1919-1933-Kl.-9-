const story = {
  "title": "Zwischen den Zeiten",
  "subtitle": "Friedas Viertelblatt",
  "period": "Berlin · 1919–1933",
  "role": "Berlin · 1919–1933 · Eine spielbare historische Erzählung",
  "intro": "Im Januar 1919 geht Friedas Mutter zum ersten Mal zu einer landesweiten Wahl. Ihre Tochter will eine Ausgabe des Viertelblatts aufheben, in der diese Stimme Platz hat. Was muss eine Zeitung bewahren, wenn später Preise, Regierungen und schließlich die Bedingungen für freies Schreiben wechseln?",
  "images": [
    "Ein Verkäufer reicht am Berliner Zeitungskiosk eine Ausgabe über den Tresen.",
    "Eine Frau und zwei Männer warten vor der Tür des Arbeitsamts.",
    "Eine Setzerin steht an der Druckpresse, hinter ihr arbeitet ein Kollege am Tisch.",
    "Eine Wählerin spricht im Schulzimmer mit dem Wahlvorsteher. Zwischen ihnen stehen Wahlurne und Umschläge.",
    "Frieda betrachtet die Bleilettern im Setzkasten.",
    "Eine Kundin spricht mit dem Papierhändler über einen Stapel gebündeltes Druckpapier.",
    "Ein Fahrrad mit einem Korb voller Zeitungen steht an einer Berliner Straßenecke.",
    "Zwei Nachbarinnen sprechen im Hof vor ihren Körben mit Kartoffeln und Gemüse.",
    "Eine ältere Frau blickt am Schalter auf ein Bündel Geldscheine.",
    "Eine Familie sitzt in der Hinterhausküche vor einer Mahlzeit aus Suppe und Brot.",
    "Frieda und ihre Mutter stehen vor dem Wahllokal.",
    "Frieda und eine ältere Kundin lesen die Preistafel über einer Kiste Kartoffeln.",
    "Frieda und ein Drucker prüfen einen Korrekturbogen am Lesepult.",
    "Zwei Frauen betrachten am Küchentisch ein verschnürtes Bündel Zeitungen."
  ],
  "sources": [
    [
      "Deutsches Historisches Museum",
      "LeMO · Weimarer Republik",
      "https://www.dhm.de/lemo/kapitel/weimarer-republik",
      ""
    ],
    [
      "Bundesarchiv",
      "Überlieferung zur Weimarer Republik",
      "https://www.bundesarchiv.de/",
      ""
    ]
  ],
  "scenes": {
    "start-0": {
      "chapter": 1,
      "place": "Eine Stimme zu Hause",
      "title": "Mutter bis zum Wahllokal begleiten",
      "art": 3,
      "text": "Vor dem Schulhaus halten ehemalige Soldaten und Arbeiterinnen verschiedene Zettel in Händen. Mutter nimmt dich beiseite. Ihre Entscheidung möchte sie für sich behalten.",
      "note": "Am 19. Januar 1919 wurde die Nationalversammlung gewählt. Frauen durften bei dieser Wahl wählen und kandidieren.",
      "choices": [
        {
          "label": "Über den Ablauf berichten",
          "result": "Deine erste Notiz beschreibt die Wahlurne und wahrt ihr Wahlgeheimnis.",
          "target": "weg-1"
        },
        {
          "label": "Die Wartenden nach Erwartungen fragen",
          "result": "Eine Verkäuferin nennt den Frieden, ein Heimkehrer die Arbeit.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start-1": {
      "chapter": 1,
      "place": "Eine Stimme zu Hause",
      "title": "Die Redaktion öffnen",
      "art": 3,
      "text": "Die Zeitung hat Platz für eine halbe Spalte. Auf dem Tisch liegen die Liste der Parteien und ein leerer Bogen.",
      "note": "Am 19. Januar 1919 wurde die Nationalversammlung gewählt. Frauen durften bei dieser Wahl wählen und kandidieren.",
      "choices": [
        {
          "label": "Die Wahl erklären",
          "result": "Du zeichnest auf, wofür die Nationalversammlung zuständig sein soll.",
          "target": "weg-1"
        },
        {
          "label": "Die Leserschaft um Briefe bitten",
          "result": "Am Abend liegt die erste Antwort einer Nachbarin im Kasten.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start": {
      "chapter": 1,
      "place": "Berlin",
      "title": "Eine Stimme zu Hause",
      "art": 10,
      "text": "Berlin, Januar 1919. Du heißt Frieda. Am Küchentisch glättet deine Mutter ihren Wahlschein. Zum ersten Mal kann sie bei einer landesweiten Wahl abstimmen. In der Druckerei wartet die nächste Ausgabe eures Viertelblatts. Dein Auftrag ist ein Bericht über diesen Sonntag.",
      "note": "Am 19. Januar 1919 wurde die Nationalversammlung gewählt. Frauen durften bei dieser Wahl wählen und kandidieren.",
      "choices": [
        {
          "label": "Mutter bis zum Wahllokal begleiten",
          "result": "",
          "target": "start-0",
          "immediate": true
        },
        {
          "label": "Die Redaktion öffnen",
          "result": "",
          "target": "start-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-1-0": {
      "chapter": 2,
      "place": "Die Nachricht aus Weimar",
      "title": "Die Zeitung aufschlagen",
      "art": 0,
      "text": "Auf einer Seite steht ein Auszug, auf der anderen ein Kommentar. Die Schriften sehen fast gleich aus.",
      "note": "Die Weimarer Verfassung verband ein gewähltes Parlament mit einem starken Reichspräsidenten. Notverordnungen und parlamentarische Gesetzgebung waren unterschiedliche Verfahren.",
      "choices": [
        {
          "label": "Den Verfassungstext kennzeichnen",
          "result": "Im Hausflur wird eine Meinung nicht mehr als Gesetz vorgelesen.",
          "target": "weg-2"
        },
        {
          "label": "Den Kommentar diskutieren",
          "result": "Die Nachbarn erkennen, wie ein Verfasser dieselben Regeln politisch bewertet.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1-1": {
      "chapter": 2,
      "place": "Die Nachricht aus Weimar",
      "title": "Die Wahlzettel ordnen",
      "art": 0,
      "text": "Mutter bewahrt noch einen Aufruf vom Januar auf. Er betraf die Nationalversammlung, nicht jede künftige Wahl.",
      "note": "Die Weimarer Verfassung verband ein gewähltes Parlament mit einem starken Reichspräsidenten. Notverordnungen und parlamentarische Gesetzgebung waren unterschiedliche Verfahren.",
      "choices": [
        {
          "label": "Die Zuständigkeit ergänzen",
          "result": "Der alte Zettel wird als Zeugnis seiner Zeit lesbar.",
          "target": "weg-2"
        },
        {
          "label": "Eine Zeitleiste anlegen",
          "result": "Die nächste Wahl lässt sich von der Verfassungsgebung unterscheiden.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1": {
      "chapter": 2,
      "place": "Berlin",
      "title": "Die Nachricht aus Weimar",
      "art": 0,
      "text": "Sommer 1919. Die neue Verfassung ist beschlossen. Mutter will wissen, wie ihre Stimme jetzt einen Unterschied macht. Ein Nachbar behauptet, der Präsident könne jedes Gesetz allein schreiben.",
      "note": "Die Weimarer Verfassung verband ein gewähltes Parlament mit einem starken Reichspräsidenten. Notverordnungen und parlamentarische Gesetzgebung waren unterschiedliche Verfahren.",
      "choices": [
        {
          "label": "Die Zeitung aufschlagen",
          "result": "",
          "target": "weg-1-0",
          "immediate": true
        },
        {
          "label": "Die Wahlzettel ordnen",
          "result": "",
          "target": "weg-1-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-2-0": {
      "chapter": 3,
      "place": "Ein Lohn bis Mittag",
      "title": "Bei der Druckerei bleiben",
      "art": 0,
      "text": "Der Papierhändler bindet sein Angebot an den Preis des nächsten Morgens. Dein Meister will weiter erscheinen.",
      "note": "Während der Hyperinflation verlor die Mark rapide an Kaufkraft. Sachwerte und rasches Einkaufen boten sehr unterschiedlichen Schutz.",
      "choices": [
        {
          "label": "Eine kleine Auflage aushandeln",
          "result": "Du übernimmst für die nächsten Jahre den Einkauf und die Arbeit an der Ausgabe.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        },
        {
          "label": "Einen Tausch mit dem Händler anbieten",
          "result": "Ihr druckt Anzeigen für Papier. Du erfährst, wie abhängig das Blatt vom Handel ist.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        }
      ],
      "recalls": {}
    },
    "weg-2-1": {
      "chapter": 3,
      "place": "Ein Lohn bis Mittag",
      "title": "Die Haushalte im Viertel begleiten",
      "art": 0,
      "text": "Mutter läuft nach jeder Lohnzahlung sofort zum Laden. Die alte Nachbarin erhält ihre Rente erst viel später.",
      "note": "Während der Hyperinflation verlor die Mark rapide an Kaufkraft. Sachwerte und rasches Einkaufen boten sehr unterschiedlichen Schutz.",
      "choices": [
        {
          "label": "Eine Einkaufsgemeinschaft beginnen",
          "result": "Die Nachbarinnen bitten dich, auch künftig ihre Erfahrungen aufzuschreiben.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        },
        {
          "label": "Tagespreise im Haus anschlagen",
          "result": "Die Treppe wird zu deiner kleinen Nachrichtenstelle.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        }
      ],
      "recalls": {}
    },
    "weg-2": {
      "chapter": 3,
      "place": "Berlin",
      "title": "Ein Lohn bis Mittag",
      "art": 0,
      "text": "Herbst 1923. Der Setzer bringt seinen Wochenlohn in einem Bündel. Schon während der Schicht hat der Bäcker den Preis erhöht. Das Viertelblatt braucht Papier, Mutter braucht Brot.",
      "note": "Während der Hyperinflation verlor die Mark rapide an Kaufkraft. Sachwerte und rasches Einkaufen boten sehr unterschiedlichen Schutz.",
      "choices": [
        {
          "label": "Bei der Druckerei bleiben",
          "result": "",
          "target": "weg-2-0",
          "immediate": true
        },
        {
          "label": "Die Haushalte im Viertel begleiten",
          "result": "",
          "target": "weg-2-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-3-0": {
      "chapter": 12,
      "place": "Die neue Rechnung",
      "title": "Die erste stabile Ausgabe planen",
      "art": 2,
      "text": "Ein bezahlbarer Papierbogen genügt nur für zwei große Meldungen.",
      "note": "Die Rentenmark wurde im November 1923 eingeführt. Stabilisierung machte verlorene Ersparnisse nicht wieder gut.",
      "choices": [
        {
          "label": "Den Währungswechsel erklären",
          "result": "Die Leser finden eine Umrechnung in der ersten stabilen Ausgabe.",
          "target": "weg-4"
        },
        {
          "label": "Eine Rentnerin zu Wort kommen lassen",
          "result": "Ihr Bericht zeigt, warum ein fester Preis noch keine volle Geldbörse ist.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3-1": {
      "chapter": 12,
      "place": "Die neue Rechnung",
      "title": "Die Anzeigenpreise prüfen",
      "art": 2,
      "text": "Zwei Läden können wieder planen. Ein dritter hat seine Kundschaft verloren.",
      "note": "Die Rentenmark wurde im November 1923 eingeführt. Stabilisierung machte verlorene Ersparnisse nicht wieder gut.",
      "choices": [
        {
          "label": "Eine kurze Zahlungsfrist gewähren",
          "result": "Der kleine Laden bleibt im Blatt, ihr tragt das Risiko.",
          "target": "weg-4"
        },
        {
          "label": "Kleine Anzeigen bündeln",
          "result": "Mehr Geschäfte können sich eine Zeile leisten.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3": {
      "chapter": 12,
      "place": "Berlin",
      "title": "Die neue Rechnung",
      "art": 2,
      "text": "Der feste Kurs entlastet den Drucker beim Papierkauf. Frau Krolls verlorene Ersparnisse kehren dadurch nicht zurück. Eure nächste Ausgabe muss den Unterschied erklären. Seit November hängt die neue Rechnung in Rentenmark im Laden. Welche Meldung darüber braucht Frau Kroll?",
      "note": "Die Rentenmark wurde im November 1923 eingeführt. Stabilisierung machte verlorene Ersparnisse nicht wieder gut.",
      "choices": [
        {
          "label": "Die erste stabile Ausgabe planen",
          "result": "",
          "target": "weg-3-0",
          "immediate": true
        },
        {
          "label": "Die Anzeigenpreise prüfen",
          "result": "",
          "target": "weg-3-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Im Archiv bleibt sichtbar, warum eine Nachricht geprüft werden musste.",
        "bogen-0-10:1": "Ihr eigener Satz begleitet den Druck und bleibt deiner Redaktion erhalten."
      },
      "previousText": "November 1923. Mit der Rentenmark beruhigen sich die Preise. Euer Lieferant streicht die alte Preistafel ab. Die gesparten Papiermark des Meisters bleiben nahezu wertlos."
    },
    "weg-4-0": {
      "chapter": 13,
      "place": "Die Leinwand im Hof",
      "title": "Die Abendvorstellung besuchen",
      "art": 0,
      "text": "Die billigen Plätze sind zuerst verkauft. Eine Arbeiterin kommt nach der Schicht zu spät.",
      "note": "Kino, Rundfunk und Illustrierte prägten die Weimarer Kultur. Die oft so genannten goldenen Jahre erreichten Menschen sehr unterschiedlich.",
      "choices": [
        {
          "label": "Ihre Geschichte drucken",
          "result": "Der Kulturbericht beginnt am Werkstor statt auf der Leinwand.",
          "target": "weg-5"
        },
        {
          "label": "Den Eintritt mit dem Lohn vergleichen",
          "result": "Die Leser können abschätzen, wer sich einen Abend leisten kann.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4-1": {
      "chapter": 13,
      "place": "Die Leinwand im Hof",
      "title": "Den Hof vermessen",
      "art": 0,
      "text": "Die neue Leuchtschrift scheint bis in die gegenüberliegenden Schlafzimmer. Der Besitzer will die Nachbarn anhören.",
      "note": "Kino, Rundfunk und Illustrierte prägten die Weimarer Kultur. Die oft so genannten goldenen Jahre erreichten Menschen sehr unterschiedlich.",
      "choices": [
        {
          "label": "Eine gemeinsame Uhrzeit vorschlagen",
          "result": "Nach der letzten Vorstellung wird das Licht früher gelöscht.",
          "target": "weg-5"
        },
        {
          "label": "Zwei Stimmen abdrucken",
          "result": "Das Blatt dokumentiert Vergnügen und Ärger derselben Straße.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4": {
      "chapter": 13,
      "place": "Berlin",
      "title": "Die Leinwand im Hof",
      "art": 0,
      "text": "Drei Jahre später hängt das Viertelblatt im Kinofoyer. Auf derselben Seite sollen ein Filmabend und steigende Mieten stehen. Für wen könnt ihr euch den knappen Platz leisten? 1926 eröffnet das Kino. Die billigste Karte kostet die Arbeiterin nicht nur Geld: Nach Schichtende beginnt der Film vielfach schon ohne sie.",
      "note": "Kino, Rundfunk und Illustrierte prägten die Weimarer Kultur. Die oft so genannten goldenen Jahre erreichten Menschen sehr unterschiedlich.",
      "choices": [
        {
          "label": "Die Abendvorstellung besuchen",
          "result": "",
          "target": "weg-4-0",
          "immediate": true
        },
        {
          "label": "Den Hof vermessen",
          "result": "",
          "target": "weg-4-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "1926. Ein Kino eröffnet um die Ecke. Eine Setzerin will über ihre erste Vorstellung berichten. Der Redakteur braucht die Seite eigentlich für einen Streit um die Mieten."
    },
    "weg-5-0": {
      "chapter": 14,
      "place": "Eine abbestellte Anzeige",
      "title": "Beim Papier sparen",
      "art": 2,
      "text": "Der schmale Bogen zwingt dich zur Auswahl. Zwei Texte liegen fertig im Satz.",
      "note": "Die Weltwirtschaftskrise traf Deutschland besonders hart. Einnahmeverluste, Arbeitslosigkeit und politische Konflikte verstärkten einander.",
      "choices": [
        {
          "label": "Die Hinweise auf Unterstützung retten",
          "result": "Eine Familie erfährt rechtzeitig, wo sie sich melden kann.",
          "target": "weg-9"
        },
        {
          "label": "Die politischen Beschlüsse erläutern",
          "result": "Eine Leserin begreift, warum eine Kürzung ihre Familie betrifft.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5-1": {
      "chapter": 14,
      "place": "Eine abbestellte Anzeige",
      "title": "Die Lesenden an der Ausgabe beteiligen",
      "art": 2,
      "text": "Der Meister meint, niemand habe Geld. Manche Menschen könnten aber Zeit beitragen.",
      "note": "Die Weltwirtschaftskrise traf Deutschland besonders hart. Einnahmeverluste, Arbeitslosigkeit und politische Konflikte verstärkten einander.",
      "choices": [
        {
          "label": "Eine Austragerunde organisieren",
          "result": "Ein Teil der Kosten sinkt. Der Setzer behält vorerst eine Schicht.",
          "target": "weg-9"
        },
        {
          "label": "Kleine Vorschüsse sammeln",
          "result": "Einige Stammleser zahlen vorab. Die nächste Ausgabe kann erscheinen.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5": {
      "chapter": 14,
      "place": "Berlin",
      "title": "Eine abbestellte Anzeige",
      "art": 2,
      "text": "Als die Anzeigen ausbleiben, ist der Jahrgang selbst gefährdet. Was bislang nur eine Frage der Seitenaufteilung war, wird zur Frage nach dem Überleben des Blattes. 1930 sagen drei Kunden ihre Anzeigen ab. Der Meister kann Druck und Lohn kaum noch zusammen bezahlen.",
      "note": "Die Weltwirtschaftskrise traf Deutschland besonders hart. Einnahmeverluste, Arbeitslosigkeit und politische Konflikte verstärkten einander.",
      "choices": [
        {
          "label": "Beim Papier sparen",
          "result": "",
          "target": "weg-5-0",
          "immediate": true
        },
        {
          "label": "Die Lesenden an der Ausgabe beteiligen",
          "result": "",
          "target": "weg-5-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-3-0:0": "Die Leser finden eine Umrechnung in der ersten stabilen Ausgabe.",
        "weg-3-0:1": "Ihr Bericht zeigt, warum ein fester Preis noch keine volle Geldbörse ist.",
        "weg-3-1:0": "Der kleine Laden bleibt im Blatt, ihr tragt das Risiko.",
        "weg-3-1:1": "Mehr Geschäfte können sich eine Zeile leisten."
      },
      "previousText": "1930. Drei Inserenten sagen binnen einer Woche ab. Das Blatt kann die nächste Ausgabe nur mit weniger Seiten bezahlen. In der Setzerei steht ein Arbeitsplatz auf dem Spiel."
    },
    "weg-6-0": {
      "chapter": 12,
      "place": "Der erste feste Preis",
      "title": "Mit ihr zur Beratung gehen",
      "art": 1,
      "text": "Die Warteschlange reicht aus der Tür. Die Nachbarin will vor den anderen nicht über ihren Haushalt sprechen.",
      "note": "Sparer und Gläubiger verloren durch die Inflation oft Vermögen. Andere konnten Schulden mit entwertetem Geld zurückzahlen.",
      "choices": [
        {
          "label": "Eine Einzelsprechstunde erfragen",
          "result": "Sie bekommt einen Termin und kann ihre Unterlagen geordnet mitbringen.",
          "target": "weg-7"
        },
        {
          "label": "Ihr beim Ausfüllen helfen",
          "result": "Der Antrag ist vollständig, die Entscheidung fällt später.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6-1": {
      "chapter": 12,
      "place": "Der erste feste Preis",
      "title": "Im Hof nach Unterstützung suchen",
      "art": 1,
      "text": "Ein Hausbewohner hat Kohlen übrig, ein anderer etwas Mehl. Beides lässt sich nicht beliebig teilen.",
      "note": "Sparer und Gläubiger verloren durch die Inflation oft Vermögen. Andere konnten Schulden mit entwertetem Geld zurückzahlen.",
      "choices": [
        {
          "label": "Nach dem größten Bedarf fragen",
          "result": "Die Nachbarin entscheidet selbst, was ihr zuerst hilft.",
          "target": "weg-7"
        },
        {
          "label": "Eine regelmäßige Lieferung vereinbaren",
          "result": "Die kleine Hilfe ist nun planbar und hängt weniger vom Zufall ab.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6": {
      "chapter": 12,
      "place": "Berlin",
      "title": "Der erste feste Preis",
      "art": 1,
      "text": "Die Preistafel bleibt endlich gleich. Erst jetzt wird sichtbar, wie wenig die Beruhigung der Währung allein der älteren Nachbarin zurückgibt. Frau Kroll besitzt wieder eine lesbare Haushaltsrechnung. Ihr Sparkonto ist durch die Stabilisierung nicht wieder gefüllt.",
      "note": "Sparer und Gläubiger verloren durch die Inflation oft Vermögen. Andere konnten Schulden mit entwertetem Geld zurückzahlen.",
      "choices": [
        {
          "label": "Mit ihr zur Beratung gehen",
          "result": "",
          "target": "weg-6-0",
          "immediate": true
        },
        {
          "label": "Im Hof nach Unterstützung suchen",
          "result": "",
          "target": "weg-6-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Frieda kann später zeigen, wie aus einer Zahl eine Regel für Menschen wurde.",
        "bogen-1-10:1": "Das Viertelblatt bekommt eine Stimme aus einem Hof, der sonst in keiner Ausgabe vorkäme."
      },
      "previousText": "November 1923. An der Treppe hängt endlich mehrere Tage dieselbe Zahl. Die ältere Nachbarin hat trotzdem kaum Geld. Ihr Sparkonto hat die Inflation nicht überstanden."
    },
    "weg-7-0": {
      "chapter": 13,
      "place": "Die neue Wohnung",
      "title": "Die Familie zur Besichtigung begleiten",
      "art": 1,
      "text": "Im neuen Haus gibt es ein eigenes Bad. Der Weg zum Arbeitsplatz würde eine Fahrkarte kosten.",
      "note": "Kommunaler und genossenschaftlicher Wohnungsbau schuf neue Wohnungen. Viele Haushalte lebten weiterhin beengt.",
      "choices": [
        {
          "label": "Die Wochenkosten berechnen",
          "result": "Der Vater sieht die Fahrtkosten neben der Miete und entscheidet informiert.",
          "target": "weg-8"
        },
        {
          "label": "Nach einer näheren Arbeit fragen",
          "result": "Die Mutter entdeckt eine Stelle, deren Lohn die höhere Miete teilweise ausgleicht.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7-1": {
      "chapter": 13,
      "place": "Die neue Wohnung",
      "title": "Die Lage im alten Haus beschreiben",
      "art": 1,
      "text": "Im Hof teilen sich mehrere Parteien eine Wasserstelle. Der Eigentümer lehnt eine Reparatur ab.",
      "note": "Kommunaler und genossenschaftlicher Wohnungsbau schuf neue Wohnungen. Viele Haushalte lebten weiterhin beengt.",
      "choices": [
        {
          "label": "Die Mängel gemeinsam aufschreiben",
          "result": "Eine gemeinsame Eingabe geht an die Hausverwaltung.",
          "target": "weg-8"
        },
        {
          "label": "Eine Fotografie für das Blatt erbitten",
          "result": "Mit Erlaubnis der Bewohner zeigt das Bild den undichten Hahn.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7": {
      "chapter": 13,
      "place": "Berlin",
      "title": "Die neue Wohnung",
      "art": 1,
      "text": "Vier Jahre später hat eure frühere Hilfe einen neuen Anlass. Die Familie im Hof bekommt eine Wohnung angeboten, deren Kosten ohne eine ehrliche Wochenrechnung kaum zu beurteilen sind. Die neue Wohnung hat ein eigenes Bad. Zum Lohn gehört künftig aber auch der Preis der täglichen Fahrt.",
      "note": "Kommunaler und genossenschaftlicher Wohnungsbau schuf neue Wohnungen. Viele Haushalte lebten weiterhin beengt.",
      "choices": [
        {
          "label": "Die Familie zur Besichtigung begleiten",
          "result": "",
          "target": "weg-7-0",
          "immediate": true
        },
        {
          "label": "Die Lage im alten Haus beschreiben",
          "result": "",
          "target": "weg-7-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "1927. Eine Familie bekommt Aussicht auf eine moderne Wohnung. Die Miete wäre höher, die Küche heller. Ihr bisheriges Zimmer könnte jemand aus dem Hof übernehmen."
    },
    "weg-8-0": {
      "chapter": 14,
      "place": "Der Stempel am Schalter",
      "title": "Den Bescheid gemeinsam lesen",
      "art": 1,
      "text": "Zwei Daten beziehen sich auf verschiedene Leistungen. Eine fehlende Unterschrift verzögert die Auszahlung.",
      "note": "Die Arbeitslosenversicherung bestand seit 1927. In der Krise folgten für viele Menschen geringere Unterstützungsformen.",
      "choices": [
        {
          "label": "Den früheren Arbeitgeber aufsuchen",
          "result": "Eine Bestätigung schließt die Lücke in der Beschäftigungszeit.",
          "target": "weg-9"
        },
        {
          "label": "Eine schriftliche Rechnung verlangen",
          "result": "Der Nachbar erhält eine Aufstellung und kann einzelne Angaben überprüfen.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8-1": {
      "chapter": 14,
      "place": "Der Stempel am Schalter",
      "title": "Im Hof den Alltag organisieren",
      "art": 1,
      "text": "Die Kinder brauchen Schuhe. Die nächste Zahlung wird frühestens am Monatsende kommen.",
      "note": "Die Arbeitslosenversicherung bestand seit 1927. In der Krise folgten für viele Menschen geringere Unterstützungsformen.",
      "choices": [
        {
          "label": "Eine Reparatur vermitteln",
          "result": "Ein Schuster setzt neue Sohlen an und lässt die Zahlung offen.",
          "target": "weg-9"
        },
        {
          "label": "Eine gemeinsame Küche eröffnen",
          "result": "Mehrere Familien kochen zusammen. Die Schuhe bleiben eine offene Sorge.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8": {
      "chapter": 14,
      "place": "Berlin",
      "title": "Der Stempel am Schalter",
      "art": 1,
      "text": "Die Wirtschaftskrise trifft Menschen, deren Rechnungen du schon lange kennst. Jetzt musst du herausfinden, was sich hinter dem Stempel auf einem Bescheid verbirgt. Auf dem Bescheid von 1931 stehen zwei Daten und zwei verschiedene Leistungen. Eine Bestätigung fehlt.",
      "note": "Die Arbeitslosenversicherung bestand seit 1927. In der Krise folgten für viele Menschen geringere Unterstützungsformen.",
      "choices": [
        {
          "label": "Den Bescheid gemeinsam lesen",
          "result": "",
          "target": "weg-8-0",
          "immediate": true
        },
        {
          "label": "Im Hof den Alltag organisieren",
          "result": "",
          "target": "weg-8-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-6-0:0": "Sie bekommt einen Termin und kann ihre Unterlagen geordnet mitbringen.",
        "weg-6-0:1": "Der Antrag ist vollständig, die Entscheidung fällt später.",
        "weg-6-1:0": "Die Nachbarin entscheidet selbst, was ihr zuerst hilft.",
        "weg-6-1:1": "Die kleine Hilfe ist nun planbar und hängt weniger vom Zufall ab."
      },
      "previousText": "1931. Ein Nachbar steht seit Wochen ohne Arbeit da. Am Schalter erfährt er, dass sich seine Unterstützung ändern wird. Er kann die Berechnung nicht nachvollziehen."
    },
    "weg-9-0": {
      "chapter": 15,
      "place": "Das Plakat vor der Wahl",
      "title": "Ein Schaubild setzen",
      "art": 3,
      "text": "Ein Kästchen heißt Reichstag, ein anderes Reichspräsident. Dazwischen fehlt der Kanzler.",
      "note": "1932 gab es zwei Reichstagswahlen. Präsidialkabinette regierten mit Notverordnungen. Die NSDAP wurde im Juli stärkste Partei, ohne eine absolute Mehrheit zu erringen.",
      "choices": [
        {
          "label": "Ernennung und Wahl unterscheiden",
          "result": "Dein Bild erklärt, warum Stimmen und Ernennung zwei verschiedene Vorgänge sind.",
          "target": "weg-10"
        },
        {
          "label": "Eine Notverordnung nachlesen",
          "result": "Du zeigst an einer konkreten Kürzung, wie Regieren am Parlament vorbei wirkte.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9-1": {
      "chapter": 15,
      "place": "Das Plakat vor der Wahl",
      "title": "Mit dem Nachbarn reden",
      "art": 3,
      "text": "Er zeigt dir einen Flugzettel ohne Datum. Du findest das Versprechen eindrucksvoll, aber kaum überprüfbar.",
      "note": "1932 gab es zwei Reichstagswahlen. Präsidialkabinette regierten mit Notverordnungen. Die NSDAP wurde im Juli stärkste Partei, ohne eine absolute Mehrheit zu erringen.",
      "choices": [
        {
          "label": "Die Herkunft ermitteln",
          "result": "Der Druckvermerk führt zu einer Partei, die der Nachbar nicht genannt hatte.",
          "target": "weg-10"
        },
        {
          "label": "Eine Behauptung mit der Wahlliste vergleichen",
          "result": "Das Gespräch endet ohne Einigkeit, aber eine falsche Zahl ist berichtigt.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9": {
      "chapter": 15,
      "place": "Berlin",
      "title": "Das Plakat vor der Wahl",
      "art": 3,
      "text": "Im Sommer 1932 soll das Blatt erklären, wie viel eine einzelne Stimme bewirken kann. Frieda holt das Heft vom ersten Wahltag ihrer Mutter wieder hervor. Am Kiosk behauptet ein Nachbar, der Kanzler werde an diesem Sonntag unmittelbar gewählt. Deine Mutter fragt dich nach der alten Wahlausgabe.",
      "note": "1932 gab es zwei Reichstagswahlen. Präsidialkabinette regierten mit Notverordnungen. Die NSDAP wurde im Juli stärkste Partei, ohne eine absolute Mehrheit zu erringen.",
      "choices": [
        {
          "label": "Ein Schaubild setzen",
          "result": "",
          "target": "weg-9-0",
          "immediate": true
        },
        {
          "label": "Mit dem Nachbarn reden",
          "result": "",
          "target": "weg-9-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "In einer kleinen Auflage entscheidet jede Zeile. Beim Wahlplakat prüfst du zuerst, ob eine kurze Behauptung überhaupt den Wahlvorgang richtig beschreibt.",
        "weg-2-0:1": "Vom Anzeigentausch kennst du das Interesse hinter einer gedruckten Botschaft. Wer den Wahlzettel bezahlt hat, ist eine überprüfbare Frage.",
        "weg-2-1:0": "Menschen aus eurer Einkaufsgemeinschaft lesen den Wahlzettel zusammen. Keiner von ihnen muss dieselben Schlüsse daraus ziehen.",
        "weg-2-1:1": "Auf deiner Treppentafel mussten Zahlen ein Datum haben. Der Flugzettel ohne Datum fällt dir deshalb sofort auf."
      },
      "previousText": "Sommer 1932. Auf der Litfaßsäule überkleben sich Parteien. Ein Nachbar behauptet, ein einziges Wahlergebnis entscheide sofort über die Regierung. Frieda holt das Heft von 1919 hervor."
    },
    "weg-10-0": {
      "chapter": 16,
      "place": "Die Ernennung",
      "title": "Die Meldung am Kiosk lesen",
      "art": 0,
      "text": "Der erste Satz nennt den Reichspräsidenten. Die große Überschrift lässt ihn fast verschwinden.",
      "note": "Hitler wurde vom Reichspräsidenten ernannt. Konservative Eliten trugen zur Machtübertragung bei. Es gab an diesem Tag keine Kanzlerwahl durch die Bevölkerung.",
      "choices": [
        {
          "label": "Den genauen Vorgang weitererzählen",
          "result": "Der Junge kann die Meldung jetzt vom Ergebnis der letzten Reichstagswahl trennen.",
          "target": "weg-11"
        },
        {
          "label": "Die Kabinettsliste mitnehmen",
          "result": "Im Heft bleiben auch die anderen an der Regierung Beteiligten sichtbar.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-1": {
      "chapter": 16,
      "place": "Die Ernennung",
      "title": "Das Viertelblatt öffnen",
      "art": 0,
      "text": "Die Redaktion erwartet einen Satz für die Titelseite. Er soll stimmen, auch wenn unklar bleibt, was morgen geschieht.",
      "note": "Hitler wurde vom Reichspräsidenten ernannt. Konservative Eliten trugen zur Machtübertragung bei. Es gab an diesem Tag keine Kanzlerwahl durch die Bevölkerung.",
      "choices": [
        {
          "label": "Die Ernennung datieren",
          "result": "Der Januar bekommt einen präzisen Eintrag ohne rückblickende Gewissheit.",
          "target": "weg-11"
        },
        {
          "label": "Stimmen aus dem Haus sammeln",
          "result": "Die Nachbarn reagieren mit Zustimmung, Furcht oder Abwarten. Du verwechselst sie nicht mit ganz Berlin.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-spur": {
      "chapter": 16,
      "place": "Die Ernennung",
      "title": "Die alte Verfassungsausgabe hervorholen",
      "art": 0,
      "text": "Auf deinem ersten Ausschnitt ist der Reichspräsident unterstrichen. Mutter legt ihn neben die Sonderausgabe. Die Wörter in der Verfassung erklären das Amt; die Entscheidung der beteiligten Politiker erklären sie allein noch nicht.",
      "note": "Hitler wurde vom Reichspräsidenten ernannt. Konservative Eliten trugen zur Machtübertragung bei. Es gab an diesem Tag keine Kanzlerwahl durch die Bevölkerung.",
      "choices": [
        {
          "label": "Handelnde Personen ergänzen",
          "result": "Die Ernennung erscheint als Entscheidung von Menschen mit Alternativen.",
          "target": "weg-11"
        },
        {
          "label": "Den Unterschied im Haus besprechen",
          "result": "Die Nachbarn trennen den Verfassungstext von der politischen Verantwortung.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10": {
      "chapter": 16,
      "place": "Berlin",
      "title": "Die Ernennung",
      "art": 0,
      "text": "Das Heft zeigt, wie Menschen wählen konnten. Die Meldung vom Januar 1933 handelt von einer Ernennung. Gerade jetzt kommt es auf diesen Unterschied an. Die Überschrift vom 30. Januar 1933 nennt Hitler. Im ersten Satz steht, wer ihn ernannt hat.",
      "note": "Hitler wurde vom Reichspräsidenten ernannt. Konservative Eliten trugen zur Machtübertragung bei. Es gab an diesem Tag keine Kanzlerwahl durch die Bevölkerung.",
      "choices": [
        {
          "label": "Die Meldung am Kiosk lesen",
          "result": "",
          "target": "weg-10-0",
          "immediate": true
        },
        {
          "label": "Das Viertelblatt öffnen",
          "result": "",
          "target": "weg-10-1",
          "immediate": true
        },
        {
          "label": "Die alte Verfassungsausgabe hervorholen",
          "result": "",
          "target": "weg-10-spur",
          "immediate": true,
          "requires": "weg-1-0"
        }
      ],
      "recalls": {},
      "previousText": "Am 30. Januar 1933 bringt ein Bote eine Sonderausgabe. Hindenburg hat Hitler zum Reichskanzler ernannt. Ein Junge ruft, er sei an diesem Morgen gewählt worden. Deine Mutter schaut in den Kalender."
    },
    "weg-11-0": {
      "chapter": 17,
      "place": "Die letzte freie Zeile",
      "title": "Die Schwester aufsuchen",
      "art": 13,
      "text": "Sie möchte selbst entscheiden, wo die persönlichen Notizen ihres Bruders bleiben.",
      "note": "Die Wahl vom 5. März fand unter Terror und Verfolgung statt. Das Ermächtigungsgesetz vom 23. März war ein entscheidender Schritt zur Diktatur.",
      "choices": [
        {
          "label": "Die Papiere zurückgeben",
          "result": "Die Familie erhält seine Arbeitsblätter mit den ursprünglichen Randnotizen.",
          "target": "schluss-0"
        },
        {
          "label": "Mit ihrem Einverständnis eine Kopie behalten",
          "result": "Eine zweite Überlieferung seiner Arbeit bleibt im Viertel.",
          "target": "schluss-0"
        }
      ],
      "recalls": {}
    },
    "weg-11-1": {
      "chapter": 17,
      "place": "Die letzte freie Zeile",
      "title": "Die alten Jahrgänge ordnen",
      "art": 13,
      "text": "Auf einmal lesen sich die Meldungen seit 1919 anders. Auf Papier ist zu sehen, wo Menschen widersprochen oder zugestimmt haben.",
      "note": "Die Wahl vom 5. März fand unter Terror und Verfolgung statt. Das Ermächtigungsgesetz vom 23. März war ein entscheidender Schritt zur Diktatur.",
      "choices": [
        {
          "label": "Widersprüchliche Stimmen zusammenlassen",
          "result": "Die Mappe bewahrt den Streit, der einmal öffentlich ausgetragen werden konnte.",
          "target": "schluss-1"
        },
        {
          "label": "Daten und Quellen ergänzen",
          "result": "Wer die Hefte später aufschlägt, kann Behauptungen von beobachteten Ereignissen unterscheiden.",
          "target": "schluss-1"
        }
      ],
      "recalls": {}
    },
    "weg-11": {
      "chapter": 17,
      "place": "Berlin",
      "title": "Die letzte freie Zeile",
      "art": 13,
      "text": "Im März hat sich verändert, wer gefahrlos in einer Zeitung erscheinen kann. Das Blatt, das mit der Stimme deiner Mutter begann, könnte andere durch die Nennung ihres Namens gefährden. Der Platz eines Kollegen ist leer. Seine Schwester sucht seine letzte Arbeit.",
      "note": "Die Wahl vom 5. März fand unter Terror und Verfolgung statt. Das Ermächtigungsgesetz vom 23. März war ein entscheidender Schritt zur Diktatur.",
      "choices": [
        {
          "label": "Die Schwester aufsuchen",
          "result": "",
          "target": "weg-11-0",
          "immediate": true
        },
        {
          "label": "Die alten Jahrgänge ordnen",
          "result": "",
          "target": "weg-11-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Du übernimmst für die nächsten Jahre den Einkauf und die Arbeit an der Ausgabe.",
        "weg-2-0:1": "Ihr druckt Anzeigen für Papier. Du erfährst, wie abhängig das Blatt vom Handel ist.",
        "weg-2-1:0": "Die Nachbarinnen bitten dich, auch künftig ihre Erfahrungen aufzuschreiben.",
        "weg-2-1:1": "Die Treppe wird zu deiner kleinen Nachrichtenstelle."
      },
      "previousText": "Berlin, März 1933. Hitler wurde am 30. Januar zum Kanzler ernannt. Nach dem Reichstagsbrand sind Grundrechte außer Kraft gesetzt. Ein Kollege erscheint nicht in der Setzerei. Seine Schwester möchte wissen, was aus seinem letzten Artikel wird."
    },
    "bogen-0-0": {
      "chapter": 4,
      "art": 5,
      "note": "Im Herbst 1923 konnten sich Preise und Zahlungsbedingungen innerhalb eines Tages ändern. Renten und verzögert gezahlte Einkommen verloren besonders stark an Kaufkraft.",
      "place": "Berlin",
      "title": "Ein Bogen bis zum Abend",
      "text": "Berlin im Herbst 1923. Der Papierhändler hält die Tür zu seinem Lager halb geschlossen. Die Druckerei kann genau eine kleine Ausgabe kaufen, wenn Frieda vor Ladenschluss bezahlt. Im Haus wartet Frau Kroll auf eine Nachricht, wann die nächste Unterstützung ausbezahlt wird. Ein Tag Verspätung kann sie eine Mahlzeit kosten.",
      "choices": [
        {
          "label": "Den Termin der Auszahlung ermitteln",
          "result": "Du erhältst eine vorläufige Auskunft mit Uhrzeit.",
          "target": "bogen-0-1"
        },
        {
          "label": "Zuerst den Papierpreis sichern",
          "result": "Der Händler hält ein Paket für eine Stunde zurück.",
          "target": "bogen-0-1"
        }
      ],
      "recalls": {}
    },
    "bogen-0-1": {
      "chapter": 5,
      "art": 4,
      "note": "Im Herbst 1923 konnten sich Preise und Zahlungsbedingungen innerhalb eines Tages ändern. Renten und verzögert gezahlte Einkommen verloren besonders stark an Kaufkraft.",
      "place": "Berlin",
      "title": "Der Bote und die Setzerin",
      "text": "Die amtliche Nachricht liegt in der Innenstadt. Eine Setzerin hat zugleich einen druckfertigen Entwurf mit einer Zahl, deren Einheit fehlt. Für den Botenweg brauchst du den ganzen Vormittag. Bleibst du im Satz, musst du den Termin auf anderem Weg bestätigen.",
      "choices": [
        {
          "label": "Die Nachricht selbst abholen",
          "result": "Du nimmst das letzte Fahrgeld aus der Redaktionskasse.",
          "target": "bogen-0-2"
        },
        {
          "label": "Mit der Setzerin den Bogen retten",
          "result": "Sie schiebt dir die Fahne zu und beginnt, die Spalten zu öffnen.",
          "target": "bogen-0-5"
        }
      ],
      "recalls": {}
    },
    "bogen-0-2": {
      "chapter": 6,
      "art": 8,
      "note": "Im Herbst 1923 konnten sich Preise und Zahlungsbedingungen innerhalb eines Tages ändern. Renten und verzögert gezahlte Einkommen verloren besonders stark an Kaufkraft.",
      "place": "Berlin",
      "title": "Die Schlange im Treppenhaus",
      "text": "An der Amtsstube warten Menschen, die zu verschiedenen Stellen müssen. Frau Krolls Karte nennt eine alte Zimmernummer. Wenn du dich in der falschen Reihe anstellst, ist das Papierpaket längst verkauft, ehe du zurückkommst.",
      "choices": [
        {
          "label": "Den Hausdiener nach der Zuständigkeit fragen",
          "result": "Er zeigt dir einen kleineren Aushang zur verlegten Zahlstelle.",
          "target": "bogen-0-3"
        },
        {
          "label": "Die Wartenden nach ihren Karten fragen",
          "result": "Zwei Menschen mit derselben Karte gehen mit dir zum richtigen Zimmer.",
          "target": "bogen-0-3"
        }
      ],
      "recalls": {}
    },
    "bogen-0-3": {
      "chapter": 7,
      "art": 8,
      "note": "Im Herbst 1923 konnten sich Preise und Zahlungsbedingungen innerhalb eines Tages ändern. Renten und verzögert gezahlte Einkommen verloren besonders stark an Kaufkraft.",
      "place": "Berlin",
      "title": "Der Termin mit Bleistift",
      "text": "Die Sachbearbeiterin hat die neue Uhrzeit erst mit Bleistift eingetragen. Von der Bank fehlt eine Bestätigung. Sie will dir keine Sicherheit vorspielen. Was kannst du deinem Viertel berichten, ohne den Betroffenen einen vergeblichen Weg zuzumuten?",
      "choices": [
        {
          "label": "Den frühesten sicheren Auskunftstermin festhalten",
          "result": "Du bringst eine Zeit mit, zu der die Zahlung verbindlich bestätigt werden soll.",
          "target": "bogen-0-4"
        },
        {
          "label": "Eine Rückmeldung an den Kiosk verabreden",
          "result": "Der Kioskinhaber wird die bestätigte Nachricht persönlich erhalten.",
          "target": "bogen-0-4"
        }
      ],
      "recalls": {}
    },
    "bogen-0-4": {
      "chapter": 8,
      "art": 6,
      "note": "Im Herbst 1923 konnten sich Preise und Zahlungsbedingungen innerhalb eines Tages ändern. Renten und verzögert gezahlte Einkommen verloren besonders stark an Kaufkraft.",
      "place": "Berlin",
      "title": "Die Heimfahrt ohne Groschen",
      "text": "Draußen kostet die Fahrkarte mehr, als du am Morgen eingesteckt hattest. Ein Austräger fährt gerade mit dem Rad los. Du kennst ihn kaum. Mit der einzigen Notiz in der Tasche müsste er dir glauben, dass das Viertelblatt schon auf den Satz wartet.",
      "choices": [
        {
          "label": "Ihm eine datierte Abschrift geben",
          "result": "Deine Nachricht erreicht die Presse vor dir. Das Original bleibt in deiner Hand.",
          "target": "bogen-0-8"
        },
        {
          "label": "Den Fußweg über die Setzerei nehmen",
          "result": "Du kommst spät, kannst aber die Unsicherheit der Meldung selbst erklären.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-5": {
      "chapter": 6,
      "art": 4,
      "note": "Redaktionen benötigten Papier, Personal und funktionierende Zustellung. Ein gedruckter Preis konnte bei Erscheinen schon überholt sein.",
      "place": "Berlin",
      "title": "Die fehlenden Nullen",
      "text": "Der Entwurf nennt einen Betrag ohne Währungsbezeichnung. Eine einzige falsch gesetzte Null würde aus einer Mahlzeit ein Versprechen für eine ganze Woche machen. Der Schreiber des Entwurfs ist nicht erreichbar. Die Setzerin wartet mit der Pinzette.",
      "choices": [
        {
          "label": "Mit einer quittierten Zahlung vergleichen",
          "result": "Du entdeckst, auf welchen Tag und welche Einheit sich die Zahl bezieht.",
          "target": "bogen-0-6"
        },
        {
          "label": "Den Betrag aus der Meldung lösen",
          "result": "Die Leser erfahren erst den Termin. Der ungeklärte Betrag bleibt draußen.",
          "target": "bogen-0-6"
        }
      ],
      "recalls": {}
    },
    "bogen-0-6": {
      "chapter": 7,
      "art": 11,
      "note": "Redaktionen benötigten Papier, Personal und funktionierende Zustellung. Ein gedruckter Preis konnte bei Erscheinen schon überholt sein.",
      "place": "Berlin",
      "title": "Zwei Spalten für eine Frau",
      "text": "Frau Kroll kommt selbst in die Druckerei. Sie möchte keine Geschichte über „die armen Alten“ lesen. Sie möchte wissen, wie lange ihr Geld gültig bleibt. Der Meister hatte eine große Überschrift über die Verzweiflung der Rentner vorgesehen.",
      "choices": [
        {
          "label": "Frau Kroll die eigene Frage stellen lassen",
          "result": "Die Überschrift wird zur Frage nach dem Zeitpunkt der Auszahlung.",
          "target": "bogen-0-7"
        },
        {
          "label": "Ihre Rechnung statt ihres Namens abdrucken",
          "result": "Ein Beispiel macht die Lage sichtbar, ohne ihre Person auszustellen.",
          "target": "bogen-0-7"
        }
      ],
      "recalls": {}
    },
    "bogen-0-7": {
      "chapter": 8,
      "art": 4,
      "note": "Redaktionen benötigten Papier, Personal und funktionierende Zustellung. Ein gedruckter Preis konnte bei Erscheinen schon überholt sein.",
      "place": "Berlin",
      "title": "Die bewegliche Zeile",
      "text": "Auf der Presse liegt die fertige Form. Der Termin könnte sich noch ändern. Eine feste Zeile lässt sich vor dem Druck austauschen. Danach blieben falsche Exemplare im Umlauf. Die Setzerin hat zehn Minuten, bis der Riemen läuft.",
      "choices": [
        {
          "label": "Nur die bestätigten Angaben festsetzen",
          "result": "Eine kleine Freifläche ist für den Nachtrag vorbereitet.",
          "target": "bogen-0-8"
        },
        {
          "label": "Eine zweite Ausgabe am Kiosk ankündigen",
          "result": "Die Zeitung verspricht eine spätere Auskunft und nennt den Ort für die Berichtigung.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-8": {
      "chapter": 9,
      "art": 11,
      "note": "Im Herbst 1923 konnten sich Preise und Zahlungsbedingungen innerhalb eines Tages ändern. Renten und verzögert gezahlte Einkommen verloren besonders stark an Kaufkraft.",
      "place": "Berlin",
      "title": "Das Blatt in Frau Krolls Hand",
      "text": "Frau Kroll faltet den Bogen und zeigt auf den Satz über den Auszahlungstag. „Wer also gibt mir Bescheid, wenn sich das noch ändert?“ Im Setzsaal erschien der Hinweis eindeutig. In ihrer Küche braucht er einen Menschen, den sie erreichen kann.",
      "choices": [
        {
          "label": "Den Kiosk als Anlaufstelle nennen",
          "result": "Am Kiosk bleibt eine aktuelle Fassung hängen.",
          "target": "bogen-0-9"
        },
        {
          "label": "Eine Runde durch den Hof vereinbaren",
          "result": "Die Nachricht erreicht auch die Bewohner im Hinterhaus.",
          "target": "bogen-0-9"
        }
      ],
      "recalls": {
        "bogen-0-4:0": "Deine Nachricht erreicht die Presse vor dir. Das Original bleibt in deiner Hand.",
        "bogen-0-4:1": "Du kommst spät, kannst aber die Unsicherheit der Meldung selbst erklären.",
        "bogen-0-7:0": "Eine kleine Freifläche ist für den Nachtrag vorbereitet.",
        "bogen-0-7:1": "Die Zeitung verspricht eine spätere Auskunft und nennt den Ort für die Berichtigung."
      }
    },
    "bogen-0-9": {
      "chapter": 10,
      "art": 4,
      "note": "Im Herbst 1923 konnten sich Preise und Zahlungsbedingungen innerhalb eines Tages ändern. Renten und verzögert gezahlte Einkommen verloren besonders stark an Kaufkraft.",
      "place": "Berlin",
      "title": "Eine Gegenrechnung",
      "text": "Eine Händleranzeige auf der Rückseite wirbt mit einem Preis vom Vortag. Der Händler bezahlt euch mit Papier. Frau Kroll würde ausgerechnet dort ihren Einkauf versuchen. Wenn du widersprichst, gefährdest du die nächste Ausgabe.",
      "choices": [
        {
          "label": "Die Anzeige datieren",
          "result": "Der Händler behält seinen Platz. Käufer sehen den Zeitpunkt des Angebots.",
          "target": "bogen-0-10"
        },
        {
          "label": "Eine Preisbestätigung verlangen",
          "result": "Eine kleinere, dafür aktuelle Anzeige kommt in die nächste Ausgabe.",
          "target": "bogen-0-10"
        }
      ],
      "recalls": {}
    },
    "bogen-0-10": {
      "chapter": 11,
      "art": 12,
      "note": "Im Herbst 1923 konnten sich Preise und Zahlungsbedingungen innerhalb eines Tages ändern. Renten und verzögert gezahlte Einkommen verloren besonders stark an Kaufkraft.",
      "place": "Berlin",
      "title": "Die Nummer im gebundenen Jahrgang",
      "text": "Die Setzerin legt ein Exemplar zurück. Neben dem Wahlaufruf von 1919 liegt nun eine Zeitung, die jemandem ein Mittagessen sichern konnte. Für den gebundenen Jahrgang soll eine einzige Anmerkung erklären, wie das zustande kam.",
      "choices": [
        {
          "label": "Die Unsicherheit der Meldung festhalten",
          "result": "Im Archiv bleibt sichtbar, warum eine Nachricht geprüft werden musste.",
          "target": "weg-3"
        },
        {
          "label": "Frau Kroll um einen Randvermerk bitten",
          "result": "Ihr eigener Satz begleitet den Druck und bleibt deiner Redaktion erhalten.",
          "target": "weg-3"
        }
      ],
      "recalls": {}
    },
    "ausklang-0": {
      "chapter": 18,
      "art": 13,
      "note": "Im Herbst 1923 konnten sich Preise und Zahlungsbedingungen innerhalb eines Tages ändern. Renten und verzögert gezahlte Einkommen verloren besonders stark an Kaufkraft.",
      "place": "Ein Jahrgang für den Hof",
      "title": "Die Ausgabe mit der Bleistiftzeit",
      "text": "März 1933. Die Schwester des verschwundenen Kollegen findet in den alten Jahrgängen den Hinweis zur Zahlstelle. Unter dem Bleistiftstrich steht die Unterschrift ihres Bruders. „Er wollte, dass ihr noch einmal nachfragt.“ Jetzt entscheidet sie mit dir, was von dieser Arbeitsweise erhalten bleibt.",
      "choices": [
        {
          "label": "Ihr den Originalbogen übergeben",
          "result": "",
          "target": "epilog-0-0",
          "immediateEnd": true
        },
        {
          "label": "Mit ihrer Zustimmung einen kommentierten Abzug aufheben",
          "result": "",
          "target": "epilog-0-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Im Archiv bleibt sichtbar, warum eine Nachricht geprüft werden musste.",
        "bogen-0-10:1": "Ihr eigener Satz begleitet den Druck und bleibt deiner Redaktion erhalten."
      }
    },
    "ausklang-1": {
      "chapter": 18,
      "art": 13,
      "note": "Redaktionen benötigten Papier, Personal und funktionierende Zustellung. Ein gedruckter Preis konnte bei Erscheinen schon überholt sein.",
      "place": "Ein Jahrgang für den Hof",
      "title": "Die letzte Korrekturfahne",
      "text": "Im März 1933 liegt neben den alten Fahnen die letzte freie Zeile des Kollegen. Seine Schwester erkennt darin dieselbe Sorgfalt, mit der ihr einst die fehlende Einheit im Preis berichtigt habt. Unter der Diktatur kann ein Randname zur Gefahr werden.",
      "choices": [
        {
          "label": "Persönliche Notizen der Schwester geben",
          "result": "",
          "target": "epilog-1-0",
          "immediateEnd": true
        },
        {
          "label": "Die Textänderung mit Einverständnis dokumentieren",
          "result": "",
          "target": "epilog-1-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Im Archiv bleibt sichtbar, warum eine Nachricht geprüft werden musste.",
        "bogen-0-10:1": "Ihr eigener Satz begleitet den Druck und bleibt deiner Redaktion erhalten."
      }
    },
    "bogen-1-0": {
      "chapter": 4,
      "art": 11,
      "note": "Inflation verschob das Risiko zwischen Gläubigern und Schuldnern. Das Spiel macht dies an einer erfundenen Abrede über Brot sichtbar.",
      "place": "Berlin",
      "title": "Der Einkauf vor der Auszahlung",
      "text": "Frau Kroll hält das Portemonnaie offen. Das Geld für Oktober fehlt noch. Mit den Scheinen aus September reicht es nicht einmal für den Einkauf von gestern. Friedas Mutter kann für einen Tag vorstrecken. Danach braucht der ganze Hof eine praktikable Lösung.",
      "choices": [
        {
          "label": "Die nächsten Mahlzeiten gemeinsam zählen",
          "result": "Ihr seht, wie lange der kleine Vorschuss tatsächlich reicht.",
          "target": "bogen-1-1"
        },
        {
          "label": "Den Zahltag der Nachbarn erfragen",
          "result": "Zwei Familien bekommen ihren Lohn früher und können kurzfristig helfen.",
          "target": "bogen-1-1"
        }
      ],
      "recalls": {}
    },
    "bogen-1-1": {
      "chapter": 5,
      "art": 7,
      "note": "Inflation verschob das Risiko zwischen Gläubigern und Schuldnern. Das Spiel macht dies an einer erfundenen Abrede über Brot sichtbar.",
      "place": "Berlin",
      "title": "Der kurze Kredit",
      "text": "Die Bäckerin könnte bis zum Zahltag anschreiben. Im Kartoffelkeller einer Nachbarin liegen hingegen noch Vorräte, die geteilt werden könnten. Ein neuer Kredit bindet Frau Kroll an den Laden. Die gemeinsame Küche bindet die Familien aneinander.",
      "choices": [
        {
          "label": "Bei der Bäckerin einen Kredit aushandeln",
          "result": "Frau Kroll nimmt ihre Karte mit und besteht darauf, selbst zu verhandeln.",
          "target": "bogen-1-2"
        },
        {
          "label": "Im Hof aus Vorräten kochen",
          "result": "Deine Mutter stellt ihren großen Topf auf die Kellerstufe.",
          "target": "bogen-1-5"
        }
      ],
      "recalls": {}
    },
    "bogen-1-2": {
      "chapter": 6,
      "art": 8,
      "note": "Inflation verschob das Risiko zwischen Gläubigern und Schuldnern. Das Spiel macht dies an einer erfundenen Abrede über Brot sichtbar.",
      "place": "Berlin",
      "title": "Die Kreidestriche",
      "text": "An der Wand des Ladens steht ein Strich für jeden Laib, doch der Preis steigt mitten in der Woche. Zahlt Frau Kroll den Preis der Ausgabe oder den Preis am Zahltag? Beide Frauen haben unter demselben Wort etwas anderes verstanden.",
      "choices": [
        {
          "label": "Die Zahl der Laibe als Schuld vereinbaren",
          "result": "Beide kennen die Menge. Die Geldsumme bleibt offen.",
          "target": "bogen-1-3"
        },
        {
          "label": "Den Preis bei jeder Ausgabe festhalten",
          "result": "Die Bäckerin trägt einen Teil des Entwertungsrisikos und begrenzt den Kredit.",
          "target": "bogen-1-3"
        }
      ],
      "recalls": {}
    },
    "bogen-1-3": {
      "chapter": 7,
      "art": 7,
      "note": "Inflation verschob das Risiko zwischen Gläubigern und Schuldnern. Das Spiel macht dies an einer erfundenen Abrede über Brot sichtbar.",
      "place": "Berlin",
      "title": "Eine Kundin hört mit",
      "text": "Eine Mutter mit drei Kindern bittet um denselben Kredit. Der kleine Laden kann nicht den ganzen Hof versorgen. Frau Kroll möchte kein Vorrecht haben, das gerade dieser Mutter die Tür schließt. Jetzt ist eine Regel nötig, die das Geschäft tragen kann.",
      "choices": [
        {
          "label": "Kleine Tagesgrenzen vorschlagen",
          "result": "Mehr Familien bekommen wenigstens einen begrenzten Aufschub.",
          "target": "bogen-1-4"
        },
        {
          "label": "Eine gemeinsame Bürgschaft erfragen",
          "result": "Zwei Haushalte stehen füreinander ein und teilen das Risiko.",
          "target": "bogen-1-4"
        }
      ],
      "recalls": {}
    },
    "bogen-1-4": {
      "chapter": 8,
      "art": 8,
      "note": "Inflation verschob das Risiko zwischen Gläubigern und Schuldnern. Das Spiel macht dies an einer erfundenen Abrede über Brot sichtbar.",
      "place": "Berlin",
      "title": "Der Zahltag der Bäckerin",
      "text": "Der Mehllieferant kommt einen Tag früher. Die Bäckerin braucht Bargeld, noch ehe Frau Kroll bezahlt wird. Deine Mutter hatte eine Mahlzeit vorgestreckt; sie kann keinen ganzen Mehlsack finanzieren. Eine einzige Person soll das Risiko nicht allein tragen.",
      "choices": [
        {
          "label": "Die Anteile mehrerer Käufer vorziehen",
          "result": "Mehrere kleine Zahlungen halten den Laden für den nächsten Backtag offen.",
          "target": "bogen-1-8"
        },
        {
          "label": "Einen Teil der Schuld in Arbeit begleichen",
          "result": "Frau Kroll ordnet Bestellungen. Über den Rest wird eine neue Frist vereinbart.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-5": {
      "chapter": 6,
      "art": 7,
      "note": "Gemeinsames Einkaufen, Tauschen und andere Alltagshilfen konnten Not lindern. Sie konnten den Wertverlust einer Rente nicht rückgängig machen.",
      "place": "Berlin",
      "title": "Der Keller der Nachbarin",
      "text": "Zwei Säcke Kartoffeln stehen bereit. Einer riecht süßlich und feucht. Wer nur das Gewicht zählt, verspricht mehr Portionen als möglich. Mutter ruft nach einer Zahl, weil oben schon die ersten Töpfe auf dem Herd stehen.",
      "choices": [
        {
          "label": "Die schlechten Stellen gemeinsam auslesen",
          "result": "Aus zwei Säcken werden weniger, dafür verlässlich essbare Portionen.",
          "target": "bogen-1-6"
        },
        {
          "label": "Den besseren Sack für mehrere Tage teilen",
          "result": "Der beschädigte wird sofort verkocht. Für morgen bleibt feste Ware.",
          "target": "bogen-1-6"
        }
      ],
      "recalls": {}
    },
    "bogen-1-6": {
      "chapter": 7,
      "art": 9,
      "note": "Gemeinsames Einkaufen, Tauschen und andere Alltagshilfen konnten Not lindern. Sie konnten den Wertverlust einer Rente nicht rückgängig machen.",
      "place": "Berlin",
      "title": "Der fehlende Brennstoff",
      "text": "Die Kartoffeln sind geschält, doch das Holz reicht knapp bis zum Kochen. Im Vorderhaus besitzt der Hauswart einen Kohlenrest. Er will wissen, wer für die Hausgemeinschaft spricht und ob er dafür eine Mahlzeit bekommt.",
      "choices": [
        {
          "label": "Eine Abrede vor allen treffen",
          "result": "Der Hauswart erhält eine Portion und die Feuerstelle bleibt heiß.",
          "target": "bogen-1-7"
        },
        {
          "label": "Die Kochzeiten mit der Nachbarküche teilen",
          "result": "Eine zweite Familie setzt ihren Topf auf, solange das Wasser schon kocht.",
          "target": "bogen-1-7"
        }
      ],
      "recalls": {}
    },
    "bogen-1-7": {
      "chapter": 8,
      "art": 9,
      "note": "Gemeinsames Einkaufen, Tauschen und andere Alltagshilfen konnten Not lindern. Sie konnten den Wertverlust einer Rente nicht rückgängig machen.",
      "place": "Berlin",
      "title": "Die Schale am Fenster",
      "text": "Frau Kroll kommt spät von der Zahlstelle. Die letzte Schale steht am Fenster, während unten noch ein hungriges Kind fragt. Das Mädchen ist neu im Haus und kennt eure Abmachung nicht. Du hast für beides Verantwortung übernommen.",
      "choices": [
        {
          "label": "Deine eigene Portion mit dem Kind teilen",
          "result": "Frau Kroll findet die zugesagte Schale. Das Kind bleibt ebenfalls nicht hungrig.",
          "target": "bogen-1-8"
        },
        {
          "label": "Mit beiden die Verteilung neu besprechen",
          "result": "Aus einer reservierten Schale werden mit Brot zwei kleinere Mahlzeiten.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-8": {
      "chapter": 9,
      "art": 8,
      "note": "Inflation verschob das Risiko zwischen Gläubigern und Schuldnern. Das Spiel macht dies an einer erfundenen Abrede über Brot sichtbar.",
      "place": "Berlin",
      "title": "Das Geld in der Schürze",
      "text": "Als Frau Kroll ihren Vorschuss zurückzahlen will, ist die Summe vom Wochenbeginn fast wertlos. Sie möchte dennoch etwas beitragen. Ein Nachbar verlangt den heutigen Gegenwert. Wenn du hier einfach eine Regel durchsetzt, verliert ihr Frau Kroll als Mitentscheiderin.",
      "choices": [
        {
          "label": "Sie einen eigenen Ausgleich vorschlagen lassen",
          "result": "Sie übernimmt für einige Tage das Ordnen der Bedarfsliste.",
          "target": "bogen-1-9"
        },
        {
          "label": "Die ursprüngliche Abrede verlesen",
          "result": "Ihr trennt die damalige Verpflichtung von einer freiwilligen neuen Hilfe.",
          "target": "bogen-1-9"
        }
      ],
      "recalls": {
        "bogen-1-4:0": "Mehrere kleine Zahlungen halten den Laden für den nächsten Backtag offen.",
        "bogen-1-4:1": "Frau Kroll ordnet Bestellungen. Über den Rest wird eine neue Frist vereinbart.",
        "bogen-1-7:0": "Frau Kroll findet die zugesagte Schale. Das Kind bleibt ebenfalls nicht hungrig.",
        "bogen-1-7:1": "Aus einer reservierten Schale werden mit Brot zwei kleinere Mahlzeiten."
      }
    },
    "bogen-1-9": {
      "chapter": 10,
      "art": 4,
      "note": "Inflation verschob das Risiko zwischen Gläubigern und Schuldnern. Das Spiel macht dies an einer erfundenen Abrede über Brot sichtbar.",
      "place": "Berlin",
      "title": "Der Brief an die Setzerei",
      "text": "Der Meister möchte von eurem Versuch berichten. Ein Nachbar fürchtet Spott, wenn das ganze Viertel liest, wer nur mit Hilfe gegessen hat. Frau Kroll hält die alltägliche Rechnung dagegen für wichtig. Beide haben gute Gründe.",
      "choices": [
        {
          "label": "Ohne persönliche Namen berichten",
          "result": "Die Rechnung wird überprüfbar. Die Namen bleiben im Hof.",
          "target": "bogen-1-10"
        },
        {
          "label": "Frau Kroll über ihre eigene Zeile verfügen lassen",
          "result": "Sie gibt nur den Teil ihrer Geschichte frei, den sie öffentlich vertreten will.",
          "target": "bogen-1-10"
        }
      ],
      "recalls": {}
    },
    "bogen-1-10": {
      "chapter": 11,
      "art": 9,
      "note": "Inflation verschob das Risiko zwischen Gläubigern und Schuldnern. Das Spiel macht dies an einer erfundenen Abrede über Brot sichtbar.",
      "place": "Berlin",
      "title": "Das Blatt neben der Kellertür",
      "text": "Neben der ersten Notiz zur Brotschlange hängt jetzt eine Abrede, die auch für die nächste Krise taugen soll. Dein Bruder möchte das Blatt in den Ofen werfen. Das Papier ist trocken, die Wohnung ist kalt, der Versuch liegt hinter euch.",
      "choices": [
        {
          "label": "Die Vereinbarung im Hausbuch sichern",
          "result": "Frieda kann später zeigen, wie aus einer Zahl eine Regel für Menschen wurde.",
          "target": "weg-6"
        },
        {
          "label": "Eine Abschrift an die Redaktion geben",
          "result": "Das Viertelblatt bekommt eine Stimme aus einem Hof, der sonst in keiner Ausgabe vorkäme.",
          "target": "weg-6"
        }
      ],
      "recalls": {}
    },
    "ausklang-2": {
      "chapter": 18,
      "art": 13,
      "note": "Inflation verschob das Risiko zwischen Gläubigern und Schuldnern. Das Spiel macht dies an einer erfundenen Abrede über Brot sichtbar.",
      "place": "Ein Jahrgang für den Hof",
      "title": "Der Kreditstrich im Hausbuch",
      "text": "Frau Kroll bringt im März 1933 den Zettel der Bäckerin mit. Er war damals klein genug für ihre Schürzentasche. Jetzt sitzen Menschen im Hof, die sich öffentlich kaum noch zu sprechen trauen. Wen darf dein Bericht als Zeugin nennen?",
      "choices": [
        {
          "label": "Frau Kroll selbst über ihre Zeile verfügen lassen",
          "result": "",
          "target": "epilog-2-0",
          "immediateEnd": true
        },
        {
          "label": "Die Rechnung ohne Namen erläutern",
          "result": "",
          "target": "epilog-2-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Frieda kann später zeigen, wie aus einer Zahl eine Regel für Menschen wurde.",
        "bogen-1-10:1": "Das Viertelblatt bekommt eine Stimme aus einem Hof, der sonst in keiner Ausgabe vorkäme."
      }
    },
    "ausklang-3": {
      "chapter": 18,
      "art": 13,
      "note": "Gemeinsames Einkaufen, Tauschen und andere Alltagshilfen konnten Not lindern. Sie konnten den Wertverlust einer Rente nicht rückgängig machen.",
      "place": "Ein Jahrgang für den Hof",
      "title": "Das Blatt neben der Kellertür",
      "text": "Ein Nachbar will die Küchenliste aus der Inflationszeit wegwerfen. Sie enthält Namen, die im März 1933 nicht öffentlich ausgestellt sein sollen. Frieda erkennt darauf die Schrift des fehlenden Kollegen. Seine Schwester wartet im Hausflur.",
      "choices": [
        {
          "label": "Das Original mit der Schwester sichern",
          "result": "",
          "target": "epilog-3-0",
          "immediateEnd": true
        },
        {
          "label": "Die Beteiligten ihre Erinnerung ergänzen lassen",
          "result": "",
          "target": "epilog-3-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Frieda kann später zeigen, wie aus einer Zahl eine Regel für Menschen wurde.",
        "bogen-1-10:1": "Das Viertelblatt bekommt eine Stimme aus einem Hof, der sonst in keiner Ausgabe vorkäme."
      }
    }
  },
  "endings": {
    "ende-0": {
      "title": "Die letzte Ausgabe",
      "text": "Was deine Druckerei aufgehoben hat, zeigt eine Republik voller Streit und Möglichkeiten. Unter der Diktatur verändert sich, was Menschen gefahrlos drucken können."
    },
    "ende-1": {
      "title": "Die gebundene Zeitung",
      "text": "Du bindest die alten Ausgaben. Später wird jemand einen Wahlaufruf aufschlagen können und daneben den Alltag jener Menschen lesen, an die er gerichtet war."
    },
    "ende-2": {
      "title": "Eine Stimme aus dem Hof",
      "text": "Die Schwester erkennt im Bericht den Ton ihres Bruders. Deine Notizen aus dem Hof geben Menschen einen Namen, die in den großen Überschriften kaum vorkamen."
    },
    "ende-3": {
      "title": "Das Hausbuch",
      "text": "Deine Sammlung beginnt am Küchentisch der Mutter und endet mit einem Kollegen, der fehlt. Der Ausgang der Republik war für die Menschen von 1919 noch keine Gewissheit."
    },
    "epilog-0-0": {
      "title": "Die Handschrift des Bruders",
      "text": "Der Bogen kehrt in die Familie zurück. Eine Abschrift im Viertelblatt hält fest, dass eine gedruckte Zusage einmal von einer zweiten Nachfrage abhing."
    },
    "epilog-0-1": {
      "title": "Die zweite Nachfrage",
      "text": "Der Jahrgang bewahrt nicht nur eine fertige Meldung, sondern den Zweifel davor. Über den Verbleib des Kollegen gibt der Fund keine falsche Gewissheit."
    },
    "epilog-1-0": {
      "title": "Der vertraute Rand",
      "text": "Seine eigenen Notizen bleiben bei der Familie. In der Redaktion bleibt ein Exemplar, das den gedruckten Text ohne private Namen überliefert."
    },
    "epilog-1-1": {
      "title": "Zwei Fassungen einer Zeile",
      "text": "Spätere Leser können sehen, wie eine Zeitung ihre eigenen Worte veränderte. Die Schwester bestimmt, welcher Teil des Blattes von ihr stammt."
    },
    "epilog-2-0": {
      "title": "Eine Stimme im Hof",
      "text": "Ihre eigene Zeile bleibt erhalten. Der Zettel erzählt von den Entscheidungen einer Frau, die in den großen Überschriften kaum zu finden war."
    },
    "epilog-2-1": {
      "title": "Der Preis eines Laibes",
      "text": "Der spätere Leser kann die Inflation an einer einzelnen Abrede verstehen. Die privaten Namen bleiben bei den Menschen, deren Alltag das Buch bewahrt."
    },
    "epilog-3-0": {
      "title": "Die Küchenseite",
      "text": "Die Familie bewahrt das Original. Deine Kopie berichtet, wie ein Hof zusammen aß, und verrät keine privaten Angaben der Nachbarn."
    },
    "epilog-3-1": {
      "title": "Der Hof schreibt mit",
      "text": "Aus einer Liste von Bedürftigen wird eine Sammlung selbst gewählter Erinnerungen. In welchem politischen Klima sie entstand, hältst du mit Datum fest."
    }
  },
  "afterword": {},
  "color": "#544659",
  "foil": "#f0bc86",
  "chapters": 18,
  "endingRouteScene": "weg-2-1",
  "endArt": 13,
  "theme": "Ein Jahrgang für den Hof",
  "goal": "Ein Viertelblatt bewahren, an dem Menschen ihre eigene Geschichte wiedererkennen.",
  "coverArt": 10,
  "acts": [
    "Die erste Stimme",
    "Die Ausgabe vor Ladenschluss",
    "Kredit für den Hof",
    "Was eine Rechnung verschweigt",
    "Die Republik unter Druck",
    "Der letzte Jahrgang"
  ],
  "routeEndings": {
    "bogen-0-2": "ausklang-0",
    "bogen-0-5": "ausklang-1",
    "bogen-1-2": "ausklang-2",
    "bogen-1-5": "ausklang-3"
  }
};
