"""Full browser journeys. Run from the checkout with python tests/test_spiel.py.

Requires Playwright for Python and Chromium (system binary or Playwright install).
Pass --base-url to exercise a running site, including a GitHub Pages project URL.
"""

import argparse
from contextlib import contextmanager, nullcontext
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
import re
from pathlib import Path
import shutil
from threading import Thread

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
YEARS = ("1919", "1923", "1927", "1933")
LOTTE = "In der Kabine gehört die Minute mir."


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


@contextmanager
def serve():
    # A project path catches accidental site-root asset links.
    handler = partial(QuietHandler, directory=ROOT.parent)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}/{ROOT.name}/"
        finally:
            server.shutdown()
            thread.join()


class Journey:
    def __init__(self, page, keyboard, touch):
        self.page = page
        self.keyboard = keyboard
        self.touch = touch
        self.printed = []
        self.leads = []
        self.bonds = []
        self.years = []

    def stage(self):
        return self.page.locator("main[data-stage]").get_attribute("data-stage")

    def fit(self):
        sizes = self.page.evaluate("""() => ({
            viewport: document.documentElement.clientWidth,
            content: document.documentElement.scrollWidth
        })""")
        assert sizes["content"] <= sizes["viewport"] + 1, (self.stage(), sizes)
        panel = self.page.locator("dialog[open]")
        if panel.count():
            assert panel.evaluate("(d) => d.scrollWidth <= d.clientWidth + 1"), self.stage()

    def locate(self, action, attrs=""):
        return self.page.locator(f'[data-action="{action}"]{attrs}:visible')

    def activate(self, locator):
        expect(locator).to_be_visible()
        expect(locator).to_be_enabled()
        if self.keyboard:
            # Traverse actual tab order, including dialogs. Never click or focus().
            for _ in range(120):
                if locator.evaluate("(el) => el === document.activeElement"):
                    assert locator.evaluate("(el) => getComputedStyle(el).outlineStyle !== 'none'"), locator
                    is_checkbox = locator.evaluate("el => el.matches('input[type=checkbox]')")
                    self.page.keyboard.press("Space" if is_checkbox else "Enter")
                    return
                self.page.keyboard.press("Tab")
            raise AssertionError(f"Unreachable by Tab at {self.stage()}: {locator}")
        if self.touch:
            bounds = locator.bounding_box()
            assert bounds["width"] >= 24 and bounds["height"] >= 24, (locator, bounds)
            locator.tap()
        else:
            locator.click()

    def action(self, name, number=0, attrs=""):
        self.activate(self.locate(name, attrs).nth(number))

    def toggle_note(self):
        field = self.page.locator("[data-line]")
        self.activate(self.page.locator("label.notebook") if self.touch else field)

    def enter_name(self, name):
        field = self.page.locator("main input:visible").first
        if self.keyboard:
            for _ in range(60):
                if field.evaluate("(el) => el === document.activeElement"):
                    break
                self.page.keyboard.press("Tab")
            else:
                raise AssertionError("Name field unreachable by Tab")
            self.page.keyboard.press("ControlOrMeta+a")
            self.page.keyboard.type(name)
        else:
            field.fill(name)
        self.action("begin")

    def verify_reload(self):
        old = self.stage()
        self.page.reload(wait_until="networkidle")
        assert self.stage() == old, (old, self.stage())
        self.fit()

    def body(self):
        return self.page.locator("main").inner_text()


def run():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base-url", help="Existing running game URL")
    args = parser.parse_args()
    with (nullcontext(args.base_url) if args.base_url else serve()) as url:
        with sync_playwright() as playwright:
            executable = os.getenv("CHROMIUM_PATH") or shutil.which("chromium")
            browser = playwright.chromium.launch(executable_path=executable)
            try:
                exercise(browser, url)
            finally:
                browser.close()


