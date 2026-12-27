"""Play Option B in Chromium. Usage: python tests/play.py [shots folder] [flow|stories|edge]."""
import json
import sys
import traceback
from pathlib import Path
from playwright.sync_api import sync_playwright

r = Path(__file__).resolve().parent.parent
shots = Path(sys.argv[1]) if len(sys.argv) > 1 else r / 'tests/shots'
shots.mkdir(parents=True, exist_ok=True)
PART = sys.argv[2] if len(sys.argv) > 2 else 'all'
assert PART in ('all', 'flow', 'stories', 'edge')
U = 'http://localhost/'
SPY = "window.said=[];speechSynthesis.speak=u=>said.push(u.text);speechSynthesis.cancel=()=>{};"
FAST = """window.played=[];HTMLMediaElement.prototype.play=function(){played.push(this.src.split('/audio/')[1]);
 setTimeout(()=>this.dispatchEvent(new Event('ended')),15);return Promise.resolve()};HTMLMediaElement.prototype.pause=function(){};"""
results, errors = [], []


def check(part, name, fn):
    if PART not in ('all', part):
        return
    try:
        fn()
        results.append(('PASS', name))
    except Exception as e:
        traceback.print_exc()
        results.append(('FAIL', f'{name}: {type(e).__name__}: {e}'))


def serve(route):
    path = route.request.url[len(U):].split('?')[0]
    if path in ('', 'index.html'):
        return route.fulfill(path=r / 'index.html', content_type='text/html')
    f = r / path
    if path.startswith('audio/') and f.is_file():
        return route.fulfill(path=f, content_type='audio/mpeg')
    return route.fulfill(status=404, body='missing')


def ctx(browser, fast=True, size=(375, 667), allow404=False, url=U, extra=''):
    c = browser.new_context(viewport=dict(width=size[0], height=size[1]), permissions=['clipboard-read', 'clipboard-write'])
    c.add_init_script(SPY + (FAST if fast else '') + extra)
    c.route(U + '**', serve)
    g = c.new_page()
    g.set_default_timeout(15000)
    g.on('pageerror', lambda e: errors.append(f'pageerror: {e}'))
    g.on('console', lambda m: errors.append(f'console: {m.text}') if m.type == 'error' and not (allow404 and '404' in m.text) else None)
    g.goto(url)
    return c, g


def fit(g, what):
    assert g.evaluate('document.documentElement.scrollWidth-innerWidth') <= 0, (what, 'horizontal overflow')
    bad = g.evaluate("""[...document.querySelectorAll('button,a,select')].filter(b=>b.offsetParent).filter(b=>{const r=b.getBoundingClientRect();
      return r.height<43.5||r.left<-1||r.right>innerWidth+1||b.scrollWidth>b.clientWidth+1}).map(b=>b.textContent.trim().slice(0,30))""")
    assert not bad, (what, 'small or clipped controls', bad)


def data(g):
    return g.evaluate("STORIES.map(s=>({id:s.id,n:s.lines.length,ok:s.gist.map(q=>q.ok),words:s.words.map(w=>w.hz)}))")


def store(g, key):
    return json.loads(g.evaluate(f"localStorage.getItem('{key}')") or 'null')


def answer(g, s, right=True):
    for qi, ok in enumerate(s['ok']):
        assert g.locator('.quiz-card').count() == 1
        assert g.locator('.eyebrow').inner_text() == f'QUESTION {qi + 1} OF {len(s["ok"])}'
        assert g.locator('#next').is_disabled()
        g.locator(f'[data-a="{ok if right else (ok + 1) % 3}"]').click()
        assert g.locator('#feedback').is_visible()
        assert g.locator('.q button.right').count() == 1
        if not right:
            assert g.locator('.q button.wrong').count() == 1
        g.click('#next')
    g.locator('#score').wait_for()


