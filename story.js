const story = {
  "title": "Zwischen den Zeiten",
  "subtitle": "Friedas Viertelblatt",
  "period": "Berlin · 1919–1933",
  "role": "Als Frieda arbeitest du an einer kleinen Zeitung. Zwischen der ersten Wahl deiner Mutter und dem Ende der Republik sammelst du Stimmen, Zahlen und Widerspruch.",
  "intro": "Berlin, Januar 1919. Du heißt Frieda. Am Küchentisch glättet deine Mutter ihren Wahlschein. Zum ersten Mal kann sie bei einer landesweiten Wahl abstimmen. In der Druckerei wartet die nächste Ausgabe eures Viertelblatts. Dein Auftrag ist ein Bericht über diesen Sonntag.",
  "images": [
    "Ein Zeitungskiosk im Berlin der Weimarer Republik.",
    "Wartende vor einem Arbeitsamt.",
    "Eine Setzerei bei der Arbeit.",
    "Ein Wahlraum in der Weimarer Republik."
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
      "art": 3,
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
          "target": "weg-3"
        },
        {
          "label": "Einen Tausch mit dem Händler anbieten",
          "result": "Ihr druckt Anzeigen für Papier. Du erfährst, wie abhängig das Blatt vom Handel ist.",
          "target": "weg-3"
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
          "target": "weg-6"
        },
        {
          "label": "Tagespreise im Haus anschlagen",
          "result": "Die Treppe wird zu deiner kleinen Nachrichtenstelle.",
          "target": "weg-6"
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
      "chapter": 4,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Berlin",
      "title": "Die neue Rechnung",
      "art": 2,
      "text": "November 1923. Mit der Rentenmark beruhigen sich die Preise. Euer Lieferant streicht die alte Preistafel ab. Die gesparten Papiermark des Meisters bleiben nahezu wertlos.",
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
      "recalls": {}
    },
    "weg-4-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Berlin",
      "title": "Die Leinwand im Hof",
      "art": 0,
      "text": "1926. Ein Kino eröffnet um die Ecke. Eine Setzerin will über ihre erste Vorstellung berichten. Der Redakteur braucht die Seite eigentlich für einen Streit um die Mieten.",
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
      "recalls": {}
    },
    "weg-5-0": {
      "chapter": 6,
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Berlin",
      "title": "Eine abbestellte Anzeige",
      "art": 2,
      "text": "1930. Drei Inserenten sagen binnen einer Woche ab. Das Blatt kann die nächste Ausgabe nur mit weniger Seiten bezahlen. In der Setzerei steht ein Arbeitsplatz auf dem Spiel.",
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
      }
    },
    "weg-6-0": {
      "chapter": 4,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Berlin",
      "title": "Der erste feste Preis",
      "art": 1,
      "text": "November 1923. An der Treppe hängt endlich mehrere Tage dieselbe Zahl. Die ältere Nachbarin hat trotzdem kaum Geld. Ihr Sparkonto hat die Inflation nicht überstanden.",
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
      "recalls": {}
    },
    "weg-7-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Berlin",
      "title": "Die neue Wohnung",
      "art": 1,
      "text": "1927. Eine Familie bekommt Aussicht auf eine moderne Wohnung. Die Miete wäre höher, die Küche heller. Ihr bisheriges Zimmer könnte jemand aus dem Hof übernehmen.",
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
      "recalls": {}
    },
    "weg-8-0": {
      "chapter": 6,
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Berlin",
      "title": "Der Stempel am Schalter",
      "art": 1,
      "text": "1931. Ein Nachbar steht seit Wochen ohne Arbeit da. Am Schalter erfährt er, dass sich seine Unterstützung ändern wird. Er kann die Berechnung nicht nachvollziehen.",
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
      }
    },
    "weg-9-0": {
      "chapter": 7,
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
      "chapter": 7,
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
      "chapter": 7,
      "place": "Berlin",
      "title": "Das Plakat vor der Wahl",
      "art": 3,
      "text": "Sommer 1932. Auf der Litfaßsäule überkleben sich Parteien. Ein Nachbar behauptet, ein einziges Wahlergebnis entscheide sofort über die Regierung. Frieda holt das Heft von 1919 hervor.",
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
      }
    },
    "weg-10-0": {
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
      "place": "Berlin",
      "title": "Die Ernennung",
      "art": 0,
      "text": "Am 30. Januar 1933 bringt ein Bote eine Sonderausgabe. Hindenburg hat Hitler zum Reichskanzler ernannt. Ein Junge ruft, er sei an diesem Morgen gewählt worden. Deine Mutter schaut in den Kalender.",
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
      "recalls": {}
    },
    "weg-11-0": {
      "chapter": 9,
      "place": "Die letzte freie Zeile",
      "title": "Die Schwester aufsuchen",
      "art": 2,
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
      "chapter": 9,
      "place": "Die letzte freie Zeile",
      "title": "Die alten Jahrgänge ordnen",
      "art": 2,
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
      "chapter": 9,
      "place": "Berlin",
      "title": "Die letzte freie Zeile",
      "art": 2,
      "text": "Berlin, März 1933. Hitler wurde am 30. Januar zum Kanzler ernannt. Nach dem Reichstagsbrand sind Grundrechte außer Kraft gesetzt. Ein Kollege erscheint nicht in der Setzerei. Seine Schwester möchte wissen, was aus seinem letzten Artikel wird.",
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
    }
  },
  "afterword": {},
  "color": "#544659",
  "foil": "#f0bc86",
  "chapters": 9,
  "endingRouteScene": "weg-2-1",
  "endArt": 2
};
