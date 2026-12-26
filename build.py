"""Join the source files into index.html (served next to audio/) and dist/mandarin-stories.html (one offline file that
looks for ../audio/ and falls back to the browser's own voice when a clip is missing)."""
import json
from pathlib import Path
r = Path(__file__).parent
def page(site):
    s = (r/'app.html').read_text()
    for mark, text in (('SITE', f'const SITE = {json.dumps(site)};'), ('SHARED', (r/'shared.js').read_text()),
                       ('STORIES', (r/'stories.js').read_text()), ('MAIN', (r/'main.js').read_text())):
        assert s.count(f'/*{mark}*/') == 1, mark
        s = s.replace(f'/*{mark}*/', text)
    return s
head = '''<meta name="description" content="Play 30 Mandarin micro-stories, hear each line and check understanding with three quick questions.">
<meta property="og:title" content="Graded Stories">
<meta property="og:description" content="30 short Mandarin stories: listen, choose and save a tricky word.">
<meta property="og:image" content="https://0xroshii.github.io/mandarin-stories/icon.png">
<link rel="icon" href="icon.png">
<link rel="apple-touch-icon" href="icon.png">
'''
(r/'index.html').write_text(page({'back': '', 'audio': 'audio/'}).replace('<title>', head + '<title>', 1))
(r/'dist').mkdir(exist_ok=True)
(r/'dist/mandarin-stories.html').write_text(page({'back': './index.html', 'audio': '../audio/'}))
print(len((r/'index.html').read_text()), 'characters')
