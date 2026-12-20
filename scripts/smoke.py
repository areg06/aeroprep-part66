"""Optional browser tests. Run in a Python environment with Playwright and Chromium."""
import os
from pathlib import Path
from subprocess import Popen, PIPE
from tempfile import TemporaryDirectory

from playwright.sync_api import sync_playwright, expect


def check_site(browser, origin):
    errors = []
    page = browser.new_page()
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.on("response", lambda res: errors.append(res.url) if res.status >= 400 else None)
    page.set_default_timeout(8000)
    page.goto(origin, wait_until="networkidle")
    page.wait_for_function("navigator.serviceWorker.getRegistration().then(r=>r?.active?.state==='activated')")

    def click(selector):
        page.locator(selector).first.click()

    def visit(route, selector):
        page.goto(f"{origin}/#{route}", wait_until="commit")
        page.wait_for_selector(selector)

    # Keep browser regression tests independent of third-party video services.
    page.route("https://i.ytimg.com/**", lambda r: r.abort())
    page.route("https://www.youtube-nocookie.com/**", lambda r: r.fulfill(
        content_type="text/html", body="<title>Offline test player</title>"))

    # A guest can register without losing their work.
    click(".bookmark")
    click(".account-trigger")
    click("[data-community=register]")
    page.fill("[name=username]", "SmokeTest")
    page.fill("[name=password]", "local-browser-test-only")
    page.check("[name=copy]")
    click(".comm-form .primary")
    expect(page.locator("#profile-label")).to_have_text("SmokeTest")
    expect(page.locator(".bookmark.saved")).to_have_count(1)
    click('nav [href="#videos"]')
    page.wait_for_selector(".video-feature")
    assert page.evaluate("""() => {
      const ids = [...document.querySelectorAll('[data-video]')].map(b => b.dataset.video);
      return ids.length === videosFor(0).length && ids.length === new Set(ids).size;
    }""")
    page.fill("#video-query", "Animagraffs")
    expect(page.locator(".video-card")).to_have_count(2)
    page.fill("#video-query", "")
    click(".feature-copy .video-toggle")
    click('[href="#videos/0/saved"]')
    expect(page.locator(".video-card")).to_have_count(1)
    click(".video-card a")
    click('[data-seek="124"]')
    assert "start=124" in page.locator("#video-player iframe").get_attribute("src")
    assert "&t=124s" in page.locator("#video-external").get_attribute("href")
    expect(page.locator("#video-external")).to_contain_text("2:04")
    click('[data-video-toggle="watchedVideos"]')
    assert "start=124" in page.locator("#video-player iframe").get_attribute("src")
    click("#video-restart button")
    assert "start=0" in page.locator("#video-player iframe").get_attribute("src")
    assert "&t=" not in page.locator("#video-external").get_attribute("href")
    page.wait_for_function("!localStorage.getItem(storageKey+'.pending')")
    page.reload(wait_until="networkidle")
    expect(page.locator('[data-video-toggle="watchedVideos"]')).to_have_attribute("aria-pressed", "true")
    visit("bookmarks", '[href="#videos/15/L24Wf0VlTE0"]')
    visit("videos/0/watched", ".video-card")
    expect(page.locator(".video-card")).to_have_count(1)
    page.select_option("#video-module", "3")
    expect(page.locator(".video-library .empty")).to_be_visible()
    click('.video-filter a[href="#videos/3"]')
    expect(page.locator(".video-card")).to_have_count(3)
    visit("dashboard", ".sky")
    click(".sky .primary")
    page.select_option("#setup-module", "3")
    click(".topic-picker summary")
    click('[value="3.9"][name=topic]')
    click("[data-act=start]")
    click(".answer")
    click("[data-act=check]")
    click("[data-act=flag]")
    click("[data-action=save]")
    page.wait_for_function("!localStorage.getItem(storageKey+'.pending')")
    page.reload(wait_until="networkidle")
    expect(page.locator(".answer").first).to_be_disabled()
    click("[data-act=finish]")
    click("[data-act=submit]")
    expect(page.locator(".review-item")).to_have_count(10)
    click("[data-community=discuss]")
    page.fill("[name=title]", "What does capacitance measure?")
    page.fill("[name=body]", "Can someone give a worked example?")
    click("[data-community-form=ask] .primary")
    page.fill("[data-community-form=reply] textarea", "One microfarad stores one microcoulomb at one volt.")
    click("[data-community-form=reply] .primary")
    expect(page.locator(".comm-replies article")).to_have_count(1)
    visit("rankings", "[data-community=visibility]")
    click("[data-community=visibility]")
    expect(page.locator(".comm-you")).to_contain_text("SmokeTest")

    visit("study/3", "[data-slide=start]")
    click("[data-slide=start]")
    click("[data-slide=next]")
    expect(page.locator(".slide-copy small")).to_contain_text("2 of")
    click("[data-act=close]")
    visit("cards/3", "[data-action=deck]")
    click("[data-action=deck]")
    click("[data-action=flip]")
    click("[data-action=known]")
    expect(page.locator(".deck-wrap")).to_contain_text("Card 2")
    visit("essay", "[data-essay=start]")
    click("[data-essay=start]")
    page.fill("#essay-response", "Confirm work completed and the remaining steps.")
    click("[data-essay=submit]")
    click(".essay-check input")
    expect(page.locator("#essay-key-count")).to_contain_text("1 of")
    visit("log", "[data-action=log-entry]")
    click("[data-action=log-entry]")
    page.fill("[name=type]", "A320")
    page.fill("[name=task]", "Inspection study")
    click("#entry-form button")
    with page.expect_download() as download:
        click("[data-action=export-log]")
    assert "Inspection study" in download.value.path().read_text()
    for route, size in [("uk", 10), ("fleet/787", 3)]:
        visit(route, "form.type-quiz")
        page.wait_for_url(f"{origin}/#{route}")
        expect(page.locator(".type-quiz fieldset")).to_have_count(size)
        for field in page.locator(".type-quiz fieldset").all():
            field.locator('[value="1"]').check()
        click(".type-quiz button")
        expect(page.locator(".type-quiz [role=status]")).to_contain_text(f"{size} / {size}")
    visit("dashboard", ".licence")
    click(".licence")
    click('[data-track="B2L"]')
    expect(page.locator(".licence")).to_contain_text("B2L")
    visit("examfull/13", "#setup-rating")
    for index, number in enumerate([32, 24, 20, 28, 20, 52]):
        page.select_option("#setup-rating", str(index))
        expect(page.locator("#setup-count")).to_have_value(str(number))
        expect(page.locator("[data-act=start]")).to_be_enabled()
    click("[data-act=start]")
    page.wait_for_selector("#clock")
    click(".answer")
    page.evaluate("state.session.deadline=Date.now()-1; tick()")
    expect(page.locator(".review-item")).to_have_count(52)
    click(".account-trigger")
    click("[data-community=logout]")
    expect(page.locator("#profile-label")).to_have_text("Student")
    visit("dashboard", ".sky")
    expect(page.locator(".licence")).to_contain_text("B1.1")
    page.set_viewport_size({"width": 375, "height": 812})
    click("button.menu")
    click('nav [href="#exam"]')
    page.wait_for_selector("#setup-module")
    assert page.evaluate("document.body.scrollWidth<=innerWidth")
    page.context.set_offline(True)
    page.reload(wait_until="networkidle")
    visit("videos/15/L24Wf0VlTE0", ".video-focus")
    expect(page.locator("#video-player")).to_contain_text("offline")
    assert page.evaluate("document.body.scrollWidth<=innerWidth")
    click('.video-focus [data-action=topic]')
    page.wait_for_selector(".answer")
    assert page.evaluate("state.session.items.every(id=>topicOf(allItems.get(id))==='15.1')")
    visit("module/1", ".lesson-prose")
    assert not errors, errors
    print("Browser checks passed.")


if __name__ == "__main__":
    with TemporaryDirectory() as tmp, sync_playwright() as pw:
        env = dict(os.environ, PORT="0", HOST="127.0.0.1", AEROPREP_ORIGIN="",
                   AEROPREP_DB=str(Path(tmp, "test.sqlite")))
        process = Popen(["node", "server.mjs"], cwd=Path(__file__).resolve().parents[1],
                        env=env, stdout=PIPE, text=True)
        try:
            address = process.stdout.readline().strip().split()[-1]
            chromium = pw.chromium.launch(headless=True, channel=os.getenv("CHROME_CHANNEL"))
            try:
                check_site(chromium, address)
            finally:
                chromium.close()
        finally:
            process.terminate()
            process.wait()
