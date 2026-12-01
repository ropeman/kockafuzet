"""Questions from recent rounds are avoided: play the same topic several times and check the overlap. Run dev/tests/stage.sh first."""
import subprocess, sys, time
from playwright.sync_api import sync_playwright
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8797", "-d", "/tmp/kfsite"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
fails = []
def check(c, m): print(("  ok   " if c else "  FAIL ") + m); (None if c else fails.append(m))
PLAY = """([pid, tid, level]) => { const P = PAGES[pid], t = P.topics.find(x => x.id === tid); store.set(pk(pid, tid, 'lvl'), level);
  const keys = []; startTopic(P, t); for (let i = 0; i < S.total; i++) { keys.push(qKey(S.q)); if (i < S.total - 1) nextQ(); } return keys; }"""
try:
  with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); pg.add_init_script("localStorage.setItem('tt.autonext','0')")
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto("http://localhost:8797/kockafuzet/kornyezet/4/"); pg.wait_for_timeout(500)
    # a topic whose pool is just over one round: round 2 must start with the questions round 1 did not show
    pool = pg.evaluate("(() => { const t = PAGES['kornyezet-4'].topics.find(x => x.id === 'vaklatnivalo'); const s = new Set(); for (let i = 0; i < 3000; i++) s.add(qKey(t.gen(1))); return s.size; })()")
    r1 = pg.evaluate(PLAY, ["kornyezet-4", "vaklatnivalo", 1]); r2 = pg.evaluate(PLAY, ["kornyezet-4", "vaklatnivalo", 1])
    check(len(set(r1)) == len(r1) and len(set(r2)) == len(r2), "no repeats inside a round")
    unseen = pool - len(set(r1))
    check(set(r2[:unseen]).isdisjoint(r1), f"round 2 first shows the {unseen} questions round 1 did not (pool {pool})")
    # a big topic: three rounds in a row share nothing
    rounds = [pg.evaluate(PLAY, ["kornyezet-4", "megyek", 2]) for _ in range(3)]
    allk = [k for r in rounds for k in r]
    check(len(set(allk)) == len(allk), f"Megyék, 3 rounds: {len(set(allk))} different out of {len(allk)}")
    # it is per child
    pg.evaluate("(() => { profiles.push({name: 'Teszt'}); active = profiles.length - 1; })()")
    fresh = pg.evaluate("store.get(pk('kornyezet-4', 'vaklatnivalo', 'recent'), []).length")
    check(fresh == 0, "another child starts with an empty memory")
    check(not errs, f"page errors: {errs or 'none'}")
    b.close()
finally: srv.terminate()
print("FAILED:", len(fails), fails)
