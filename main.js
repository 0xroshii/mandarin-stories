{
const $ = id => document.getElementById(id), $app = $('app'), player = $('player');
const LANG = Shared.LANG;
const PACK = LANG === 'zh-CN' ? null : (typeof PACKS !== 'undefined' && PACKS[LANG]) || null;
const DATA_STORIES = PACK ? PACK.STORIES : STORIES;
const DATA_LEVELS = PACK ? PACK.LEVELS : LEVELS;
const DATA_CAST = PACK ? PACK.CAST : CAST;
const AUDIO_BASE = SITE.audio ? (PACK ? `${SITE.audio}${PACK.audioSubdir}` : SITE.audio) : '';
const LANG_NAME = PACK ? PACK.name : 'Mandarin';
const KEY = Shared.key('mandarin-stories.v1'), GAME = 'mandarin-stories';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const byId = Object.fromEntries(DATA_STORIES.map(s => [s.id, s]));
const LADDER = PACK ? PACK.ladder : ['Pinyin + Hanzi', 'Hanzi only', 'Ears only'];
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
function pickVoice() {
  try {
    const vs = speechSynthesis.getVoices();
    if (LANG === 'zh-CN') {
      voice = vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang) && !/HK|TW/i.test(v.lang)) || null;
    } else {
      const short = LANG.split('-')[0];
      const exact = new RegExp(`^${LANG.replace('-', '[-_]')}$`, 'i');
      const pref = new RegExp(`^${short}([-_]|$)`, 'i');
      voice = vs.find(v => exact.test(v.lang)) || vs.find(v => pref.test(v.lang)) || null;
    }
  } catch (e) {}
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
const hush = () => { try { if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); } catch (e) {} };
const clip = (s, i, speed) => `${AUDIO_BASE}${s.id}/${String(i + 1).padStart(2, '0')}-${speed}.mp3`;
let run = 0, finish = null, guard = 0;
function stopAudio() { run++; const f = finish; finish = null; clearTimeout(guard); player.onended = player.onerror = null; try { player.pause(); } catch (e) {} hush(); if (f) f('stop'); }
function speak(text, speed, done) {
  const hz = text.replace(/[A-Za-z]+/g, '').replace(/\s/g, '');
  const ms = LANG === 'zh-CN'
    ? Math.max(1200, hz.length * (speed === 's' ? 420 : 300))
    : Math.max(1200, Math.min(12000, Math.ceil(text.replace(/\s+/g, '').length / 3) * (speed === 's' ? 420 : 300)));
  const g = guard = setTimeout(() => done('voice'), ms + 800);
  if (!('speechSynthesis' in window)) return;
  if (!voice) pickVoice();
  const u = new SpeechSynthesisUtterance(text); u.lang = LANG; if (voice) u.voice = voice; u.rate = speed === 's' ? .65 : .9;
  u.onend = u.onerror = () => { clearTimeout(g); done('voice'); }; speechSynthesis.speak(u);
}
function playLine(s, i, speed) {
  return new Promise(resolve => {
    let over = false, fell = false;
    const end = how => { if (over) return; over = true; clearTimeout(guard); player.onended = player.onerror = null; if (finish === end) finish = null; resolve(how); };
    const fallback = () => { if (over || fell) return; fell = true; player.onended = player.onerror = null; speak(s.lines[i].hz, speed, end); };
    finish = end;
    if (!AUDIO_BASE) { speak(s.lines[i].hz, speed, end); return; }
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
const PORTRAITS = {
  R: 'roshi', N: 'roshi', M: 'xiaomei', B: 'shopkeeper', G: 'wang',
  K: 'customer', L: 'teacher', D: 'driver', W: 'server'
};
const COVERS = ['street', 'delivery', 'desk', 'shenzhen', 'hawaii'];
// Pick neutral settings where the location or activity is a quiz answer.
const SCENES = {
  'hello-xiaomei': 'cafe', 'water-and-beer': 'cafe', 'cute-cats': 'apartment',
  'how-much': 'street', 'taxi-slowly': 'street', 'ice-cream-day': 'cafe',
  'first-delivery': 'delivery', 'can-you-drive': 'delivery', 'movie-time': 'street',
  'what-are-you-doing': 'street', 'a-bit-expensive': 'street', 'on-the-road': 'delivery',
  'no-more-coke': 'gym', 'been-to-hawaii': 'hawaii', 'day-trade': 'desk',
  'cafe-de': 'cafe', 'compare-gym': 'gym', 'three-months': 'desk',
  'dinner-ba': 'apartment', 'early-late': 'delivery', 'lost-cat-wechat': 'street',
  'shenzhen-motors': 'shenzhen', 'supplier-voice': 'shenzhen', 'phone-broken': 'shenzhen',
  'rainy-rush': 'delivery', 'one-word-a-day': 'desk', 'coffee-and-charts': 'cafe',
  'beach-plan': 'cafe', 'if-i-go-to-china': 'desk', 'roshi-day': 'desk'
};
const ACTIVE_SCENES = PACK ? PACK.SCENES : SCENES;
const book = `<svg viewBox="0 0 32 32" aria-hidden="true" class="book" fill="currentColor">
  <path d="M1 7Q9 5 15 10V28Q9 24 1 26ZM31 7Q23 5 17 10V28Q23 24 31 26Z"/>
  <path fill="#efac43" d="M21 5h6v14l-3-3-3 3z"/></svg>`;
// One ink seal per level: cup, scooter, notebook, chip, sunrise.
const SEALS = [
  '<path d="M12 22h20v4a10 10 0 0 1-20 0zM32 23h2a4 4 0 0 1 0 8h-3M12 37h23M19 18c3-3-3-4 0-7m7 7c3-3-3-4 0-7"/>',
  '<circle cx="14" cy="32" r="4"/><circle cx="34" cy="32" r="4"/><path d="M10 26q3-7 11-5l3 9h3l5-7M27 14h4l3 14M11 18h10v-6H11z"/>',
  '<rect x="15" y="11" width="20" height="26" rx="3"/><path d="M12 17h6m-6 7h6m-6 7h6m3-7 3 3 6-7"/>',
  '<rect x="15" y="15" width="18" height="18" rx="3"/><path d="M20 11v4m8-4v4m-8 18v4m8-4v4M11 20h4m-4 8h4m18-8h4m-4 8h4M21 21h6v6h-6z"/>',
  '<path d="M10 27h28M16 27a8 8 0 0 1 16 0m-8-15v3m-9 0 2 3m16-3-2 3M14 32q3-2 6 0t6 0 6 0"/>'
];
function stamp(level) {
  return `<svg class="stamp" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="22"/>${SEALS[level - 1]}</svg>`;
}
function portrait(key) {
  return `<img class="portrait" alt="" src="${ART[PORTRAITS[key]]}">`;
}
function panorama(name) {
  return `<img class="panorama ${name}" alt="" src="${ART[name]}">`;
}
function feature(s, started) {
  const cast = [...new Set(s.lines.map(l => l.speaker === 'N' ? 'R' : l.speaker))];
  return `<section class="feature">
    <div class="painting">${panorama(ACTIVE_SCENES[s.id])}<div class="cast">${cast.slice(0, 2).map(portrait).join('')}</div></div>
    <div class="caption">
      <p class="kicker">Level ${s.level} · Story ${s.n} · ${s.lines.length} lines</p>
      <h2 lang="${LANG}">${esc(s.title)}</h2><p>${esc(s.en)}</p>
      <button class="main" id="listen">${started ? 'Continue' : 'Start'} listening</button>
    </div>
  </section>`;
}
function chapter(l) {
  const group = DATA_STORIES.filter(s => s.level === l.n);
  const count = group.filter(s => isDone(s.id)).length;
  return `<section class="chapter" data-level="${l.n}">
    <div class="cover">${panorama(COVERS[l.n - 1])}
      <div><p class="kicker">Level ${l.n}</p><h2>${esc(l.name)}</h2></div>
      <span class="tally">${count === group.length ? stamp(l.n) : ''}${count} / ${group.length}</span>
    </div>
    ${group.map(s => {
      const gist = S.stories[s.id]?.gist;
      return `<button class="story" data-go="${s.id}">
        <i>${s.n}</i><span><b lang="${LANG}">${esc(s.title)}</b><small>${esc(s.en)} · ${s.lines.length} lines</small></span>
        ${gist ? `<em class="done">${stamp(l.n)}${gist[0]}/${gist[1]}</em>` : ''}
      </button>`;
    }).join('')}
  </section>`;
}
function home() {
  view = 'home'; $app.className = 'library';
  const done = DATA_STORIES.filter(s => isDone(s.id)), next = DATA_STORIES.find(s => !isDone(s.id));
  const backHref = SITE.back ? (LANG !== 'zh-CN' ? `${SITE.back}?lang=${LANG}` : SITE.back) : '';
  const back = backHref ? `<a href="${backHref}" aria-label="All games" title="All games">‹</a>` : book;
  $app.innerHTML = `<header class="sheet">${back}<h1>Graded Stories</h1>
    <span class="progress"><b id="done-count">${done.length}</b> / ${DATA_STORIES.length}<span class="assist-label"> stories complete</span></span></header>
  ${canSave ? '' : '<p class="note">This browser is not saving progress.</p>'}
  ${next ? feature(next, done.length) : `<p class="note">All ${DATA_STORIES.length} stories complete. Pick one to replay.</p>`}
  ${DATA_LEVELS.map(chapter).join('')}
  ${done.length ? '<button id="copy">Copy my progress</button><div id="copied"></div>' : ''}`;
  on('[data-go]', b => { location.hash = b.dataset.go; });
  // Enter the reader and start audio in this same tap, including on iOS.
  if (next) $('listen').onclick = () => {
    location.hash = next.id;
    route();
    playStory(next);
  };
  const c = $('copy'); if (c) c.onclick = copy;
}

function header(s) { return `<div class="top"><button id="back" aria-label="Back to Stories">‹ Stories</button><span><b lang="${LANG}">${esc(s.title)}</b><small>Level ${s.level} · Story ${s.n}</small></span></div>`; }
function lineHtml(l, i, list) {
  const key = l.speaker;
  const first = !i || list[i - 1].speaker !== key;
  const avatar = first && S.ladder !== 2 ? `<span class="avatar">${portrait(key)}${key === 'N' ? book : ''}</span>` : '';
  const text = S.ladder === 2 ? `<span class="blind">♪ <span class="small">Line ${i + 1} · tap to hear</span></span>` : `${S.ladder === 0 ? `<span class="py">${esc(l.py)}</span>` : ''}<span class="hz" lang="${LANG}">${esc(l.hz)}</span>`;
  return `<li data-speaker="${key}"><button class="line${active === i ? ' on' : ''}" data-i="${i}" aria-label="Play line ${i + 1}"><span class="who">${avatar}${esc(DATA_CAST[key].name)}</span>${text}${showEn.has(i) ? `<span class="en">${esc(l.en)}</span>${l.note ? `<span class="why">${esc(l.note)}</span>` : ''}` : ''}</button><button class="entap" data-en="${i}" aria-pressed="${showEn.has(i)}" aria-label="English for line ${i + 1}">EN</button></li>`;
}
function lines(s) { return `<ol class="lines">${s.lines.map(lineHtml).join('')}</ol>`; }
function wireBack() { $('back').onclick = () => { if (location.hash) location.hash = ''; else home(); }; }
function wireLines(s, review = false) {
  on('.line', b => { const i = +b.dataset.i; if (review) { halt(); looping = false; selected = i; drawReview(s); single(s, i); } else single(s, i); });
  on('.entap', b => { const i = +b.dataset.en; showEn.has(i) ? showEn.delete(i) : showEn.add(i); const li = b.parentElement; li.outerHTML = lineHtml(s.lines[i], i, s.lines); wireLines(s, review); });
}
function redrawLines(s) {
  const ol = $app.querySelector('.lines'); if (ol) { ol.outerHTML = lines(s); wireLines(s, view === 'review'); }
}
function controls(s) {
  $('play').textContent = paused ? 'Resume' : playing ? 'Pause' : active >= 0 ? 'Replay story' : 'Play story';
  $('play').dataset.state = playing && !paused ? 'playing' : 'idle';
  $('speed').textContent = SPEEDS[S.speed];
  $('speed').setAttribute('aria-label', `Speed ${SPEEDS[S.speed]}. Tap to change`);
}
function scene(s) {
  halt(); view = 'scene'; $app.className = 'scene'; active = -1;
  $app.innerHTML = `${header(s)}
  <div class="banner"${S.ladder === 2 ? ' hidden' : ''}>${panorama(ACTIVE_SCENES[s.id])}</div>
  <div class="deck"><div class="scene-controls"><button class="main" id="play">Play story</button><button id="speed" aria-label="Speed ${SPEEDS[S.speed]}. Tap to change">${SPEEDS[S.speed]}</button></div>
  <div class="scene-controls"><label class="assist-label" for="assist">Reading help</label><select id="assist" aria-label="Reading help">${LADDER.map((x, i) => `<option value="${i}"${S.ladder === i ? ' selected' : ''}>${x}</option>`).join('')}</select>
  <button id="quiz-me" class="quiz-link">Quiz me →</button></div></div>${lines(s)}`;
  wireBack(); wireLines(s);
  $('play').onclick = () => {
    if (paused) { paused = false; if (AUDIO_BASE) { player.play(); controls(s); } else playStory(s, Math.max(0, active)); }
    else if (playing) { paused = true; if (AUDIO_BASE) player.pause(); else stopAudio(); controls(s); }
    else playStory(s);
  };
  $('speed').onclick = () => { S.speed = S.speed === 'n' ? 's' : 'n'; save(); if (playing || paused) { halt(); controls(s); } else controls(s); };
  $('assist').onchange = e => { S.ladder = +e.target.value; save(); $app.querySelector('.banner').hidden = S.ladder === 2; redrawLines(s); say(`Assist: ${LADDER[S.ladder]}`); };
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
  const l = clueBusy ? s.lines[i] : null, noVoice = clueBusy && !AUDIO_BASE && !('speechSynthesis' in window);
  n.textContent = noVoice ? `This browser can’t speak ${LANG_NAME}, so there is no sound here.` : !l ? '' : S.ladder === 2 ? `♪ Line ${i + 1}` : S.ladder === 0 ? `${l.py} · ${l.hz}` : l.hz;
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
  const saved = (S.stories[s.id] || {}).word, next = DATA_STORIES[(DATA_STORIES.indexOf(s) + 1) % DATA_STORIES.length];
  $app.innerHTML = `${header(s)}<section class="card result"><div class="award"><div><p class="eyebrow">Round complete</p><h1 id="score">${score} / ${s.gist.length}</h1></div>${stamp(s.level)}</div><p>Nice listening. Keep one tricky word for later.</p>
  <div class="words">${allWords(s).map(w => `<button data-word="${esc(w.hz)}" aria-pressed="${saved === w.hz}"${saved ? ' disabled' : ''}><span lang="${LANG}">${esc(w.hz)}</span> ${esc(w.py)}<small>${esc(w.en)}</small></button>`).join('')}</div>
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
  const done = DATA_STORIES.filter(s => isDone(s.id));
  const text = `### ${iso}: Graded Stories\n- Done: ${done.length}/${DATA_STORIES.length} (${done.map(s => `${s.n} ${s.title} ${S.stories[s.id].gist.join('/')}`).join('; ')})\n- Shadowing reps: ${Object.values(S.stories).reduce((t, r) => t + r.reps, 0)}\n- Saved words: ${done.map(s => S.stories[s.id].word).filter(Boolean).join(', ') || 'none'}`;
  try { await navigator.clipboard.writeText(text); box.innerHTML = '<p class="note">Copied. Paste it into your practice log.</p>'; }
  catch (e) { box.innerHTML = '<p class="note">Copying was blocked. Select the text below instead.</p><textarea rows="5" readonly></textarea>'; const a = box.querySelector('textarea'); a.value = text; a.focus(); a.select(); }
}
addEventListener('hashchange', () => {
  // The hero already routed synchronously. Don't restart its first line.
  if (view === 'scene' && location.hash === '#' + story.id) return;
  route();
});
addEventListener('storage', e => { if (e.key === KEY) { load(); if (view === 'home') home(); } });
load(); route();
}
