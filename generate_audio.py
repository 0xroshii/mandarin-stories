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
VOICES = {'x': 'zh-CN-XiaoxiaoNeural', 'y': 'zh-CN-YunxiNeural'}
SPEEDS = {'n': '+0%', 's': '-25%'}
CONCURRENCY = 5


def load():
    js = "const s=require('./stories.js');console.log(JSON.stringify(s))"
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT))


def jobs(data, only=None):
    for s in data['STORIES']:
        if only and s['id'] not in only:
            continue
        for i, line in enumerate(s['lines']):
            voice = VOICES[data['CAST'][line['speaker']]['voice']]
            for speed, rate in SPEEDS.items():
                yield ROOT / 'audio' / s['id'] / f'{i + 1:02d}-{speed}.mp3', line['hz'], voice, rate


async def make(sem, path, text, voice, rate, stats):
    if path.exists() and path.stat().st_size > 1000:
        stats['skipped'] += 1
        return
    async with sem:
        path.parent.mkdir(parents=True, exist_ok=True)
        tmp = path.with_suffix('.part')
        for attempt in range(4):
            try:
                await edge_tts.Communicate(text, voice, rate=rate).save(str(tmp))
                if tmp.stat().st_size < 1000:
                    raise RuntimeError('empty audio')
                tmp.rename(path)
                stats['made'] += 1
                return
            except Exception as e:  # network hiccups: back off and retry
                if attempt == 3:
                    stats['failed'].append(f'{path.relative_to(ROOT)}: {e}')
                    tmp.unlink(missing_ok=True)
                    return
                await asyncio.sleep(2 * (attempt + 1))


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--only', nargs='*', help='story ids')
    ap.add_argument('--limit', type=int, help='first N files only (smoke test)')
    a = ap.parse_args()
    todo = list(jobs(load(), a.only))[: a.limit]
    stats = {'made': 0, 'skipped': 0, 'failed': []}
    sem = asyncio.Semaphore(CONCURRENCY)
    await asyncio.gather(*(make(sem, *j, stats) for j in todo))
    files = list((ROOT / 'audio').rglob('*.mp3'))
    mb = sum(f.stat().st_size for f in files) / 1e6
    print(f"made {stats['made']}, skipped {stats['skipped']}, failed {len(stats['failed'])}; audio/ now has {len(files)} MP3s, {mb:.1f} MB")
    for f in stats['failed']:
        print('  FAILED', f)
    sys.exit(1 if stats['failed'] else 0)


if __name__ == '__main__':
    asyncio.run(main())
