"""Settings dialog (gear in the header): theme, auto-advance delay, sound, read-aloud. Run dev/tests/stage.sh first."""
import subprocess, sys, time
from playwright.sync_api import sync_playwright
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8795", "-d", "/tmp/kfsite"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
B = "http://localhost:8795/kockafuzet"
fails = []
def check(c, m): print(("  ok   " if c else "  FAIL ") + m); (None if c else fails.append(m))
try:
  with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={"width": 390, "height": 844}, color_scheme="light"); pg = ctx.new_page()
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(B + "/matek/2/"); pg.wait_for_timeout(400)
    check(pg.locator("#settings-btn").count() == 1, "gear button in the header")
    pg.locator("#settings-btn").click(); pg.wait_for_timeout(150)
    check(pg.locator(".set-card[role=dialog]").count() == 1, "dialog opens")
    pg.screenshot(path="/tmp/kfshots/settings_light.png")
    # defaults
    pressed = pg.eval_on_selector_all(".set-opt[aria-pressed=true]", "e => e.map(x => x.textContent)")
    check(pressed == ["Mint a készülék", "3 mp", "Be", "Ki"], f"defaults: {pressed}")
    # dark theme
    pg.locator(".set-opt", has_text="Sötét").click()
    check(pg.evaluate("document.documentElement.getAttribute('data-theme')") == "dark" and pg.evaluate("localStorage.getItem('kf.theme')") == "dark", "dark theme applied and saved")
    pg.screenshot(path="/tmp/kfshots/settings_dark.png")
    # auto-advance 5 s, sound off
    pg.locator(".set-opt", has_text="5 mp").click()
    pg.locator(".set-row", has_text="Hangjelzés").locator(".set-opt", has_text="Ki").click()
    check(pg.evaluate("store.get('tt.autonext')") == 5, "auto-advance 5 s saved")
    check(pg.evaluate("muted") is True, "sound off applies immediately (app variable)")
    # Escape closes, focus back on gear
    pg.keyboard.press("Escape"); pg.wait_for_timeout(100)
    check(pg.locator(".set-ov").count() == 0, "Escape closes the dialog")
    check(pg.evaluate("document.activeElement && document.activeElement.id") == "settings-btn", "focus returns to the gear")
    # backdrop click closes
    pg.locator("#settings-btn").click(); pg.wait_for_timeout(100)
    pg.mouse.click(5, 5); pg.wait_for_timeout(100)
    check(pg.locator(".set-ov").count() == 0, "tapping outside closes")
    # countdown uses the setting, same after a wrong answer
    pg.locator("button.tile").first.click(); pg.wait_for_timeout(250)
    # answer wrongly (twice if the question allows a second try) through the app's submit()
    ANSWER = """(right) => { const q = S.q; let r;
      if (q.options) r = right ? q.answer : q.options.find(o => o.value !== q.answer).value;
      else r = right ? q.answer : '__x__';
      submit(r); }"""
    has_send = pg.evaluate("typeof submit === 'function'")
    if has_send:
      pg.evaluate(ANSWER, False); pg.wait_for_timeout(50)
      if pg.evaluate("!document.querySelector('.next')"): pg.evaluate(ANSWER, False)
      pg.wait_for_timeout(100)
      t = pg.locator(".next").inner_text()
      check("(5)" in t, f"wrong answer waits the chosen 5 s: {t!r}")
    else:
      print("  (skipped countdown check: no S.send)")
    # settings persist on another page, incl. pages without the app
    pg.goto(B + "/adatvedelem/"); pg.wait_for_timeout(300)
    check(pg.evaluate("document.documentElement.getAttribute('data-theme')") == "dark", "theme kept on the privacy page")
    pg.locator("#settings-btn").click(); pg.wait_for_timeout(100)
    check(pg.locator(".set-card").count() == 1, "dialog works on a page without the app")
    pg.locator(".set-opt", has_text="Mint a készülék").click()
    check(pg.evaluate("localStorage.getItem('kf.theme')") is None and pg.evaluate("document.documentElement.getAttribute('data-theme')") is None, "'like the device' clears the choice")
    pg.locator(".set-foot .btn").click()
    # home page link
    pg.goto(B + "/"); pg.wait_for_timeout(300)
    pg.locator(".prefs .linkbtn", has_text="Beállítások").click(); pg.wait_for_timeout(100)
    check(pg.locator(".set-card").count() == 1, "home page link opens the dialog")
    check(not errs, f"page errors: {errs or 'none'}")
    b.close()
finally: srv.terminate()
print("FAILED:", len(fails), fails)
