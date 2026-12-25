"""Check every story: structure, pinyin against pypinyin (with spoken 一/不 tone changes and 儿 merging),
and that each character comes from Roshi's word lists, the grammar roadmap, or the story's glossed bonus words.
Run: uv run --with pypinyin python3 tests/pinyin.py"""
import json, re, subprocess, sys, unicodedata
from pathlib import Path
from pypinyin import pinyin, Style

root = Path(__file__).resolve().parent.parent
data = json.loads(subprocess.check_output(['node', '-e', "const s=require('./stories.js');console.log(JSON.stringify(s))"], cwd=root))
CAST, LEVELS, STORIES = data['CAST'], data['LEVELS'], data['STORIES']
HAN = re.compile(r'[一-鿿]')
TONES = {'̄': 1, '́': 2, '̌': 3, '̀': 4}
fails = []

def tone(s):
    for c in unicodedata.normalize('NFD', s):
        if c in TONES: return TONES[c]
    return 0

def plain(s): return ''.join(c for c in unicodedata.normalize('NFD', s) if c not in TONES)
def clean(s): return unicodedata.normalize('NFC', re.sub(r'[^a-zǜ-ͯ]', '', unicodedata.normalize('NFD', s.lower())))

# 不 is light (bu) inside these verb + 不 + result words.
LIGHT_BU = set('对打听修看吃买找做说带')
# pypinyin misreads these in context; the value is the reading used throughout the stories.
FIXED = {'和': 'hé', '谁': 'shéi', '好': 'hǎo', '喂': 'wéi', '得': 'de'}
# Always light when they follow another word: locative 上, 边 in 前边/后边, aspect 过, 妈妈/爸爸 doubling.
LIGHT_CHARS = set('上边过妈爸')
# Second syllables that are said light (neutral tone) in these words even where pypinyin gives a full tone.
NEUTRAL_OK = {'谢谢', '关系', '看看', '还是', '过去', '回去', '时候', '朋友', '喜欢', '早上', '晚上', '东西', '认识', '衣服',
              '学生', '名字', '什么', '怎么', '意思', '便宜', '漂亮', '先生', '觉得', '知道', '休息', '多少', '客气', '下来'}
def expected(hz):
    """pypinyin's reading per syllable, as (characters, syllable) pairs, with spoken tone changes applied."""
    chars = HAN.findall(hz)
    got = [p[0] for p in pinyin(''.join(chars), style=Style.TONE, heteronym=False)]
    for i, c in enumerate(chars):  # context fixes first, so the tone changes below see the right next tone
        prev = chars[i - 1] if i else ''
        if c in FIXED: got[i] = FIXED[c]
        elif c == '只' and prev and prev in '一两二三四五六七八九十几这那': got[i] = 'zhī'  # animal measure word, not zhǐ (only)
        elif c == '地' and prev and prev in '慢个': got[i] = 'de'  # manner particle
        elif c == '会' and prev == '一': got[i] = 'huì'  # 一会儿
        elif c == '啊' and i == 0: got[i] = 'ā'  # surprised interjection
    out = []
    for i, (c, p) in enumerate(zip(chars, got)):
        prev, nxt = (chars[i - 1] if i else ''), (chars[i + 1] if i + 1 < len(chars) else None)
        nt = 4 if nxt == '个' else (tone(got[i + 1]) if nxt else None)
        if c == '一':
            p = 'yī' if ((prev and prev in '第十') or nxt is None or nxt in '一二三四五六七八九十') else ('yí' if nt == 4 else 'yì')
        elif c == '不':
            p = 'bu' if prev and prev in LIGHT_BU and nxt else ('bú' if nt == 4 else 'bù')
        elif c == '儿' and prev and prev != '女' and nxt != '子':
            out[-1] = (out[-1][0] + c, out[-1][1] + 'r'); continue
        out.append((c, p))
    return out

