"""Join the source files into index.html (served next to audio/) and dist/mandarin-stories.html (one offline file with no audio
folder, so it speaks every line with the browser's own voice)."""
import json
from base64 import b64encode
from pathlib import Path
r = Path(__file__).parent

# The same self-contained art is used on the web and in the offline file.
art = {}
for folder, limit in [('portraits', 5000), ('scenes', 20000)]:
    images = sorted((r/'assets'/folder).glob('*.webp'))
    assert len(images) == 8, folder
    for image in images:
        data = image.read_bytes()
        assert image.stem not in art and 0 < len(data) <= limit, image
        art[image.stem] = 'data:image/webp;base64,' + b64encode(data).decode('ascii')

packs = '\n'.join((r / 'packs' / f'{lang}.js').read_text() for lang in ('th-TH', 'el-GR'))

def page(site):
    s = (r/'app.html').read_text()
    for mark, text in (('SITE', f'const SITE = {json.dumps(site)};'), ('SHARED', (r/'shared.js').read_text()),
                       ('ART', 'const ART = ' + json.dumps(art, separators=(',', ':')) + ';'),
                       ('STORIES', (r/'stories.js').read_text()), ('PACKS', packs),
                       ('MAIN', (r/'main.js').read_text())):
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
(r/'dist/mandarin-stories.html').write_text(page({'back': './index.html', 'audio': ''}))
for name in ('index.html', 'dist/mandarin-stories.html'):
    print(name, (r/name).stat().st_size, 'bytes')
