"""Play the built page in Chromium. Usage: python3 tests/play.py [shots folder] [flow|stories|edge]
The three parts are independent, so they can run side by side. With no part, everything runs.
Most checks swap the <audio> element for an instant fake (it records which clip was asked for and ends at once), so a
13-sentence story takes a second. The 'real audio' checks play the actual MP3s and the offline dist file."""
import sys, json, re
from pathlib import Path
from playwright.sync_api import sync_playwright

r = Path(__file__).resolve().parent.parent
shots = Path(sys.argv[1]) if len(sys.argv) > 1 else r / 'tests/shots'
shots.mkdir(parents=True, exist_ok=True)
PART = sys.argv[2] if len(sys.argv) > 2 else 'all'
assert PART in ('all', 'flow', 'stories', 'edge'), PART
group = 'flow'
U = 'http://localhost/'
SPY = "window.said=[];speechSynthesis.speak=u=>said.push(u.text);speechSynthesis.cancel=()=>{};"
FAST = """window.played=[];HTMLMediaElement.prototype.play=function(){played.push(this.src.split('/audio/')[1]);
  setTimeout(()=>this.dispatchEvent(new Event('ended')),15);return Promise.resolve()};HTMLMediaElement.prototype.pause=function(){};"""
results, errors = [], []


def check(name, fn):
    if PART not in ('all', group): return
    try:
        fn(); results.append(('PASS', name))
    except Exception as e:
        results.append(('FAIL', f'{name}: {type(e).__name__}: {e}'))


def serve(route):
    path = route.request.url[len(U):].split('?')[0]
    if path in ('', 'index.html'):
        return route.fulfill(path=r / 'index.html', content_type='text/html')
    f = r / path
    if path.startswith('audio/') and f.is_file():
        return route.fulfill(path=f, content_type='audio/mpeg')
    return route.fulfill(status=404, body='missing')


def ctx(b, fast=True, size=(375, 720), allow404=False, url=U, extra=''):
    c = b.new_context(viewport=dict(width=size[0], height=size[1]), permissions=['clipboard-read', 'clipboard-write'])
    c.add_init_script(SPY + (FAST if fast else '') + extra)
    c.route(U + '**', serve)
    g = c.new_page(); g.set_default_timeout(15000)
    g.on('pageerror', lambda e: errors.append(f'pageerror: {e}'))
    g.on('console', lambda m: errors.append(f'console: {m.text}') if m.type == 'error' and not (allow404 and '404' in m.text) else None)
    g.goto(url); return c, g


def fit(g, what):
    assert g.evaluate("document.documentElement.scrollWidth-innerWidth") <= 0, (what, 'page wider than screen')
    bad = g.evaluate("""[...document.querySelectorAll('button,a')].filter(b=>b.offsetParent).filter(b=>{const r=b.getBoundingClientRect();
      return r.height<43.5||r.left<-1||r.right>innerWidth+1||b.scrollWidth>b.clientWidth+1}).map(b=>b.textContent.trim().slice(0,30))""")
    assert not bad, (what, 'buttons too small or clipped', bad)


def data(g): return g.evaluate("STORIES.map(s=>({id:s.id,n:s.lines.length,ok:s.gist.map(q=>q.ok),words:s.words.map(w=>w.hz)}))")
def store(g, k): return json.loads(g.evaluate(f"localStorage.getItem('{k}')") or 'null')


def gist(g, s, right=True):
    g.click('#gist-start'); g.locator('#score, #check').first.wait_for()
    for qi, ok in enumerate(s['ok']):
        g.locator(f'.q[data-q="{qi}"] button[data-a="{ok if right else (ok + 1) % 3}"]').click()
    g.click('#check'); g.locator('#score').wait_for()