def py_check(s, i, line):
    hz, py = line['hz'], line['py']
    for latin in re.findall(r'[A-Za-z]+', hz): py = re.sub(latin, '', py, count=1, flags=re.I)
    pairs = expected(hz)
    exp, mine = ''.join(clean(x) for _, x in pairs), clean(py)
    if plain(exp) != plain(mine):
        fails.append(f"{s['id']}#{i+1} letters differ: {hz}\n    mine {mine}\n    pyp  {exp}"); return 0
    if exp == mine: return 0
    # line up syllable by syllable (the letters match, so slice mine by the expected syllables' lengths)
    pos, soft = 0, 0
    for j, (c, e) in enumerate(pairs):
        e = clean(e); n = len(plain(e)); k = pos; taken = ''
        while len(plain(taken)) < n: taken += mine[k]; k += 1
        while k < len(mine) and mine[k] in TONES: taken += mine[k]; k += 1
        pos = k
        if taken == e: continue
        prev = pairs[j - 1][0][-1] if j else ''
        if tone(taken) == 0 and (prev + c[0] in NEUTRAL_OK or c[0] in LIGHT_CHARS):
            soft += 1; continue  # light syllable: 早上 zǎoshang, 后边 hòubian, 去过 qùguo
        fails.append(f"{s['id']}#{i+1} {c}: mine {taken}, pypinyin {e} in {hz}")
    return 1 if soft else 0

# ---------- allowed characters ----------
vault = Path.home() / 'Obsidian'
plans = vault / 'AI Company Brain/Plans/Mandarin'
allowed = set()
try:
    allowed |= set(''.join(w['native'] for w in json.loads((plans / 'hsk1-master-map.json').read_text())['words']))
    for f in (plans / 'Mandarin Vocabulary.md', plans / 'MISTAKES.md', vault / 'Conversational Chinese Grammar/Conversational Chinese Grammar Cheat Sheet.md'):
        allowed |= set(HAN.findall(f.read_text()))
    # names in the stories, and the grammar roadmap's own target words (比, 才, 除了…以外, 把, …)
    allowed |= set('王李') | set(HAN.findall(''.join(l['focus'] for l in LEVELS)))
    have_vault = True
except FileNotFoundError:
    have_vault = False

# ---------- structure ----------
assert len(STORIES) == 30, len(STORIES)
for lv in range(1, 6): assert sum(s['level'] == lv for s in STORIES) == 6, lv
ids = [s['id'] for s in STORIES]; assert len(set(ids)) == 30
sentences = gists = soft = 0; outside = {}
for s in STORIES:
    n = len(s['lines']); sentences += n; gists += len(s['gist'])
    if not 8 <= n <= 14: fails.append(f"{s['id']}: {n} sentences")
    if not 2 <= len(s['gist']) <= 3: fails.append(f"{s['id']}: {len(s['gist'])} gist questions")
    for g in s['gist']:
        if not (len(g['a']) >= 2 and 0 <= g['ok'] < len(g['a'])): fails.append(f"{s['id']}: bad gist {g['q']}")
    if len(s['bonus']) > 4: fails.append(f"{s['id']}: {len(s['bonus'])} bonus words")
    if not s['words']: fails.append(f"{s['id']}: no backfill words")
    for wd in s['words'] + s['bonus']:
        exp = ''.join(clean(x) for _, x in expected(wd['hz']))
        if plain(exp) != plain(clean(wd['py'])): fails.append(f"{s['id']}: word {wd['hz']} {wd['py']} vs {exp}")
    bonus_chars = set(''.join(b['hz'] for b in s['bonus']))
    for i, line in enumerate(s['lines']):
        for k in ('speaker', 'hz', 'py', 'en', 'note'):
            if not isinstance(line.get(k), str) or (k != 'note' and not line[k]): fails.append(f"{s['id']}#{i+1}: missing {k}")
        if not line['note'].strip(): fails.append(f"{s['id']}#{i+1}: empty note")
        if line['speaker'] not in CAST: fails.append(f"{s['id']}#{i+1}: unknown speaker {line['speaker']}")
        soft += py_check(s, i, line)
        if have_vault:
            for c in set(HAN.findall(line['hz'])) - allowed - bonus_chars:
                outside.setdefault(s['id'], set()).add(c)

for sid, cs in outside.items(): fails.append(f"{sid}: characters outside Roshi's lists and not glossed: {''.join(sorted(cs))}")
print(f"{len(STORIES)} stories, {sentences} sentences, {gists} gist questions")
print(f"vocabulary check: {'on' if have_vault else 'SKIPPED (vault not found)'}; {soft} lines use an allowed alternate reading")
if fails:
    print(f"\n{len(fails)} problems:"); print('\n'.join(fails)); sys.exit(1)
print('pinyin: all lines match')
