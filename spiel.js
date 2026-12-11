"use strict";

const issues = window.ausgaben;
const main = document.querySelector("#game");
const panel = document.querySelector("#panel");
const key = "pytales:viertelblatt:1";
const stages = [
  "cover",
  "name",
  "opening",
  "research",
  "findings",
  "desk",
  "layout",
  "proof",
  "printed",
  "mystery",
  "route",
  "compare",
  "endingchoice",
  "ending",
];
const routeNames = { lokal: "Lokalreportage", verlag: "Verlag und Redaktion" };
const layouts = ["Schlagzeile über die ganze Breite", "Bericht im Spaltensatz"];

function newDraft() {
  return {
    method: null,
    checked: [false, false],
    lead: 0,
    format: 0,
    signed: false,
    pressChecked: false,
  };
}
function fresh() {
  return {
    stage: "cover",
    name: "Frieda",
    year: 0,
    route: null,
    draft: newDraft(),
    editions: [],
    clues: [],
    solved: false,
    compared: false,
    end: null,
  };
}
function validSave(saved) {
  if (
    !saved ||
    !stages.includes(saved.stage) ||
    typeof saved.name !== "string" ||
    !Number.isInteger(saved.year) ||
    !issues[saved.year] ||
    !Array.isArray(saved.editions) ||
    !Array.isArray(saved.clues) ||
    !saved.clues.every((i) => Number.isInteger(i) && i >= 0 && i < 3)
  )
    return false;
  const pick = (i) => i === 0 || i === 1;
  const d = saved.draft;
  if (
    !d ||
    !pick(d.lead) ||
    !pick(d.format) ||
    !Array.isArray(d.checked) ||
    d.checked.length !== 2 ||
    !d.checked.every((x) => typeof x === "boolean")
  )
    return false;
  if (saved.year > 0 && !Object.hasOwn(routeNames, saved.route)) return false;
  if (saved.stage === "ending" && !pick(saved.end)) return false;
  if (
    [
      "findings",
      "desk",
      "layout",
      "proof",
      "printed",
      "mystery",
      "route",
      "endingchoice",
      "ending",
    ].includes(saved.stage) &&
    !pick(d.method)
  )
    return false;
  const printed = [
    "printed",
    "mystery",
    "route",
    "endingchoice",
    "ending",
  ].includes(saved.stage);
  if (saved.editions.length !== saved.year + Number(printed)) return false;
  return saved.editions.every(
    (p, i) =>
      p &&
      p.year === i &&
      pick(p.lead) &&
      pick(p.format) &&
      [
        "title",
        "text",
        "deck",
        "date",
        "price",
        "byline",
        "method",
        "bond",
        "consequence",
      ].every((k) => typeof p[k] === "string") &&
      issues[i].sources.some((source) => source.id === p.source),
  );
}
function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (validSave(saved)) return saved;
  } catch {
    /* Start at the cover if a save is unavailable. */
  }
  return fresh();
}
let s = restore();
let archiveIndex = 0;
let savedLocally = true;
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(s));
  } catch {
    savedLocally = false;
  }
}
function esc(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
const fill = (text) => String(text).replaceAll("{name}", () => s.name);
const t = (text) => esc(fill(text));
const issue = () => issues[s.year];
const route = () => s.route || "lokal";
const methods = () => issue().routes[route()].methods;
const para = (text) => "<p>" + t(text) + "</p>";
function btn(action, label, cls = "primary", attrs = "") {
  return (
    '<button type="button" class="' +
    cls +
    '" data-action="' +
    action +
    '" ' +
    attrs +
    ">" +
    esc(label) +
    "</button>"
  );
}
const opt = (action, i, label, selected) =>
  btn(
    action,
    label,
    "option",
    'data-index="' +
      i +
      '"' +
      (typeof selected === "boolean" ? ' aria-pressed="' + selected + '"' : ""),
  );
const folio = (left, right) =>
  '<div class="folio-line"><span>' +
  esc(left) +
  "</span><span>" +
  esc(right) +
  "</span></div>";
const eyebrow = (text) => '<p class="eyebrow">' + esc(text) + "</p>";
const h1 = (text) => '<h1 tabindex="-1">' + esc(text) + "</h1>";
function art(i, cover = false) {
  const d = issues[i];
  const places = [
    "Am Kiosk vor dem Wahlgang",
    "In der Setzerei",
    "Am Lesetisch",
    "Nach Redaktionsschluss",
  ];
  return (
    '<figure class="' +
    (cover ? "cover-art" : "stage-art") +
    '"><img src="bilder/viertel-' +
    d.year +
    '.webp" width="768" height="512" alt="' +
    t(d.scene) +
    '"><figcaption><span>' +
    places[i] +
    "</span><span>Berlin, " +
    esc(d.year) +
    "</span></figcaption></figure>"
  );
}
function scene(title, copy, actions, kicker = issue().place) {
  return (
    '<div class="stage-grid">' +
    art(s.year) +
    '<section class="stage-copy">' +
    eyebrow(kicker) +
    h1(title) +
    copy +
    '<div class="actions">' +
    actions +
    "</div></section></div>"
  );
}
const full = (title, copy, tag) =>
  '<section class="desk">' + eyebrow(tag) + h1(title) + copy + "</section>";
function ref(source) {
  return (
    '<a href="' +
    esc(source.url) +
    '" target="_blank" rel="noopener noreferrer">' +
    esc(source.title) +
    "</a>"
  );
}
function issueRef(id) {
  return ref(issue().sources.find((x) => x.id === id));
}
function cover() {
  return (
    folio("PyTales  /  Geschichtsspiele", "Berlin  ·  1919—1933") +
    '<div class="cover-grid"><section class="cover-copy">' +
    eyebrow("Ein historisches Redaktionsspiel") +
    '<h1 tabindex="-1">Zwischen<br>den <em class="accent">Zeiten</em></h1>' +
    '<p class="standfirst">Vier Ausgaben. Ein Berliner Viertelblatt.</p>' +
    "<blockquote>»Heb mir die Zeitung von heute auf.«<cite>Mutter, am Morgen ihrer ersten Wahl</cite></blockquote>" +
    btn("start", "Spiel beginnen →") +
    "</section>" +
    art(0, true) +
    "</div>" +
    '<div class="issue-strip" aria-label="Die vier Ausgaben">' +
    [
      "1919 · Die Wahl",
      "1923 · Der Preis",
      "1927 · Die Lesestunde",
      "1933 · Der letzte Satz",
    ]
      .map((x) => "<span>" + x + "</span>")
      .join("") +
    "</div>"
  );
}
function namePage() {
  return scene(
    "Wie ruft Mutter dich?",
    para(
      "»Dein Tee wird kalt!« Durch die Küchentür siehst du schon ihren guten Mantel. Auf dem Stuhl liegt ein Zettel mit der Anschrift des Wahllokals.",
    ) +
      '<form id="names"><label for="given-name">Dein Vorname im Viertelblatt</label><input id="given-name" name="name" maxlength="32" autocomplete="off" value="' +
      esc(s.name) +
      '" required><button class="primary" data-action="begin">Mit zur Wahl →</button></form>',
    "",
    "Sonntag, 19. Januar 1919",
  );
}
function previousEcho() {
  const p = s.editions.at(-1);
  if (!p) return "";
  const leads = [
    [
      "Mutter hat die Spalte mit ihrem Namen so oft gefaltet, dass sie in ihr Portemonnaie passt. Wenn sie bezahlt, rutscht der Rand zwischen die Scheine.",
      "Pauls Schwester Lotte hat eure Anleitung für den Gang an die Urne aufgehoben. Einen Umschlag faltet sie seitdem noch genauso vor, wenn sie ihren Lehrmädchen von der Wahl erzählt.",
    ],
    [
      "Am Kiosk steckt der ausgeschnittene Bericht von 1923 noch immer bei den Rechnungen. Paul schlägt darin nach, bevor er wieder jemandem einen Preis verspricht.",
      "Lotte hat eure Auskunft von 1923 auf die Rückseite ihres Haushaltsbuchs geklebt. Sie bringt das Buch mit, wenn Zahlen im Viertel die Runde machen.",
    ],
    [
      "Zum Treffen kommt eine Frau, die in eurer Ausgabe von 1927 zum ersten Mal über die Versicherung gelesen hat. Diesmal möchte sie wissen, wer für eine gedruckte Zeile noch einstehen kann.",
      "Der Lesetisch aus eurem Bericht von 1927 steht noch da. Die Frauen schieben ihn jetzt vom Fenster weg, bevor sie sich setzen.",
    ],
  ];
  return (
    '<aside class="notice">' +
    eyebrow("Was aus deiner Ausgabe wurde") +
    para(leads[p.year][p.lead]) +
    para(p.bond) +
    "</aside>"
  );
}
function opening() {
  const d = issue();
  return scene(
    d.title,
    para(d.opening) +
      previousEcho() +
      '<blockquote class="letter">' +
      t(d.letter) +
      "</blockquote>",
    s.year === 3 && !s.compared
      ? btn("compare", "Lottes Ausschnitt ansehen →")
      : btn("research", "Zur Recherche →"),
  );
}
function familiarHand() {
  if (s.year < 2) return "";
  // Your 1923 research changes who helps you, even ten years later.
  const earlier = s.editions[1];
  const local = earlier.route === "lokal";
  const second = earlier.methodIndex === 1;
  let author, messages;
  if (local && !second) {
    author = "Marta";
    messages = [
      "Mutter nimmt die gestickte Bezugskarte aus der Brusttasche. »Als du mit mir zum Kiosk gekommen bist, haben die anderen endlich gesehen, wozu sie gut war.« Sie setzt sich ans Fenster und hält nach den Arbeiterinnen Ausschau.",
      "Mutter wartet vor dem Satzraum. Auf die Rückseite der Bezugskarte von 1923 hat sie die Namen der Leute geschrieben, die sich heute bei ihr ein Blatt abholen wollen. Sie zeigt dir nur die Striche auf der Vorderseite. So viele Exemplare sollst du ihr geben.",
    ];
  } else if (local) {
    author = "Paul";
    messages = [
      "Paul sieht dein zugeklapptes Heft. Er erinnert sich an euren Gang ins Papierlager. Jetzt vertraut er dir an, warum er den Laden noch vor sechs schließen wollte. Beim Licht spart er schon seit Wochen. Im Artikel will er das keinem vorrechnen.",
      "Paul kommt durch den Seiteneingang. »Im Papierlager hast du damals das Heft zugemacht.« Er legt ein Bündel auf den Tisch. Es reicht für eine weitere Reihe Abzüge, wenn du ihm die Namen der Abholenden ersparst.",
    ];
  } else if (!second) {
    author = "Paul";
    messages = [
      "Paul schlägt die Seite auf, auf der ihr die Bezugshefte mit Tinte abgerechnet habt. Darunter liegt die Rechnung für das Licht. Er legt sie offen in die Runde. Die Vereinsmitglieder können selbst ausrechnen, was eine längere Öffnung kostet.",
      "Paul kennt noch deine Handschrift unter der Rechnung von 1923. Für die Schlussauflage gibt er dir sein Kassenheft. Eine einzige Zahl will er später darin sehen: wie viele Stück er tatsächlich abgeholt hat.",
    ];
  } else {
    author = "Emil";
    messages = [
      "Emil tritt zur Seite, als du den Papierschrank aufschließt. Seit der knappen Auflage im November 1923 ist das auch dein Schlüssel. Aus einem schmalen Bogen schneidest du Stimmzettel für die Lesestube.",
      "Dein Schlüssel von 1923 passt noch. Emil hat ein Fach im Papierschrank leer gelassen. Dort könnt ihr eure letzte Fahne hinlegen, bis ihr einig seid, welche Zeilen der Setzer heute noch verantworten kann.",
    ];
  }
  return (
    '<details class="notice"><summary>' +
    esc(author) +
    " vor Redaktionsschluss aufsuchen</summary>" +
    para(messages[s.year - 2]) +
    "</details>"
  );
}
function research() {
  const r = issue().routes[route()];
  return scene(
    s.year === 0 ? "Vor dem ersten Satz" : routeNames[route()],
    para(r.lead) + familiarHand(),
    r.methods.map((m, i) => opt("method", i, m.label)).join(""),
    "Recherche  /  " + issue().date,
  );
}
function findings() {
  const m = methods()[s.draft.method];
  return scene(
    m.label,
    para(m.text) + '<aside class="notice">' + para(m.bond) + "</aside>",
    btn("desk", "An den Zeitungstisch →"),
    "Aus deinem Notizbuch",
  );
}
function pressCutting(c, i) {
  if (!c.press) return "";
  const p = c.press;
  const answers = [1, 0]
    .map((j) =>
      btn(
        "press-answer",
        p.answers[j],
        "option",
        'data-index="' +
          i +
          '" data-answer="' +
          (j === 0 ? "correct" : "wrong") +
          '"',
      ),
    )
    .join("");
  return (
    '<details class="press-cutting" ' +
    (s.draft.pressChecked ? "open" : "") +
    "><summary>Die historische Zeitung danebenlegen</summary><h3>" +
    t(p.title) +
    "</h3>" +
    para(p.text) +
    "<p>" +
    issueRef(p.source) +
    "</p>" +
    (s.draft.pressChecked
      ? '<div class="notice" role="status" id="press-result">' +
        para(p.explain) +
        "</div>"
      : "<h4>" +
        t(p.question) +
        '</h4><div class="actions">' +
        answers +
        '</div><p role="status" id="press-hint"></p>') +
    "</details>"
  );
}
function cardView(c, i) {
  const ok = s.draft.checked[i];
  const answers = c.answers
    .map((a, j) =>
      btn(
        "answer",
        a,
        "option",
        'data-index="' +
          i +
          '" data-answer="' +
          (j === 0 ? "correct" : "wrong") +
          '"',
      ),
    )
    .filter(Boolean);
  if ((s.year + i) % 2 === 0) answers.reverse();
  return (
    '<article class="source-card" id="card-' +
    i +
    '">' +
    eyebrow("Beleg " + (i + 1) + "  /  " + c.origin) +
    "<h2>" +
    t(c.label) +
    "</h2>" +
    para(c.excerpt) +
    "<details><summary>Fundstelle prüfen</summary><p>" +
    issueRef(c.source) +
    "</p></details>" +
    (ok
      ? '<div class="notice" role="status"><strong>Geprüft</strong>' +
        para(c.explain) +
        "</div>"
      : "<h3>" +
        t(c.question) +
        '</h3><div class="actions">' +
        answers.join("") +
        '</div><p class="hint" role="status" id="hint-' +
        i +
        '"></p>') +
    pressCutting(c, i) +
    "</article>"
  );
}
function desk() {
  return full(
    "Am Zeitungstisch",
    para(
      "»{name}, lies mir den Beleg noch einmal vor, bevor ich die Zeile setze«, sagt Emil.",
    ) +
      para(issue().deskIntro) +
      '<div class="card-grid">' +
      issue().cards.map(cardView).join("") +
      "</div>" +
      btn(
        "layout",
        "Zur Titelseite →",
        "primary",
        s.draft.checked.every(Boolean) ? "" : "disabled",
      ),
    "Quellen prüfen  /  " + issue().date,
  );
}
function layout() {
  const d = issue(),
    p = s.draft;
  return full(
    "Was kommt aufs Blatt?",
    para(
      "Für eine Geschichte reicht der Satz. Wähle den Aufmacher, setze die Überschrift und entscheide, wer für den Text zeichnet.",
    ) +
      '<fieldset><legend>1 · Aufmacher</legend><div class="card-grid">' +
      d.stories
        .map(
          (story, i) =>
            '<div class="source-card">' +
            opt("lead", i, story.title, i === p.lead) +
            para(story.deck) +
            "<details><summary>Beleg zum Beitrag</summary>" +
            issueRef(story.source) +
            "</details></div>",
        )
        .join("") +
      "</div></fieldset>" +
      '<fieldset><legend>2 · Satz der Titelseite</legend><div class="actions">' +
      layouts.map((txt, i) => opt("format", i, txt, p.format === i)).join("") +
      "</div></fieldset>" +
      '<fieldset><legend>3 · Autorenzeile</legend><div class="actions">' +
      opt("byline", 0, "Die Redaktion", !p.signed) +
      opt("byline", 1, "Von " + s.name, p.signed) +
      "</div></fieldset>" +
      btn("proof", "Abzug ansehen →"),
    "Redaktionsschluss",
  );
}
function snapshot() {
  const d = issue(),
    p = s.draft,
    story = d.stories[p.lead],
    method = methods()[p.method];
  return {
    year: s.year,
    date: d.date,
    price: d.price,
    lead: p.lead,
    format: p.format,
    signed: p.signed,
    route: s.route,
    title: fill(story.title),
    deck: fill(story.deck),
    text: fill(story.text),
    byline: p.signed ? "Von " + s.name : "Die Redaktion",
    methodIndex: p.method,
    method: fill(method.label),
    bond: fill(method.bond),
    consequence: fill(story.consequence),
    source: story.source,
  };
}
function front(p) {
  return (
    '<article class="front ' +
    (p.format ? "spalten" : "breit") +
    '" aria-label="Titelseite vom ' +
    esc(p.date) +
    '">' +
    '<div class="paper-date"><span>Berlin</span><span>' +
    esc(p.date) +
    '</span></div><div class="paper-name">Das Viertelblatt</div>' +
    '<div class="paper-date"><span>Unabhängige Viertelzeitung</span><span>' +
    esc(p.price) +
    "</span></div>" +
    '<h2 class="headline">' +
    esc(p.title) +
    '</h2><p class="deck">' +
    esc(p.deck) +
    '</p><p class="byline">' +
    esc(p.byline) +
    "</p>" +
    '<div class="columns">' +
    esc(p.text)
      .split(/\n+/)
      .map((x) => "<p>" + x + "</p>")
      .join("") +
    "</div>" +
    '<div class="paper-date small-story">Fiktive Spielausgabe · Seite 1</div></article>'
  );
}
function proof() {
  return full(
    "Der letzte Abzug",
    front(snapshot()) +
      '<div class="actions">' +
      btn("print", "Ausgabe drucken →") +
      btn("layout", "Satz ändern", "quiet") +
      "</div>",
    "Korrekturfahne  /  " + issue().date,
  );
}
function printed() {
  const p = s.editions[s.year];
  const hook =
    s.year === 0
      ? para(
          "Mutter liest die Seite zweimal. Ihr Finger läuft bis zur letzten Zeile. »Und wo ist Lotte?« Die Frau vom Nähtisch hatte ihr einen Satz versprochen. Auf dem Abzug siehst du noch den Abdruck der Schnur, mit der Emil den Satz zusammengebunden hat.",
        )
      : "";
  return full(
    "Frisch aus der Presse",
    '<div class="spread">' +
      front(p) +
      "<section>" +
      eyebrow("Am Kiosk") +
      para(p.consequence) +
      hook +
      btn(
        "next",
        [
          "Dem fehlenden Satz nachgehen →",
          "Die Ausgabe von 1927 öffnen →",
          "Die Ausgabe von 1933 öffnen →",
          "Die Setzerei abschließen →",
        ][s.year],
      ) +
      "</section></div>",
    "Erschienen  /  " + issue().date,
  );
}
const clues = [
  [
    "Den ersten Satzabzug umdrehen",
    "Über der Zeile klebt ein Streifen Papier. Du hältst ihn ans Fenster. Darunter steht: »In der Kabine gehört die Minute mir.« Im Satz davor steht noch »eine der drei Näherinnen aus dem zweiten Hof«. Emil hat daneben ein Fragezeichen gesetzt.",
  ],
  [
    "Emils Auftragsbuch aufschlagen",
    "16 Uhr: Leserinnenzeile gesetzt. 16 Uhr 20: Besuch aus dem zweiten Hof. 16 Uhr 25: eine Zeile herausnehmen. Der Rotstift des Verlegers liegt noch ungespitzt in seiner Rille.",
  ],
  [
    "Lottes Umschlag öffnen",
    "Du erkennst den blauen Faden, mit dem Lotte ihre Manschette flickt. Im Umschlag liegt ein Zettel für Emil. »Meine beiden Kolleginnen werden schon gefragt, wie wir drei gewählt haben. Die Werkstatt erkennt man auch ohne Namen. Gib mir meinen Satz zurück. L. K.«",
  ],
];
function mystery() {
  const items = clues
    .map(
      ([label, txt], i) =>
        '<article class="source-card">' +
        opt("clue", i, label, s.clues.includes(i)) +
        (s.clues.includes(i) ? para(txt) : "") +
        "</article>",
    )
    .join("");
  return full(
    "Eine Zeile weniger",
    para(
      "Dein Aufmacher ist genau so erschienen, wie du ihn freigegeben hast. Lottes Satz war für den Fuß der Seite bestimmt. Du gehst noch einmal an den Setzkasten.",
    ) +
      '<div class="compare-grid">' +
      items +
      "</div>" +
      (s.solved
        ? '<aside class="notice">' +
          para(
            "Mutter lässt den Zeitungsausschnitt sinken. »Ich wollte ihre Stimme aufheben.« Lotte zieht einen Stuhl heran. »Dann heb auch auf, dass ich meinen Satz zurückverlangen konnte.« Mutter faltet das Blatt genau an der Stelle, an der er fehlt.",
          ) +
          "</aside>" +
          btn("route", "Deinen Platz in der Redaktion wählen →")
        : s.clues.length === 3
          ? "<h2>Was sagst du Mutter?</h2>" +
            opt(
              "deduce",
              0,
              "Emil musste Platz für meinen Aufmacher schaffen.",
            ) +
            opt("deduce", 1, "Lotte hat selbst um die Streichung gebeten.") +
            '<p class="hint" role="status" id="deduction"></p>'
          : '<p class="hint">Prüfe die drei Spuren in deiner Reihenfolge.</p>'),
    "Nach Redaktionsschluss  /  1919",
  );
}
function chooseRoute() {
  return scene(
    "Zwei Plätze am Tisch",
    para(
      "Emil hängt einen zweiten Schlüssel an den Nagel. »Du kennst die Leute und du kennst den Kasten. Für beides zugleich reichen deine Tage bald nicht mehr.«",
    ) +
      para(
        "Draußen wartet Lotte mit einem leeren Notizheft. Neben der Kasse liegt Pauls Liste mit den unverkauften Exemplaren.",
      ),
    opt("route", 0, "Mit Lotte ins Viertel · Lokalreportage") +
      opt("route", 1, "Mit Paul die Auflage tragen · Verlag und Redaktion"),
    "Dein Arbeitsweg",
  );
}
function compare() {
  const p = s.editions[1];
  return full(
    "Lottes Ausschnitt",
    para(
      "Lotte hat das Papier mit Nähgarn an eine Karte geheftet. »Das habt ihr damals doch beides gedruckt, den Bericht über das Geld und den über die Abos?« Sie löst den Knoten, damit du den Rand lesen kannst.",
    ) +
      '<div class="compare-grid"><section class="source-card">' +
      eyebrow("Originalausgabe  /  " + p.date) +
      "<h2>" +
      esc(p.title) +
      "</h2><p>" +
      esc(p.deck) +
      '</p><p class="byline">' +
      esc(p.byline) +
      "</p>" +
      btn("clipping", "Das ganze Blatt lesen", "quiet") +
      "</section>" +
      '<section class="source-card">' +
      eyebrow("Spätere Erinnerung  /  März 1933") +
      para(
        "»Wir haben am selben Tisch über beides geredet. In meinem Kopf steht das alles auf dieser Seite«, sagt Lotte. Auf dem Karton hat sie nachträglich zwei Stichworte mit Bleistift ergänzt.",
      ) +
      "</section>" +
      '<section class="source-card">' +
      eyebrow("Dein damaliger Redaktionszettel") +
      para("Recherche: " + p.method) +
      para("Zurückgestellt: »" + issues[1].stories[1 - p.lead].title + "«.") +
      para("Satz: " + layouts[p.format] + ".") +
      "</section></div>" +
      (s.compared
        ? '<aside class="notice">' +
          para(
            "Lotte zieht mit dem Bleistift einen Strich zwischen den Ausschnitt und ihre beiden Wörter. »Den zweiten Bericht habe ich wohl am Tisch gehört. Dann muss auf dem Karton stehen, von wann meine Notiz ist.« Sie schreibt März 1933 darunter.",
          ) +
          "</aside>" +
          btn("research", "Zur letzten Recherche →")
        : "<h2>Welche Spur stammt vom Erscheinungstag?</h2>" +
          opt("reconcile", 0, "Beide Stichworte auf Lottes Karton.") +
          opt("reconcile", 1, "Die gedruckte Spalte mit der Autorenzeile.") +
          '<p id="reconcile-hint" class="hint" role="status"></p>'),
    "Wiedervorlage  /  1923 und 1933",
  );
}
const ends = {
  lokal: [
    [
      "Das Heft auf dem Küchentisch",
      "Lotte legt ihr Nähzeug beiseite. Jede Woche bringt dir jemand eine Seite, die zu einer eurer vier Ausgaben gehört. Ihr schreibt hinten auf, wer sich erinnert und wann. Mutter bringt das erste Blatt. An der alten Falte ist die Druckerschwärze längst abgerieben.",
    ],
    [
      "Der letzte Weg zum Kiosk",
      "Du gibst jeder Person ihre eigenen Notizen zurück. Paul erhält die Verkaufsliste, Lotte den Umschlag mit dem Faden. Einige Blätter kommen nie wieder zusammen. Als du Mutter deinen Schlüssel zeigst, legt sie die Ausgabe vom Wahltag auf einen freien Stuhl. Dort setzt du dich hin.",
    ],
  ],
  verlag: [
    [
      "Vier Nummern im Kontobuch",
      "Mit Emil ziehst du im Kontobuch einen Strich unter die letzte Auflage. Hinter den Rechnungen bindet ihr vier Ausgaben ein. Wenn Mutter später nach der ersten fragt, weißt du, auf welcher Seite du öffnen musst. Von den Menschen, die dir etwas nur im Vertrauen sagten, steht dort keine Anschrift.",
    ],
    [
      "Pauls Schlüssel",
      "Paul löst die unverkauften Bündel auf. Das Geld aus der Kasse geht an die Menschen, die bis zum Schluss gesetzt und ausgetragen haben. Der Rest reicht für den Rückstand beim Papierhändler nicht. Der Schlüssel zum Laden liegt nun bei dir. Mutter bekommt ihr Exemplar, bevor die Tür zum letzten Mal ins Schloss fällt.",
    ],
  ],
};
function endingChoice() {
  const labels =
    route() === "lokal"
      ? [
          "Mit Lotte die Erinnerungen sammeln",
          "Die Notizen persönlich zurückbringen",
        ]
      : [
          "Mit Emil die Blätter einbinden",
          "Mit Paul die letzte Kasse abrechnen",
        ];
  return scene(
    "Wem gehört, was bleibt?",
    para(
      "Mutter legt die aufbewahrte Nummer von 1919 neben die heutige. Zwischen den Seiten ist Druckfarbe auf ihre Hand abgegangen. »Was machst du morgen mit den anderen?«",
    ),
    labels.map((x, i) => opt("ending", i, x)).join(""),
    "Berlin  /  März 1933",
  );
}
function ending() {
  const [title, copy] = ends[route()][s.end];
  const finalPage = s.editions[3];
  const signature = finalPage.signed
    ? "Lotte fährt mit dem Daumennagel über deinen gedruckten Namen. »Wenn später jemand fragt, wer das geschrieben hat, kann ich es zeigen.« Sie faltet die Seite so, dass die Zeile innen liegt."
    : "Unter der Überschrift steht »Die Redaktion«. Emil nimmt dir den Bleistift aus der Hand, als du hinten etwas ergänzen willst. »Das waren wir zusammen.« Mutter nickt und lässt das Blatt, wie es ist.";
  return scene(
    title,
    para(copy) +
      para(signature) +
      '<aside class="letter">' +
      para(s.editions[3].bond) +
      para(s.editions[3].consequence) +
      "</aside>" +
      para(
        "Am 30. Januar hatte Reichspräsident Hindenburg Hitler zum Reichskanzler ernannt. Die Verfolgung der Opposition, die Grundrechtssuspendierung vom 28. Februar und das Ermächtigungsgesetz vom März zerstörten die parlamentarische Demokratie. Das fiktive Viertelblatt stellt sein Erscheinen ein.",
      ),
    btn("archive", "Deine vier Ausgaben lesen →") +
      btn("restart", "Neu spielen", "quiet"),
    "Persönlicher Epilog  /  " + routeNames[route()],
  );
}
const pages = {
  cover,
  name: namePage,
  opening,
  research,
  findings,
  desk,
  layout,
  proof,
  printed,
  mystery,
  route: chooseRoute,
  compare,
  endingchoice: endingChoice,
  ending,
};
function render(focus = true) {
  main.dataset.stage = s.stage;
  const mast =
    s.stage === "cover"
      ? ""
      : folio(
          "Das Viertelblatt  /  " + (s.route ? routeNames[s.route] : "Berlin"),
          issue().date,
        );
  main.innerHTML =
    mast +
    pages[s.stage]() +
    (!savedLocally
      ? '<p role="status">Dieser Browser kann deinen Spielstand nur bis zum Schließen der Seite halten.</p>'
      : "");
  document.querySelector("#archive-count").textContent =
    "(" + s.editions.length + ")";
  document.title =
    s.stage === "cover"
      ? "Zwischen den Zeiten"
      : main.querySelector("h1").textContent + " · Zwischen den Zeiten";
  if (focus) {
    main.querySelector("h1").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}
function go(stage) {
  s.stage = stage;
  save();
  render();
}
function updateAt(selector) {
  save();
  render(false);
  main.querySelector(selector)?.focus({ preventScroll: true });
}
function dialog(title, html) {
  document.querySelector("#panel-title").textContent = title;
  document.querySelector("#panel-body").innerHTML = html;
  panel.scrollTop = 0;
  if (!panel.open) panel.showModal();
}
function archive(i) {
  archiveIndex = i;
  const p = s.editions[i],
    total = s.editions.length;
  dialog(
    "Dein Ausgabenarchiv",
    p
      ? '<nav class="dialog-nav" aria-label="Ausgaben durchblättern">' +
          btn("prev-page", "← Zurück", "quiet", i === 0 ? "disabled" : "") +
          '<span aria-live="polite">Ausgabe ' +
          (i + 1) +
          " von " +
          total +
          "</span>" +
          btn(
            "next-page",
            "Weiter →",
            "quiet",
            i === total - 1 ? "disabled" : "",
          ) +
          "</nav>" +
          front(p) +
          "<details><summary>Redaktionszettel und Fundstelle</summary>" +
          para(p.method) +
          para(p.consequence) +
          ref(issues[p.year].sources.find((x) => x.id === p.source)) +
          "</details>"
      : para(
          "Hier liegt jede Ausgabe, sobald du sie gedruckt hast. Der erste Redaktionsschluss ist am 19. Januar 1919.",
        ),
  );
}
function sources() {
  const rows = issues
    .map(
      (d) =>
        "<section><h3>" +
        esc(d.date) +
        '</h3><ul class="source-list">' +
        d.sources
          .map((src) => "<li>" + ref(src) + para(src.note) + "</li>")
          .join("") +
        "</ul></section>",
    )
    .join("");
  let legacy = "";
  try {
    if (localStorage.getItem("pytales:Zwischen den Zeiten"))
      legacy =
        '<p><a href="fruehere-fassung/">Deinen früheren Spielstand öffnen</a></p>';
  } catch {}
  dialog(
    "Quellen und Spielwelt",
    para(
      "Das Viertelblatt, seine Ausgaben, Ladenpreise und die Menschen im Viertel sind erfunden. Die eigens generierten Illustrationen zeigen Spielszenen. Die Quellen am Zeitungstisch belegen die historischen Vorgänge. Die Spieltexte geben ihre Inhalte in eigenen Worten wieder.",
    ) +
      rows +
      legacy,
  );
}
document.addEventListener("submit", (e) => {
  if (e.target.id !== "names") return;
  e.preventDefault();
  s.name = e.target.elements.name.value.trim() || "Frieda";
  go("opening");
});
document.addEventListener("click", (event) => {
  const b = event.target.closest("button[data-action]");
  if (!b || b.disabled) return;
  const a = b.dataset.action,
    i = Number(b.dataset.index);
  if (a === "begin") return;
  switch (a) {
    case "sources":
      sources();
      break;
    case "archive":
      archive(Math.max(0, s.editions.length - 1));
      break;
    case "clipping":
      archive(1);
      break;
    case "prev-page":
    case "next-page": {
      archive(archiveIndex + (a === "next-page" ? 1 : -1));
      const next =
        panel.querySelector('[data-action="' + a + '"]:enabled') ||
        panel.querySelector(".dialog-nav button:enabled");
      next?.focus();
      break;
    }
    case "close":
      panel.close();
      break;
    case "start":
      go("name");
      break;
    case "research":
      go("research");
      break;
    case "method":
      s.draft.method = i;
      go("findings");
      break;
    case "desk":
      go("desk");
      break;
    case "press-answer":
      if (b.dataset.answer === "correct") {
        s.draft.pressChecked = true;
        save();
        render(false);
        const result = document.querySelector("#press-result");
        result.tabIndex = -1;
        result.focus();
      } else {
        document.querySelector("#press-hint").textContent =
          "Lies noch einmal, wo der Bericht erschienen ist und wessen Aussage er wiedergibt.";
      }
      break;
    case "answer":
      if (b.dataset.answer === "wrong") {
        document.querySelector("#hint-" + i).textContent =
          "Schau noch einmal auf Herkunft und Datum des Belegs. Welche Aussage trägt diese Quelle?";
      } else {
        s.draft.checked[i] = true;
        save();
        render(false);
        const status = document.querySelector(
          "#card-" + i + ' [role="status"]',
        );
        status.tabIndex = -1;
        status.focus();
      }
      break;
    case "layout":
      if (s.draft.checked.every(Boolean)) go("layout");
      break;
    case "lead":
    case "format":
    case "byline":
      if (a === "byline") s.draft.signed = Boolean(i);
      else s.draft[a] = i;
      updateAt('[data-action="' + a + '"][data-index="' + i + '"]');
      break;
    case "proof":
      go("proof");
      break;
    case "print":
      if (s.stage === "proof" && s.editions.length === s.year) {
        s.editions.push(snapshot());
        go("printed");
      }
      break;
    case "next":
      if (s.year === 0) go("mystery");
      else if (s.year === 3) go("endingchoice");
      else {
        s.year++;
        s.draft = newDraft();
        go("opening");
      }
      break;
    case "clue":
      if (!s.clues.includes(i)) s.clues.push(i);
      updateAt('[data-action="clue"][data-index="' + i + '"]');
      break;
    case "deduce":
      if (i === 1) {
        s.solved = true;
        go("mystery");
      } else
        document.querySelector("#deduction").textContent =
          "Die Zeile war schon gesetzt, als du den Aufmacher abgegeben hast. Wer kam danach zu Emil?";
      break;
    case "route":
      if (s.stage === "mystery") go("route");
      else {
        s.route = i === 0 ? "lokal" : "verlag";
        s.year = 1;
        s.draft = newDraft();
        go("opening");
      }
      break;
    case "compare":
      go("compare");
      break;
    case "reconcile":
      if (i === 1) {
        s.compared = true;
        go("compare");
      } else
        document.querySelector("#reconcile-hint").textContent =
          "Der Bleistift läuft über die Kante des aufgenähten Ausschnitts. Wann hat Lotte den Karton beschriftet?";
      break;
    case "ending":
      s.end = i;
      go("ending");
      break;
    case "restart":
      dialog(
        "Eine neue Geschichte beginnen?",
        para(
          "Ein neuer Durchlauf ersetzt deine vier gespeicherten Ausgaben auf diesem Gerät.",
        ) +
          btn("reset", "Neuen Durchlauf beginnen") +
          btn("close", "Archiv behalten", "quiet"),
      );
      break;
    case "reset":
      panel.close();
      s = fresh();
      go("name");
      break;
  }
});
render(false);
