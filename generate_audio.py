"""Make one MP3 per sentence and speed with edge-tts: audio/<story id>/<NN>-n.mp3 (normal) and <NN>-s.mp3 (slow, -25%).
Files that already exist are skipped, so re-running only fills gaps. The app chains these files itself,
which gives exact sentence highlighting and instant A-B loops, so no joined full-story file is made.

Run with a Python that has edge_tts, e.g.
  ~/.hermes/installs/.../venv/bin/python generate_audio.py [--only story-id] [--limit 5]
"""
import argparse, asyncio, json, subprocess, sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent
LANGS = {
    'zh-CN': {
        'source': './stories.js',
        'subdir': '',
        'voices': {'x': 'zh-CN-XiaoxiaoNeural', 'y': 'zh-CN-YunxiNeural'},
    },
    'th-TH': {
        'source': './packs/th-TH.js',
        'subdir': 'th',
        'voices': {'x': 'th-TH-PremwadeeNeural', 'y': 'th-TH-NiwatNeural'},
    },
    'el-GR': {
        'source': './packs/el-GR.js',
        'subdir': 'el',
        'voices': {'x': 'el-GR-AthinaNeural', 'y': 'el-GR-NestorasNeural'},
    },
}
SPEEDS = {'n': '+0%', 's': '-25%'}
CONCURRENCY = 20
MAX_ATTEMPTS = 20


def load(lang='zh-CN'):
    src = LANGS[lang]['source']
    js = f"const s=require({json.dumps(src)});console.log(JSON.stringify(s))"
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT))


def jobs(data, lang='zh-CN', only=None):
    cfg = LANGS[lang]
    voices = cfg['voices']
    base = ROOT / 'audio' / cfg['subdir'] if cfg['subdir'] else ROOT / 'audio'
    for s in data['STORIES']:
        if only and s['id'] not in only:
            continue
        for i, line in enumerate(s['lines']):
            voice = voices[data['CAST'][line['speaker']]['voice']]
            for speed, rate in SPEEDS.items():
                yield base / s['id'] / f'{i + 1:02d}-{speed}.mp3', line['hz'], voice, rate


async def make(sem, path, text, voice, rate, stats, total):
    if path.exists() and path.stat().st_size > 1000:
        stats['skipped'] += 1
        return
    async with sem:
        path.parent.mkdir(parents=True, exist_ok=True)
        tmp = path.with_suffix('.part')
        for attempt in range(MAX_ATTEMPTS):
            try:
                await asyncio.wait_for(edge_tts.Communicate(text, voice, rate=rate).save(str(tmp)), timeout=25)
                if tmp.stat().st_size < 1000:
                    raise RuntimeError('empty audio')
                tmp.rename(path)
                stats['made'] += 1
                done = stats['made'] + stats['skipped']
                if stats['made'] % 10 == 0 or done == total:
                    print(f"  progress: {done}/{total} (made {stats['made']}, failed {len(stats['failed'])})", flush=True)
                return
            except Exception as e:  # network hiccups / overloaded voice pods: back off and retry
                tmp.unlink(missing_ok=True)
                if attempt == MAX_ATTEMPTS - 1:
                    stats['failed'].append(f'{path.relative_to(ROOT)}: {e}')
                    return
                await asyncio.sleep(0.2 + 0.1 * min(attempt, 5))


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--lang', choices=list(LANGS), default='zh-CN', help='language pack (default: zh-CN)')
    ap.add_argument('--only', nargs='*', help='story ids')
    ap.add_argument('--limit', type=int, help='first N files only (smoke test)')
    a = ap.parse_args()
    cfg = LANGS[a.lang]
    todo = list(jobs(load(a.lang), a.lang, a.only))[: a.limit]
    stats = {'made': 0, 'skipped': 0, 'failed': []}
    sem = asyncio.Semaphore(CONCURRENCY)
    await asyncio.gather(*(make(sem, *j, stats, len(todo)) for j in todo))
    base = ROOT / 'audio' / cfg['subdir'] if cfg['subdir'] else ROOT / 'audio'
    files = list(base.rglob('*.mp3')) if base.exists() else []
    mb = sum(f.stat().st_size for f in files) / 1e6
    label = f"audio/{cfg['subdir']}/" if cfg['subdir'] else 'audio/'
    print(f"[{a.lang}] made {stats['made']}, skipped {stats['skipped']}, failed {len(stats['failed'])}; {label} now has {len(files)} MP3s, {mb:.1f} MB")
    for f in stats['failed']:
        print('  FAILED', f)
    sys.exit(1 if stats['failed'] else 0)


if __name__ == '__main__':
    asyncio.run(main())
