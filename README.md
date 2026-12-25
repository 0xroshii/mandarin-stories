# Graded Stories

30 short Mandarin stories in five levels, built on the HSK 1 words.

- **Listen once for the gist.** Hear the whole story with no pausing and no English, then answer quick questions.
- **Then shadow it.** Loop one sentence or a run of sentences at 0.75x or 1.0x, with a repeat counter. Ramp starts slow and ends at normal speed.
- **Less help as you improve:** Pinyin + Hanzi, Hanzi only, or Ears only.
- **Shared missed words.** Save one word per story and the other Mandarin games bring it back (`shared.js`).
- **Private.** Progress is saved only in your browser.

Lines are recorded neural voices. A missing clip uses your device's Mandarin (`zh-CN`) voice.

## Develop
Stories are in `stories.js`, screens in `main.js` and `app.html`. Record new lines with `generate_audio.py`, then run `python3 build.py`. `shared.js` is a copy of the one in daily-mandarin. Keep them identical.

```bash
uv run --no-project --with pypinyin python tests/pinyin.py
for part in flow stories edge; do uv run --no-project --with playwright python tests/play.py /tmp/shots $part; done
```

## License
[MIT License](LICENSE)