with sync_playwright() as p:
    b = p.chromium.launch(args=['--mute-audio', '--autoplay-policy=no-user-gesture-required'])

    c, g = ctx(b); D = data(g)
    def catalog():
        assert len(D) == 30 and g.locator('.story').count() == 30 and g.locator('[data-level]').count() == 5
        assert g.locator('.main').inner_text() == 'Start: 1. 你好，小美'
        for lv in range(1, 6): assert g.locator(f'[data-level="{lv}"] .story').count() == 6
        fit(g, 'home'); g.screenshot(path=shots / 'home.png', full_page=True)
    check('story catalog: 30 stories in 5 levels of 6', catalog)

    s1 = D[0]
    def gist_mode():
        g.click('.main'); g.locator('#gist-start').wait_for(); fit(g, 'intro')
        g.click('#gist-start'); g.locator('#clock').wait_for()
        assert g.locator('.en').count() == 0 and g.locator('.entap').count() == 0, 'English visible during the pass'
        g.screenshot(path=shots / 'gist-pass.png')
        g.locator('#check').wait_for()
        played = g.evaluate('played')
        assert played == [f"{s1['id']}/{i + 1:02d}-n.mp3" for i in range(s1['n'])], played
        assert g.locator('#check').is_disabled()
        for qi, ok in enumerate(s1['ok']): g.locator(f'.q[data-q="{qi}"] button[data-a="{ok}"]').click()
        g.click('#check'); g.locator('#score').wait_for()
        assert g.locator('#score').inner_text().startswith(f"{len(s1['ok'])} of {len(s1['ok'])} right")
        g.screenshot(path=shots / 'gist-quiz.png', full_page=True)
        g.locator(f'[data-word="{s1["words"][2]}"]').click(); g.click('#save-word'); g.locator('#word-saved').wait_for()
        sh = store(g, 'mandarin-shared.v1'); w = sh['words'][s1['words'][2]]
        assert w['from'] == 'mandarin-stories' and w['n'] == 2 and w['py'] and w['en'], w
        assert 'mandarin-stories' in sh['days'][str(g.evaluate('Shared.day()'))]
        mine = store(g, 'mandarin-stories.v1')['stories'][s1['id']]
        assert mine['gist'] == [3, 3] and mine['word'] == s1['words'][2], mine
        g.click('#study'); g.locator('#looper').wait_for()
    check('timed 1-pass gist: plays every sentence once, no English, quiz, backfill to Shared', gist_mode)

    def ladder():
        n = s1['n']
        assert g.locator('.line .py').count() == n and g.locator('.line .hz').count() == n
        g.click('[data-ladder="1"]'); assert g.locator('.line .py').count() == 0 and g.locator('.line .hz').count() == n
        g.click('[data-ladder="2"]'); assert g.locator('.line .hz').count() == 0 and g.locator('.line .blind').count() == n
        g.screenshot(path=shots / 'blind.png')
        g.reload(); g.locator('#looper').wait_for(); assert g.locator('.line .blind').count() == n, 'ladder not saved'
        g.click('[data-ladder="0"]'); assert g.locator('.line .py').count() == n
        assert g.locator('.line .en').count() == 0
        g.click('#en-all'); assert g.locator('.line .en').count() == n; g.click('#en-all')
        fit(g, 'study')
    check('assist ladder: Pinyin+Hanzi -> Hanzi only -> Ears only, saved', ladder)

    def ab_loop():
        g.evaluate('played.length=0')
        for _ in range(5): g.click('#tminus')
        assert g.locator('#target').inner_text() == '3'
        g.locator('.line[data-i="1"]').click()  # tap = loop sentence 2 straight away
        g.click('#setb'); assert g.locator('#setb').inner_text() == 'Tap sentence B'
        g.locator('.line[data-i="3"]').click()  # now loop 2..4
        assert g.locator('.line.in').count() == 3
        g.locator('#count.hit').wait_for()
        assert g.locator('#count').inner_text() == '3 / 3' and g.locator('#range').inner_text() == 'Sentences 2–4'
        tail = g.evaluate('played')[-9:]
        assert tail == [f"{s1['id']}/{i:02d}-{s1_speed}.mp3" for _ in range(3) for i in (2, 3, 4)], tail
        g.screenshot(path=shots / 'ab-loop.png')
        reps = store(g, 'mandarin-stories.v1')['stories'][s1['id']]['reps']; assert reps >= 3, reps
    s1_speed = 'n'
    check('A-B shadowing loop: sentences 2-4 x3 with live counter', ab_loop)

    def ramp():
        g.click('#ramp'); g.evaluate('played.length=0'); g.click('#tplus')  # target 4: two slow reps, then two normal
        g.locator('.line[data-i="0"]').click(); g.locator('#count.hit').wait_for()
        assert g.evaluate('played') == [f"{s1['id']}/01-{x}.mp3" for x in 'ssnn'], g.evaluate('played')
        assert g.locator('#count').inner_text() == '4 / 4'
        g.click('#ramp'); g.click('[data-speed="s"]'); g.evaluate('played.length=0'); g.click('#loop'); g.locator('#count.hit').wait_for()
        assert set(g.evaluate('played')) == {f"{s1['id']}/01-s.mp3"}
    check('auto-ramp 0.75x -> 1.0x and fixed 0.75x loop', ramp)

    def english_lock():
        g.goto(U + '#' + D[1]['id']); g.locator('#gist-skip').click()
        assert g.locator('.line .en').count() == 0 and g.locator('#en-all').count() == 0
        g.locator('[data-en="0"]').click(); assert g.locator('.line .en').count() == 1
        g.goto(U); assert g.locator('#done-count').inner_text() == '1'
    check('English hidden until gist; per-sentence peek', english_lock)

    def copy_progress():
        g.click('#copy'); g.get_by_text('Copied.').wait_for()
        assert '1/30' in g.evaluate('navigator.clipboard.readText()')
    check('copy progress', copy_progress)
    c.close()

    group = 'stories'
    # every story's gist flow works (wrong answers too)
    def all_stories():
        c2, g2 = ctx(b)
        for i, s in enumerate(D):
            g2.goto(U + '#' + s['id']); gist(g2, s, right=i % 2 == 0)
        st = store(g2, 'mandarin-stories.v1')['stories']; assert len(st) == 30
        g2.goto(U); assert g2.locator('#done-count').inner_text() == '30'; c2.close()
    check('all 30 stories: gist pass + quiz complete', all_stories)

    group = 'edge'
    def edges():
        for size in ((320, 568), (768, 1024), (667, 375)):
            c3, g3 = ctx(b, size=size); fit(g3, size); g3.goto(U + '#' + D[24]['id']); g3.click('#gist-skip'); fit(g3, ('study', size)); c3.close()
    check('layouts at 320px, tablet and landscape', edges)

    # real audio
    def real_audio():
        c4, g4 = ctx(b, fast=False); g4.goto(U + '#' + s1['id']); g4.click('#gist-skip')
        for _ in range(7): g4.click('#tminus')
        g4.locator('.line[data-i="0"]').click(); g4.locator('#count.hit').wait_for(timeout=20000)
        assert g4.evaluate('said') == [], 'fell back to browser voice'
        info = g4.evaluate("({src:player.src,dur:player.duration,ended:player.ended})")
        assert info['src'].endswith(f"audio/{s1['id']}/01-n.mp3") and info['dur'] > .3 and info['ended'], info
        c4.close()
    check('audio wiring: real MP3 plays to the end (no fallback)', real_audio)

    def fallback():
        c5, g5 = ctx(b, fast=False, allow404=True); c5.route(U + f"audio/{s1['id']}/01-n.mp3", lambda x: x.fulfill(status=404))
        g5.goto(U + '#' + s1['id']); g5.click('#gist-skip')
        for _ in range(7): g5.click('#tminus')
        g5.locator('.line[data-i="0"]').click(); g5.locator('#count.hit').wait_for(timeout=20000)
        assert g5.evaluate('said') == ['你好！'], g5.evaluate('said'); c5.close()
    check('missing clip falls back to speechSynthesis', fallback)

    def offline_dist():
        url = (r / 'dist/mandarin-stories.html').as_uri()
        c6, g6 = ctx(b, fast=False, url=url); assert g6.locator('.story').count() == 30
        g6.goto(url + '#' + s1['id']); g6.click('#gist-skip')
        for _ in range(7): g6.click('#tminus')
        g6.locator('.line[data-i="0"]').click(); g6.locator('#count.hit').wait_for(timeout=20000)
        assert g6.evaluate('said') == [] and g6.evaluate('player.src').endswith('audio/hello-xiaomei/01-n.mp3'); c6.close()
    check('dist/mandarin-stories.html works from file:// with ../audio', offline_dist)

    group = PART  # checked in every part
    check('zero JS console errors', lambda: (_ for _ in ()).throw(AssertionError(errors)) if errors else None)
    b.close()

for status, name in results: print(status, name)
print(f"{sum(s == 'PASS' for s, _ in results)}/{len(results)} passed")
sys.exit(0 if all(s == 'PASS' for s, _ in results) else 1)