def exercise(browser, url):
    journeys = [
        # Width, height, route, final decision, lead, keyboard, touch.
        (1200, 850, 0, 0, 0, True, False),
        (320, 680, 0, 1, 1, False, True),
        (390, 844, 1, 0, 1, False, True),
        (1366, 768, 1, 1, 0, False, False),
    ]
    ends = set()
    for number, (width, height, route, choice, lead, keyboard, touch) in enumerate(journeys):
        context = browser.new_context(viewport={"width": width, "height": height},
                                      is_mobile=touch, has_touch=touch,
                                      reduced_motion="reduce")
        page = context.new_page()
        page.set_default_timeout(5000)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda r: errors.append(f"{r.status} {r.url}")
                if r.url.startswith(url) and r.status >= 400 else None)
        try:
            page.goto(url, wait_until="networkidle")
            game = Journey(page, keyboard, touch)
            outcome = play(game, route, choice, lead, f"Leni{number}")
            if not keyboard and not touch:
                verify_older_save(game)
            assert not errors, errors
            ends.add(outcome)
            print(f"PASS {width}px · route {route + 1} · {len(game.printed)} issues · {outcome}",
                  flush=True)
        finally:
            context.close()
    assert len(ends) == 4, ends


def verify_older_save(game):
    # Simulate the published edition's last draft. Earlier printed copies
    # must stay as their readers saw them, without a newly invented notice.
    game.page.evaluate("""() => {
        const key = "pytales:viertelblatt:1";
        const saved = JSON.parse(localStorage.getItem(key));
        saved.stage = "layout";
        saved.end = null;
        const {method, checked, lead, format, signed, pressChecked} = saved.draft;
        saved.draft = {method, checked, lead, format, signed, pressChecked};
        saved.editions.pop();
        const fields = ["year","date","price","lead","format","signed","route",
            "title","deck","text","byline","methodIndex","method","bond","consequence","source"];
        saved.editions = saved.editions.map(p => Object.fromEntries(fields.map(k => [k, p[k]])));
        localStorage.setItem(key, JSON.stringify(saved));
    }""")
    game.page.reload()
    assert game.stage() == "layout"
    expect(game.page.locator("#archive-count")).to_have_text("(3)")
    game.action("archive")
    expect(game.page.locator("dialog .front .headline")).to_have_text(game.leads[2])
    expect(game.page.locator("dialog .front .dispatch")).to_have_count(0)
    game.action("close")
    game.action("margin", 1)
    game.action("proof")
    game.action("print")
    expect(game.page.locator("#archive-count")).to_have_text("(4)")


