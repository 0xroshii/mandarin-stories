{
const $ = id => document.getElementById(id), $app = $('app'), player = $('player');
const KEY = 'mandarin-stories.v1', GAME = 'mandarin-stories';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const byId = Object.fromEntries(STORIES.map(s => [s.id, s]));
const LADDER = ['Pinyin + Hanzi', 'Hanzi only', 'Ears only'];
const SPEEDS = { s: '0.75×', n: '1.0×' };
const say = msg => { $('live').textContent = msg; };
let S = { ladder: 0, target: 8, ramp: false, speed: 'n', stories: {} }, canSave = true;
function load() {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || '{}') || {};
    if ([0, 1, 2].includes(o.ladder)) S.ladder = o.ladder;
    if (Number.isInteger(o.target) && o.target >= 1 && o.target <= 50) S.target = o.target;
    S.ramp = o.ramp === true; if (o.speed in SPEEDS) S.speed = o.speed;
    S.stories = {};
    for (const [id, r] of Object.entries(o.stories || {})) if (byId[id] && r && typeof r === 'object') {
      const n = { reps: Number.isInteger(r.reps) && r.reps > 0 ? r.reps : 0 };
      if (Array.isArray(r.gist) && r.gist.length === 2 && r.gist.every(Number.isInteger)) n.gist = r.gist;
      if (Number.isInteger(r.done)) n.done = r.done;
      if (typeof r.word === 'string') n.word = r.word;
      S.stories[id] = n;
    }
  } catch (e) {}
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); canSave = true; } catch (e) { canSave = false; } }
const rec = id => S.stories[id] || (S.stories[id] = { reps: 0 });
const isDone = id => !!(S.stories[id] && S.stories[id].gist);
let voice = null;
function pickVoice() { try { const vs = speechSynthesis.getVoices(); voice = vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang) && !/HK|TW/i.test(v.lang)) || null; } catch (e) {} }
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
const hush = () => { try { if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); } catch (e) {} };
const clip = (s, i, speed) => `${SITE.audio}${s.id}/${String(i + 1).padStart(2, '0')}-${speed}.mp3`;
let run = 0, finish = null, guard = 0;
function stopAudio() { run++; const f = finish; finish = null; clearTimeout(guard); player.onended = player.onerror = null; try { player.pause(); } catch (e) {} hush(); if (f) f('stop'); }
function speak(text, speed, done) {
  const hz = text.replace(/[A-Za-z]+/g, '').replace(/\s/g, ''), ms = Math.max(1200, hz.length * (speed === 's' ? 420 : 300));
  const g = guard = setTimeout(() => done('voice'), ms + 800);
  if (!('speechSynthesis' in window)) return;
  if (!voice) pickVoice();
  const u = new SpeechSynthesisUtterance(text); u.lang = 'zh-CN'; if (voice) u.voice = voice; u.rate = speed === 's' ? .65 : .9;
  u.onend = u.onerror = () => { clearTimeout(g); done('voice'); }; speechSynthesis.speak(u);
}
function playLine(s, i, speed) {
  return new Promise(resolve => {
    let over = false, fell = false;
    const end = how => { if (over) return; over = true; clearTimeout(guard); player.onended = player.onerror = null; if (finish === end) finish = null; resolve(how); };
    const fallback = () => { if (over || fell) return; fell = true; player.onended = player.onerror = null; speak(s.lines[i].hz, speed, end); };
    finish = end;
    if (!SITE.audio) { speak(s.lines[i].hz, speed, end); return; }
    player.onended = () => end('audio');
    player.onerror = fallback;
    player.src = clip(s, i, speed); player.dataset.line = i;
    const p = player.play(); if (p && p.catch) p.catch(e => { if (e && e.name !== 'AbortError') fallback(); });
  });
}
const pause = ms => new Promise(r => setTimeout(r, ms));
let story = null, view = 'home', showEn = new Set(), active = -1, playing = false, paused = false;
const on = (sel, fn) => $app.querySelectorAll(sel).forEach(b => b.onclick = e => fn(b, e));
function mark(i) {
  active = i;
  $app.querySelectorAll('.line').forEach(el => el.classList.toggle('on', +el.dataset.i === i));
  const el = $app.querySelector(`.line[data-i="${i}"]`);
  if (el && view === 'scene') el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function halt() { stopAudio(); playing = paused = false; mark(-1); }
function home() {
  view = 'home'; $app.className = '';
  const done = STORIES.filter(s => isDone(s.id)), next = STORIES.find(s => !isDone(s.id));
  $app.innerHTML = `${SITE.back ? `<a href="${SITE.back}">All games</a>` : ''}
  <section class="sheet"><b id="done-count">${done.length}</b><h1>Graded Stories</h1><p>${done.length} of 30 stories complete · Listen, choose, keep a word.</p></section>
  ${canSave ? '' : '<p class="note">This browser is not saving progress.</p>'}
  ${next ? `<button class="main" data-go="${next.id}">${done.length ? 'Next' : 'Start'}: ${next.n}. ${esc(next.title)}</button>` : '<p class="note">All 30 stories complete. Pick one to replay.</p>'}
  ${LEVELS.map(l => `<section class="card" data-level="${l.n}"><h2>Level ${l.n} · ${esc(l.name)}</h2>
  ${STORIES.filter(s => s.level === l.n).map(s => { const r = S.stories[s.id]; return `<button class="story" data-go="${s.id}"><i>${s.n}</i><span>${esc(s.title)}<small>${esc(s.en)} · ${s.lines.length} lines</small></span>${r && r.gist ? `<em class="done">${r.gist[0]}/${r.gist[1]}</em>` : ''}</button>`; }).join('')}</section>`).join('')}
  ${done.length ? '<button id="copy">Copy my progress</button><div id="copied"></div>' : ''}`;
  on('[data-go]', b => { location.hash = b.dataset.go; });
  const c = $('copy'); if (c) c.onclick = copy;
}
function header(s) { return `<div class="top"><button id="back" aria-label="Back to Stories">‹ Stories</button><span><b lang="zh-CN">${esc(s.title)}</b><small>Level ${s.level} · Story ${s.n}</small></span></div>`; }
function lineHtml(l, i) {
  const text = S.ladder === 2 ? `<span class="blind">♪ <span class="small">Line ${i + 1} · tap to hear</span></span>` : `${S.ladder === 0 ? `<span class="py">${esc(l.py)}</span>` : ''}<span class="hz" lang="zh-CN">${esc(l.hz)}</span>`;
  return `<li><button class="line${active === i ? ' on' : ''}" data-i="${i}" aria-label="Play line ${i + 1}"><span class="who">${esc(CAST[l.speaker].name)}</span>${text}${showEn.has(i) ? `<span class="en">${esc(l.en)}</span>${l.note ? `<span class="why">${esc(l.note)}</span>` : ''}` : ''}</button><button class="entap" data-en="${i}" aria-pressed="${showEn.has(i)}" aria-label="English for line ${i + 1}">EN</button></li>`;
}
function lines(s) { return `<ol class="lines">${s.lines.map(lineHtml).join('')}</ol>`; }
function wireBack() { $('back').onclick = () => { if (location.hash) location.hash = ''; else home(); }; }
function wireLines(s, review = false) {
  on('.line', b => { const i = +b.dataset.i; if (review) { halt(); looping = false; selected = i; drawReview(s); single(s, i); } else single(s, i); });
  on('.entap', b => { const i = +b.dataset.en; showEn.has(i) ? showEn.delete(i) : showEn.add(i); const li = b.parentElement; li.outerHTML = lineHtml(s.lines[i], i); wireLines(s, review); });
}
function redrawLines(s) {
  const ol = $app.querySelector('.lines'); if (ol) { ol.outerHTML = lines(s); wireLines(s, view === 'review'); }
}
function controls(s) {
  $('play').textContent = paused ? 'Resume' : playing ? 'Pause' : active >= 0 ? 'Replay story' : 'Play story';
  $('speed').textContent = SPEEDS[S.speed];
  $('speed').setAttribute('aria-label', `Speed ${SPEEDS[S.speed]}. Tap to change`);
}
function scene(s) {
  halt(); view = 'scene'; $app.className = 'scene'; active = -1;
  $app.innerHTML = `${header(s)}<div class="scene-controls"><button class="main" id="play">Play story</button><button id="speed" aria-label="Speed ${SPEEDS[S.speed]}. Tap to change">${SPEEDS[S.speed]}</button></div>
  <label class="assist-label" for="assist">Reading help</label><select id="assist" aria-label="Reading help">${LADDER.map((x, i) => `<option value="${i}"${S.ladder === i ? ' selected' : ''}>${x}</option>`).join('')}</select>
  <button id="quiz-me" class="quiz-link">Quiz me →</button>${lines(s)}`;
  wireBack(); wireLines(s);
  $('play').onclick = () => {
    if (paused) { paused = false; if (SITE.audio) { player.play(); controls(s); } else playStory(s, Math.max(0, active)); }
    else if (playing) { paused = true; if (SITE.audio) player.pause(); else stopAudio(); controls(s); }
    else playStory(s);
  };
  $('speed').onclick = () => { S.speed = S.speed === 'n' ? 's' : 'n'; save(); if (playing || paused) { halt(); controls(s); } else controls(s); };
  $('assist').onchange = e => { S.ladder = +e.target.value; save(); redrawLines(s); say(`Assist: ${LADDER[S.ladder]}`); };
  $('quiz-me').onclick = () => quiz(s);
}
async function playStory(s, from = 0) {
  halt(); playing = true; const id = run; controls(s);
  for (let i = from; i < s.lines.length; i++) {
    if (id !== run || view !== 'scene') return;
    mark(i); const how = await playLine(s, i, S.speed);
    if (how === 'stop' || id !== run) return;
    if (i < s.lines.length - 1) await pause(180);
  }
  if (id === run && view === 'scene') { playing = false; quiz(s); say('Story finished. Check your understanding.'); }
}
async function single(s, i) {
  halt(); mark(i); const id = run;
  await playLine(s, i, S.speed);
  if (id === run) { if (view === 'scene') controls(s); else mark(-1); }
}
let qi = 0, answers = [], selected = 0, looping = false, reps = 0, clueBusy = false, clueRun = 0;
function paintClue(s, i) {
  clueBusy = i >= 0; const b = $('clue'), n = $('clue-line'); if (!b) return;
  b.textContent = clueBusy ? '♪ Playing…' : '▶ Hear story line'; b.setAttribute('aria-pressed', clueBusy);
  const l = clueBusy ? s.lines[i] : null, noVoice = clueBusy && !SITE.audio && !('speechSynthesis' in window);
  n.textContent = noVoice ? 'This browser can’t speak Mandarin, so there is no sound here.' : !l ? '' : S.ladder === 2 ? `♪ Line ${i + 1}` : S.ladder === 0 ? `${l.py} · ${l.hz}` : l.hz;
  n.hidden = !n.textContent;
}
function quiz(s) { halt(); view = 'quiz'; qi = 0; answers = []; drawQuiz(s); }
function drawQuiz(s) {
  const g = s.gist[qi], answer = answers[qi], picked = answer !== undefined;
  $app.className = 'quiz-view';
  $app.innerHTML = `${header(s)}<section class="card quiz-card"><p class="eyebrow">Question ${qi + 1} of ${s.gist.length}</p><div class="bar"><i style="width:${100 * qi / s.gist.length}%"></i></div>
  <h1>${esc(g.q)}</h1><div class="q">${g.a.map((a, ai) => `<button data-a="${ai}" class="${picked ? ai === g.ok ? 'right' : ai === answer ? 'wrong' : '' : ''}"${picked ? ' disabled' : ''}>${esc(a)}</button>`).join('')}</div>
  ${picked ? `<p id="feedback" class="feedback ${answer === g.ok ? 'correct' : 'incorrect'}" role="status">${answer === g.ok ? '✓ Right!' : `Not quite. Answer: ${esc(g.a[g.ok])}`}</p>` : ''}
  <button id="clue" aria-pressed="${clueBusy}">${clueBusy ? '♪ Playing…' : '▶ Hear story line'}</button><p id="clue-line" class="small" role="status" hidden></p><button class="main" id="next"${picked ? '' : ' disabled'}>${qi === s.gist.length - 1 ? 'See results' : 'Next question →'}</button></section>`;
  wireBack(); on('[data-a]', b => { answers[qi] = +b.dataset.a; drawQuiz(s); });
  $('clue').onclick = () => {
    const was = clueBusy; stopAudio(); const id = ++clueRun;
    if (was) { paintClue(s, -1); return; }
    const i = Math.min(s.lines.length - 1, Math.floor(qi * s.lines.length / s.gist.length));
    paintClue(s, i);
    playLine(s, i, S.speed).then(() => { if (id === clueRun) paintClue(s, -1); });
  };
  if (clueBusy) paintClue(s, Math.min(s.lines.length - 1, Math.floor(qi * s.lines.length / s.gist.length)));
  $('next').onclick = () => { stopAudio(); if (++qi < s.gist.length) drawQuiz(s); else complete(s); };
}
const allWords = s => [...s.words, ...s.bonus.filter(b => !s.words.some(w => w.hz === b.hz))];
function complete(s) {
  halt(); view = 'complete';
  const score = s.gist.filter((g, i) => answers[i] === g.ok).length, r = rec(s.id);
  r.gist = [Math.max(score, r.gist ? r.gist[0] : 0), s.gist.length]; r.done = Shared.day(); save(); Shared.done(GAME);
  drawComplete(s, score); say(`${score} of ${s.gist.length} right. Round complete.`);
}
function drawComplete(s, score) {
  view = 'complete'; $app.className = 'complete-view';
  const saved = (S.stories[s.id] || {}).word, next = STORIES[(STORIES.indexOf(s) + 1) % STORIES.length];
  $app.innerHTML = `${header(s)}<section class="card result"><p class="eyebrow">Round complete</p><h1 id="score">${score} / ${s.gist.length}</h1><p>Nice listening. Keep one tricky word for later.</p>
  <div class="words">${allWords(s).map(w => `<button data-word="${esc(w.hz)}" aria-pressed="${saved === w.hz}"${saved ? ' disabled' : ''}><span lang="zh-CN">${esc(w.hz)}</span> ${esc(w.py)}<small>${esc(w.en)}</small></button>`).join('')}</div>
  ${saved ? `<p class="note" id="word-saved">Saved ${esc(saved)} to missed words.</p>` : ''}
  <button class="main" id="next-story">Next story →</button><button id="review">Review & loop lines</button></section>`;
  wireBack(); on('[data-word]', b => { const w = allWords(s).find(x => x.hz === b.dataset.word); if (!w || saved) return; Shared.note(GAME, w, false); rec(s.id).word = w.hz; save(); drawComplete(s, score); say(`${w.hz} saved to missed words.`); });
  $('next-story').onclick = () => { location.hash = next.id; };
  $('review').onclick = () => review(s, score);
}
function review(s, score) {
  halt(); view = 'review'; looping = false; selected = 0; reps = 0; drawReview(s, score);
}
function drawReview(s, score) {
  view = 'review'; $app.className = 'review-view';
  $app.innerHTML = `${header(s)}<div class="review-tools"><button id="result-back">← Results</button><button id="loop" aria-pressed="${looping}">${looping ? 'Stop loop' : `Loop line ${selected + 1}`}</button><span id="count">${reps} reps</span></div><p class="small">Tap a line to select it. Tap EN for a translation or grammar note.</p>${lines(s)}`;
  wireBack(); wireLines(s, true);
  $('result-back').onclick = () => { halt(); looping = false; drawComplete(s, score === undefined ? s.gist.filter((g, i) => answers[i] === g.ok).length : score); };
  $('loop').onclick = () => { if (looping) { halt(); looping = false; drawReview(s, score); } else startLoop(s, score); };
  $app.querySelectorAll('.line').forEach(el => el.classList.toggle('in', +el.dataset.i === selected));
}
async function startLoop(s, score) {
  halt(); looping = true; reps = 0; const id = run, line = selected; drawReview(s, score);
  while (id === run && looping && view === 'review') {
    mark(line); const how = await playLine(s, line, S.speed);
    if (how === 'stop' || id !== run) return;
    reps++; rec(s.id).reps++; save();
    if ($('count')) $('count').textContent = `${reps} reps`;
    await pause(450);
  }
}
function route() {
  halt(); showEn = new Set(); story = byId[decodeURIComponent(location.hash.slice(1))] || null;
  if (!story) { document.title = 'Graded Stories'; home(); scrollTo(0, 0); return; }
  document.title = `${story.title}, Graded Stories`; scene(story); scrollTo(0, 0);
}
async function copy() {
  const d = new Date(), iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, box = $('copied');
  const done = STORIES.filter(s => isDone(s.id));
  const text = `### ${iso}: Graded Stories\n- Done: ${done.length}/30 (${done.map(s => `${s.n} ${s.title} ${S.stories[s.id].gist.join('/')}`).join('; ')})\n- Shadowing reps: ${Object.values(S.stories).reduce((t, r) => t + r.reps, 0)}\n- Saved words: ${done.map(s => S.stories[s.id].word).filter(Boolean).join(', ') || 'none'}`;
  try { await navigator.clipboard.writeText(text); box.innerHTML = '<p class="note">Copied. Paste it into your practice log.</p>'; }
  catch (e) { box.innerHTML = '<p class="note">Copying was blocked. Select the text below instead.</p><textarea rows="5" readonly></textarea>'; const a = box.querySelector('textarea'); a.value = text; a.focus(); a.select(); }
}
addEventListener('hashchange', route);
addEventListener('storage', e => { if (e.key === KEY) { load(); if (view === 'home') home(); } });
load(); route();
}