with sync_playwright() as p:
    b = p.chromium.launch(args=['--mute-audio', '--autoplay-policy=no-user-gesture-required'])
    c, g = ctx(b)
    D = data(g)
    s1 = D[0]

    def catalog():
        assert len(D) == 30 and g.locator('.story').count() == 30
        assert g.locator('[data-level]').count() == 5
        for lv in range(1, 6):
            assert g.locator(f'[data-level="{lv}"] .story').count() == 6
        fit(g, 'home')
        g.screenshot(path=shots / 'home.png', full_page=True)
    check('flow', 'catalog: 30 stories in five levels', catalog)

    def scene():
        g.locator(f'[data-go="{s1["id"]}"]').first.click()
        g.locator('.line').first.wait_for()
        assert g.locator('#looper,#gist-start').count() == 0
        assert g.locator('.line').count() == s1['n']
        assert g.locator('.line').first.bounding_box()['y'] < 330
        assert g.locator('.line').nth(1).bounding_box()['y'] < 667
        fit(g, '375x667 scene')
        g.screenshot(path=shots / 'scene-375.png')
        g.click('#play')
        g.locator('.line.on').first.wait_for()
        assert g.locator('#play').inner_text() == 'Pause'
        g.click('#play')
        assert g.locator('#play').inner_text() == 'Resume'
        g.click('#play')
        g.locator('.quiz-card').wait_for()
        assert g.evaluate('played.slice(1)') == [f"{s1['id']}/{i + 1:02d}-n.mp3" for i in range(s1['n'])], g.evaluate('played')
        assert g.locator('.q').count() == 1
        g.screenshot(path=shots / 'quiz-375.png')
    check('flow', 'scene above fold; Play/Pause/Resume; auto quiz after audio', scene)

    def round_complete():
        g.click('#clue')
        assert g.evaluate('played.at(-1)') == f"{s1['id']}/01-n.mp3", g.evaluate('played.at(-1)')
        answer(g, s1)
        assert g.locator('#score').inner_text() == '3 / 3'
        sh = store(g, 'mandarin-shared.v1')
        assert 'mandarin-stories' in sh['days'][str(g.evaluate('Shared.day()'))]
        g.screenshot(path=shots / 'complete-375.png')
        g.locator(f'[data-word="{s1["words"][2]}"]').click()
        assert g.locator('#word-saved').is_visible()
        w = store(g, 'mandarin-shared.v1')['words'][s1['words'][2]]
        assert w['from'] == 'mandarin-stories' and w['n'] == 2 and w['py'] and w['en']
        mine = store(g, 'mandarin-stories.v1')['stories'][s1['id']]
        assert mine['gist'] == [3, 3] and mine['word'] == s1['words'][2]
        g.click('#review')
        assert g.locator('#loop').is_visible() and g.locator('.line').count() == s1['n']
        g.locator('.line[data-i="2"]').click()
        g.click('#loop')
        g.wait_for_function("document.querySelector('#count').textContent.includes('2 reps')")
        g.click('#loop')
        assert store(g, 'mandarin-stories.v1')['stories'][s1['id']]['reps'] >= 2
        g.screenshot(path=shots / 'review-375.png')
        g.click('#result-back')
        g.click('#next-story')
        g.locator('#assist').wait_for()
        assert g.url.endswith('#' + D[1]['id']) and g.locator('.line').count() == D[1]['n']
    check('flow', '3 instant-feedback cards, Shared completion/word, optional loop, Next story', round_complete)

    def assist_and_line():
        g.select_option('#assist', '1')
        assert g.locator('.line .py').count() == 0 and g.locator('.line .hz').count() == D[1]['n']
        g.select_option('#assist', '2')
        assert g.locator('.line .hz').count() == 0 and g.locator('.blind').count() == D[1]['n']
        g.reload()
        assert g.locator('#assist').input_value() == '2'
        g.select_option('#assist', '0')
        g.click('#speed')
        assert g.locator('#speed').inner_text() == '0.75×'
        g.locator('.line[data-i="1"]').click()
        assert g.evaluate('played.at(-1)') == f"{D[1]['id']}/02-s.mp3"
        g.locator('[data-en="0"]').click()
        assert g.locator('.line .en').count() == 1 and g.locator('.line .why').count() == 1
        fit(g, 'assist/line')
        g.click('#back')
        assert g.locator('#done-count').inner_text() == '1'
        g.click('#copy')
        assert '1/30' in g.evaluate('navigator.clipboard.readText()')
    check('flow', 'assist persistence, speed, line replay, English peek and progress', assist_and_line)
    c.close()

    def all_stories():
        c2, g2 = ctx(b)
        for i, s in enumerate(D):
            g2.goto(U + '#' + s['id'])
            assert g2.locator('.line').count() == s['n']
            g2.click('#quiz-me')
            answer(g2, s, right=i % 2 == 0)
        assert len(store(g2, 'mandarin-stories.v1')['stories']) == 30
        g2.goto(U)
        assert g2.locator('#done-count').inner_text() == '30'
        c2.close()
    check('stories', 'all 30 stories: cards and completion', all_stories)

    def edges():
        for size in ((320, 568), (375, 667), (768, 1024), (667, 375)):
            c3, g3 = ctx(b, size=size)
            fit(g3, ('home', size))
            g3.goto(U + '#' + D[24]['id'])
            fit(g3, ('scene', size))
            c3.close()
    check('edge', 'scene and catalog fit narrow, portrait, tablet, landscape', edges)

    def legacy():
        old = {'ladder': 2, 'speed': 's', 'stories': {s1['id']: {'gist': [2, 3], 'reps': 5, 'word': '名字', 'done': 20811}}}
        c4, g4 = ctx(b, extra=f"localStorage.setItem('mandarin-stories.v1',{json.dumps(json.dumps(old))});")
        assert g4.locator('#done-count').inner_text() == '1'
        g4.goto(U + '#' + s1['id'])
        assert g4.locator('.blind').count() == s1['n'] and g4.locator('#speed').inner_text() == '0.75×'
        g4.click('#quiz-me')
        answer(g4, s1, right=False)
        assert store(g4, 'mandarin-stories.v1')['stories'][s1['id']]['gist'] == [2, 3]
        c4.close()
    check('edge', 'legacy saved gist, reps, word, done and settings load', legacy)

    def real_audio():
        c5, g5 = ctx(b, fast=False)
        g5.goto(U + '#' + s1['id'])
        g5.locator('.line[data-i="0"]').click()
        g5.wait_for_function('player.ended', timeout=20000)
        assert g5.evaluate('said') == []
        info = g5.evaluate('({src:player.src,dur:player.duration})')
        assert info['src'].endswith(f"audio/{s1['id']}/01-n.mp3") and info['dur'] > .3, info
        c5.close()
    check('edge', 'real recorded MP3 plays to end without voice fallback', real_audio)

    def fallback():
        c6, g6 = ctx(b, fast=False, allow404=True)
        c6.route(U + f"audio/{s1['id']}/01-n.mp3", lambda x: x.fulfill(status=404))
        g6.goto(U + '#' + s1['id'])
        g6.locator('.line[data-i="0"]').click()
        g6.wait_for_function('said.length===1', timeout=20000)
        assert g6.evaluate('said') == ['你好！']
        c6.close()
    check('edge', 'missing clip falls back to Mandarin voice', fallback)

    def offline():
        url = (r / 'dist/mandarin-stories.html').as_uri()
        c7, g7 = ctx(b, fast=False, url=url)
        assert g7.locator('.story').count() == 30
        reqs = []
        g7.on('request', lambda q: reqs.append(q.url))
        g7.goto(url + '#' + s1['id'])
        hz = g7.evaluate('STORIES[0].lines.map(l=>l.hz)')
        # one tap, speak() must be reached synchronously (iOS drops it once the gesture is gone)
        assert g7.evaluate("(()=>{said.length=0;document.querySelector('.line[data-i=\"0\"]').click();return said.length})()") == 1
        assert g7.evaluate('said') == [hz[0]] and g7.evaluate("player.getAttribute('src')") is None
        assert g7.evaluate("(()=>{said.length=0;document.getElementById('play').click();return said.length})()") == 1
        assert g7.locator('#play').inner_text() == 'Pause'
        g7.click('#play')
        assert g7.locator('#play').inner_text() == 'Resume'
        n = g7.evaluate('said.length')
        assert g7.evaluate("(()=>{document.getElementById('play').click();return said.length})()") == n + 1
        assert g7.locator('#play').inner_text() == 'Pause'
        g7.click('#quiz-me')
        assert g7.locator('#clue').inner_text() == '▶ Hear story line'
        assert g7.evaluate("(()=>{said.length=0;document.getElementById('clue').click();return said.length})()") == 1
        assert g7.locator('#clue').inner_text() == '♪ Playing…' and g7.locator('#clue-line').is_visible()
        assert hz[0] in g7.locator('#clue-line').inner_text()
        fit(g7, '375x667 clue playing')
        g7.click('#clue')
        assert g7.locator('#clue').inner_text() == '▶ Hear story line' and not g7.locator('#clue-line').is_visible()
        g7.click('#clue')
        g7.wait_for_function("document.getElementById('clue').textContent.startsWith('▶')", timeout=20000)
        assert not [u for u in reqs if 'audio/' in u], reqs
        c7.close()
    check('edge', 'offline dist speaks synchronously with no audio/ requests; clue feedback; pause/resume', offline)

    if PART == 'all':
        check('all', 'zero JS console errors', lambda: (_ for _ in ()).throw(AssertionError(errors)) if errors else None)
    else:
        check(PART, 'zero JS console errors', lambda: (_ for _ in ()).throw(AssertionError(errors)) if errors else None)
    b.close()

for status, name in results:
    print(status, name)
print(f"{sum(s == 'PASS' for s, _ in results)}/{len(results)} passed")
sys.exit(0 if all(s == 'PASS' for s, _ in results) else 1)
