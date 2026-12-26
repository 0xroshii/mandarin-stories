# Graded Stories

30 short Mandarin stories in five levels, built on the HSK 1 words.

- **Pick a story and play.** Dialogue is visible immediately; tap a line to hear it again or EN to peek at its translation and grammar note. Change between 0.75× and 1.0× playback and Pinyin + Hanzi, Hanzi only, or Ears only.
- **Check understanding.** Answer three quick questions, one at a time. Each choice gets immediate feedback; replay a story line if you need a clue. Playback automatically opens the quiz when the story finishes, or tap Quiz me at any time.
- **Finish the round.** See your score, tap one tricky word to add it to the shared missed-words list (`shared.js`), and start the next story. Review & loop lines is optional after the round; it tracks shadowing repetitions without a fixed dock.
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