def play(game, route, choice, lead, name):
    verify_sources(game)
    methods = []
    visited = set()
    letters = []
    dispatch = None
    for _ in range(110):
        stage = game.stage()
        game.fit()
        visited.add(stage)
        if name in game.body():
            letters.append(stage)
        if stage == "cover":
            game.action("start")
        elif stage == "name":
            game.enter_name(name)
        elif stage == "opening":
            expect(game.page.locator("main .letter")).to_contain_text(name)
            if game.bonds:
                expect(game.page.locator("main .notice").first).to_contain_text(game.bonds[-1])
            if len(game.printed) >= 2:
                reply = game.page.evaluate(
                    "() => JSON.parse(localStorage.getItem('pytales:viertelblatt:1')).editions.at(-1).dispatch.reply"
                )
                assert reply
                expect(game.page.locator("main .afterprint")).to_contain_text(reply)
            if len(game.printed) == 3:
                game.action("compare")
            else:
                game.action("research")
        elif stage == "research":
            if len(game.printed):
                assert ("Lokalreportage" if route == 0 else "Verlag und Redaktion") in game.body()
            if len(game.printed) >= 2:
                author = (("Marta", "Paul"), ("Paul", "Emil"))[route][lead]
                contact = game.page.locator("main details.notice")
                expect(contact.locator("summary")).to_contain_text(author)
                game.activate(contact.locator("summary"))
                expect(contact.locator("p")).to_be_visible()
            method = lead
            methods.append(game.locate("method").nth(method).inner_text())
            game.action("method", method)
        elif stage == "findings":
            game.bonds.append(game.page.locator("main .notice p").inner_text())
            note = game.page.locator(".notebook span span").inner_text()
            game.toggle_note()
            expect(game.page.locator("[data-line]")).to_be_checked()
            game.action("desk")
        elif stage == "desk":
            expect(game.locate("layout")).to_be_disabled()
            for card in range(2):
                block = game.page.locator(f"#card-{card}")
                source = block.locator("details").first
                game.activate(source.locator("summary"))
                expect(source.locator("a")).to_be_visible()
                assert source.locator("a").get_attribute("href").startswith("https://")
                if not card and len(game.printed) in (0, 3):
                    cutting = block.locator(".press-cutting")
                    game.activate(cutting.locator("summary"))
                    expect(cutting.locator("a")).to_be_visible()
                    game.action("press-answer", attrs='[data-answer="wrong"]')
                    expect(cutting.locator("#press-hint")).not_to_be_empty()
                    game.action("press-answer", attrs='[data-answer="correct"]')
                    expect(cutting.locator("#press-result")).not_to_be_empty()
                wrong = f'[data-index="{card}"][data-answer="wrong"]'
                right = f'[data-index="{card}"][data-answer="correct"]'
                if card == 0:
                    before = game.body()
                    game.action("answer", attrs=wrong)
                    assert game.stage() == "desk" and game.body() != before
                game.action("answer", attrs=right)
            game.action("layout")
        elif stage == "layout":
            expect(game.page.locator("main .front .columns")).to_contain_text(note)
            if choice:
                game.toggle_note()
                expect(game.page.locator("main .front .columns")).not_to_contain_text(note)
            dispatch = compose_front(game, lead, choice, route)
        elif stage == "proof":
            byline = "Von " + name if route == 0 else "Die Redaktion"
            expect(game.page.locator("main .front .byline")).to_have_text(byline)
            expect(game.page.locator("main .front")).to_have_class(re.compile("spalten" if not lead else "breit"))
            if game.printed:
                expect(game.page.locator("main .front .dispatch")).to_have_text(dispatch)
            else:
                expect(game.page.locator("main .withdrawn")).to_contain_text(LOTTE)
            game.action("print")
        elif stage == "printed":
            story = game.body()
            front = game.page.locator("main .front")
            assert (note in front.inner_text()) == (not choice)
            expect(front).not_to_contain_text(LOTTE)
            expect(front.locator(".withdrawn")).to_have_count(0)
            if game.printed:
                expect(front.locator(".dispatch")).to_have_text(dispatch)
            year = YEARS[len(game.printed)]
            assert year in story, (year, story)
            selected = game.page.evaluate("([i,j]) => window.ausgaben[i].stories[j].title",
                                          [len(game.printed), lead])
            assert selected in story, (selected, story)
            game.leads.append(selected)
            game.printed.append(front.inner_text())
            game.years.append(year)
            expect(game.page.locator("#archive-count")).to_have_text(f"({len(game.years)})")
            if len(game.printed) == 1:
                verify_archive(game)
                game.verify_reload()
                assert game.page.locator("main .front").inner_text() == game.printed[0]
            game.action("next")
        elif stage == "mystery":
            game.activate(game.page.locator(".proof-compare > summary"))
            comparison = game.page.locator(".proof-compare .front")
            expect(comparison.first).to_contain_text(LOTTE)
            expect(comparison.last).not_to_contain_text(LOTTE)
            game.activate(game.page.locator(".proof-compare > summary"))
            for clue in range(3):
                game.action("clue", clue)
            game.action("deduce", 0)
            expect(game.page.locator("#deduction")).not_to_be_empty()
            game.action("deduce", 1)
            game.action("route")
        elif stage == "route":
            game.action("route", route)
        elif stage == "compare":
            assert "1923" in game.body() and game.leads[1] in game.body()
            assert methods[1] in game.body()
            other_lead = game.page.evaluate("i => window.ausgaben[1].stories[1-i].title", lead)
            assert other_lead in game.body()
            game.action("clipping")
            assert game.page.locator("dialog .front").inner_text() == game.printed[1]
            game.action("jump-page", attrs='[data-index="0"]')
            assert game.page.locator("dialog .front").inner_text() == game.printed[0]
            game.action("jump-page", attrs='[data-index="1"]')
            assert game.page.locator("dialog .front").inner_text() == game.printed[1]
            game.action("close")
            game.action("reconcile", 1 - lead)
            expect(game.page.locator("#reconcile-hint")).not_to_be_empty()
            game.action("reconcile", lead)
            game.action("research")
        elif stage == "endingchoice":
            game.action("ending", choice)
        elif stage == "ending":
            title = game.page.locator("main h1").inner_text()
            game.verify_reload()
            assert title == game.page.locator("main h1").inner_text()
            assert len(game.printed) == len(YEARS)
            assert len(methods) == len(YEARS)
            assert "compare" in visited and "mystery" in visited
            assert {"opening", "layout"} <= set(letters)
            verify_archive(game)
            return title
        else:
            raise AssertionError(f"Unknown stage {stage}: {game.body()[:200]}")
    raise AssertionError(f"Journey did not end. Last stage: {game.stage()}")


def compose_front(game, lead, choice, route):
    preview = game.page.locator("main .front")
    settings = [("lead", lead), ("format", 1 - lead), ("byline", int(route == 0))]
    for action, index in settings:
        game.action(action, index)
    year = len(game.printed)
    selected = game.page.evaluate("([i,j]) => window.ausgaben[i].stories[j].title",
                                  [year, lead])
    expect(preview.locator(".headline")).to_have_text(selected)
    notice = None
    if year:
        expect(game.locate("proof")).to_be_disabled()
        margin = (choice + year) % 2
        previous = None
        if year == 1:
            # Revise a proof before publication. Only the final notice may survive.
            game.action("margin", 1 - margin)
            game.action("proof")
            previous = game.page.locator("main .front .dispatch").text_content()
            game.action("layout")
            assert game.stage() == "layout"
            expect(preview.locator(".dispatch")).to_have_text(previous)
        game.action("margin", margin)
        notice = preview.locator(".dispatch").text_content()
        assert notice and notice != previous
        settings.append(("margin", margin))
        if year == 2:
            game.action("desk")
            expect(game.locate("layout")).to_be_enabled()
            game.action("layout")
            expect(preview.locator(".dispatch")).to_have_text(notice)
    else:
        expect(game.locate("margin")).to_have_count(0)
        expect(preview.locator(".withdrawn")).to_contain_text(LOTTE)
    if year <= 1:
        game.verify_reload()
        for action, index in settings:
            expect(game.locate(action).nth(index)).to_have_attribute("aria-pressed", "true")
        if notice:
            expect(preview.locator(".dispatch")).to_have_text(notice)
    game.fit()
    game.action("proof")
    return notice


def verify_sources(game):
    issues = game.page.evaluate("() => window.ausgaben")
    assert tuple(issue["year"] for issue in issues) == YEARS
    urls = set()
    for issue in issues:
        sources = {source["id"]: source for source in issue["sources"]}
        for item in issue["cards"] + issue["stories"]:
            assert item["source"] in sources, (issue["year"], item)
            if "press" in item:
                assert item["press"]["source"] in sources
        for source in sources.values():
            assert source["url"].startswith("https://")
            assert source["title"] and source["note"]
            if source["id"].startswith("daz"):
                assert re.search(r"13\. Oktober 1923", source["title"])
                assert re.search(r"Nr\. 476, S\. 1", source["title"])
            if source["id"] == "riga":
                assert "1. März 1933, Nr. 49, S. 1" in source["title"]
            if source["id"] == "nzz1918":
                assert "24.11.1918, S. 2" in source["title"]
            urls.add(source["url"])
    game.action("sources")
    panel = game.page.locator("dialog:visible")
    linked = set(panel.locator("a[href]").evaluate_all("(links) => links.map(a => a.href)"))
    assert urls <= linked, urls - linked
    game.fit()
    game.action("close")


def verify_archive(game):
    game.action("archive")
    game.fit()
    for _ in range(len(game.printed)):
        previous = game.locate("prev-page")
        if not previous.count() or not previous.is_enabled():
            break
        game.activate(previous)
    snapshots = []
    for i, year in enumerate(game.years):
        content = game.page.locator("dialog:visible").inner_text()
        assert year in content, (year, content)
        assert game.page.locator("dialog .front").inner_text() == game.printed[i]
        snapshots.append(content)
        if i < len(game.years) - 1:
            game.action("next-page")
    for previous in reversed(snapshots[:-1]):
        game.action("prev-page")
        assert previous == game.page.locator("dialog:visible").inner_text()
    if len(game.printed) == len(YEARS):
        # Inspect the exact collection sent to the browser's print dialog.
        game.page.evaluate("""() => {
            window.print = () => {
                window.printedHeadlines = Array.from(
                    document.querySelectorAll("#print-set .front .headline"),
                    node => node.textContent
                );
                window.dispatchEvent(new Event("afterprint"));
            };
        }""")
        game.action("print-all")
        game.page.wait_for_function("() => Array.isArray(window.printedHeadlines)")
        assert game.page.evaluate("window.printedHeadlines") == game.leads
        expect(game.page.locator("#print-set")).to_have_count(0)
    game.action("close")


if __name__ == "__main__":
    run()
