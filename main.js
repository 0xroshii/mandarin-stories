{
const $ = id => document.getElementById(id), $app = $('app'), $looper = $('looper'), player = $('player');
const KEY = 'mandarin-stories.v1', GAME = 'mandarin-stories';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const byId = Object.fromEntries(STORIES.map(s => [s.id, s]));
const LADDER = ['Pinyin + Hanzi', 'Hanzi only', 'Ears only'];
const SPEEDS = { s: '0.75×', n: '1.0×' };
const say = msg => { $('live').textContent = msg; };

/* ---------- saving ---------- */
let S = { ladder: 0, target: 8, ramp: false, speed: 'n', stories: {} }, canSave = true;
function load() {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || '{}') || {};
    if ([0, 1, 2].includes(o.ladder)) S.ladder = o.ladder;
    if (Number.isInteger(o.target) && o.target >= 1 && o.target <= 50) S.target = o.target;
    S.ramp = o.ramp === true; if (o.speed in SPEEDS) S.speed = o.speed;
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

/* ---------- audio: one clip per sentence, browser voice when a clip is missing ---------- */
let voice = null;
function pickVoice() { try { const vs = speechSynthesis.getVoices(); voice = vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang) && !/HK|TW/i.test(v.lang)) || null; } catch (e) {} }
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
const hush = () => { try { speechSynthesis.cancel(); } catch (e) {} };
const clip = (s, i, speed) => `${SITE.audio}${s.id}/${String(i + 1).padStart(2, '0')}-${speed}.mp3`;
let run = 0, finish = null, guard = 0;
function stopAudio() { run++; const f = finish; finish = null; clearTimeout(guard); player.onended = player.onerror = null; try { player.pause(); } catch (e) {} hush(); if (f) f('stop'); }
function speak(text, speed, done) {
  // Browser voice. Its end event is unreliable on some phones, so a timer also ends the line.
  const hz = text.replace(/[A-Za-z]+/g, '').replace(/\s/g, ''), ms = Math.max(1200, hz.length * (speed === 's' ? 420 : 300));
  guard = setTimeout(() => done('voice'), ms + 800);
  if (!('speechSynthesis' in window)) return;
  hush(); const u = new SpeechSynthesisUtterance(text); u.lang = 'zh-CN'; if (voice) u.voice = voice; u.rate = speed === 's' ? .65 : .9;
  u.onend = () => { clearTimeout(guard); done('voice'); }; speechSynthesis.speak(u);
}
function playLine(s, i, speed) {
  return new Promise(resolve => {
    let over = false, fell = false;
    const end = how => { if (over) return; over = true; clearTimeout(guard); player.onended = player.onerror = null; if (finish === end) finish = null; resolve(how); };
    // a missing clip can report twice (error event and a rejected play()), so fall back once
    const fallback = () => { if (over || fell) return; fell = true; player.onended = player.onerror = null; speak(s.lines[i].hz, speed, end); };
    finish = end;
    player.onended = () => end('audio');
    player.onerror = fallback;
    player.src = clip(s, i, speed); player.dataset.line = i;
    const p = player.play(); if (p && p.catch) p.catch(e => { if (e && e.name !== 'AbortError') fallback(); });
  });
}
const pause = ms => new Promise(r => setTimeout(r, ms));
// Plays lines a..b once. Returns false if something else started or stop was pressed.
async function playRange(s, a, b, speed, id) {
  for (let i = a; i <= b; i++) {
    if (id !== run) return false;
    mark(i); const how = await playLine(s, i, speed);
    if (how === 'stop' || id !== run) return false;
    if (i < b) await pause(180);
  }
  return id === run;
}
function mark(i) { $app.querySelectorAll('.line').forEach(el => el.classList.toggle('on', +el.dataset.i === i)); const el = $app.querySelector(`.line[data-i="${i}"]`); if (el && el.scrollIntoView && view === 'study') el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }

/* ---------- views ---------- */
let story = null, view = 'home', showEn = new Set(), enAll = false, sel = { a: 0, b: 0 }, pickB = false, looping = false, reps = 0, answers = [], checked = false, word = null, gistStart = 0, tick = 0;
const on = (sel, fn) => $app.querySelectorAll(sel).forEach(b => b.onclick = e => fn(b, e));

function home() {
  view = 'home'; $app.className = ''; $looper.hidden = true;
  const done = STORIES.filter(s => isDone(s.id)), next = STORIES.find(s => !isDone(s.id));
  const totalReps = Object.values(S.stories).reduce((t, r) => t + r.reps, 0);
  const gs = done.map(s => S.stories[s.id].gist), pct = gs.length ? Math.round(100 * gs.reduce((t, g) => t + g[0], 0) / gs.reduce((t, g) => t + g[1], 0)) : 0;
  $app.innerHTML = `${SITE.back ? `<a href="${SITE.back}">All games</a>` : ''}
  <section class="sheet"><b id="done-count">${done.length}</b><h1>Graded Stories</h1><p>${done.length ? `of 30 done · ${totalReps} shadowing reps · gist ${pct}%` : '30 short stories in five levels. Listen once for the gist, then shadow.'}</p></section>
  ${canSave ? '' : '<p class="note">This browser is not saving progress. Private browsing can cause that.</p>'}
  ${next ? `<button class="main" data-go="${next.id}">${done.length ? 'Next' : 'Start'}: ${next.n}. ${esc(next.title)}</button>` : '<p class="note">All 30 stories done. Keep shadowing your favourites.</p>'}
  ${LEVELS.map(l => `<section class="card" data-level="${l.n}"><h3>Level ${l.n} · ${esc(l.name)}</h3><p class="soft">${esc(l.focus)}</p>
    ${STORIES.filter(s => s.level === l.n).map(s => { const r = S.stories[s.id];
      return `<button class="story" data-go="${s.id}"><i>${s.n}</i><span>${esc(s.title)}<small>${esc(s.en)} · ${s.lines.length} lines</small></span>${r && r.gist ? `<em class="done">${r.gist[0]}/${r.gist[1]}</em>` : r && r.reps ? `<em>${r.reps} reps</em>` : ''}</button>`; }).join('')}</section>`).join('')}
  ${done.length ? '<button id="copy">Copy my progress</button><div id="copied"></div>' : ''}`;
  on('[data-go]', b => { location.hash = b.dataset.go; });
  const c = $('copy'); if (c) c.onclick = copy;
}

function ladder() {
  return `<div class="seg" role="group" aria-label="Assist level">${LADDER.map((t, i) => `<button data-ladder="${i}" aria-pressed="${S.ladder === i}">${t}</button>`).join('')}</div>`;
}
function lineHtml(s, l, i, english) {
  const text = S.ladder === 2 ? `<span class="blind">● ● ● <span class="small">sentence ${i + 1}</span></span>` : `${S.ladder === 0 ? `<span class="py">${esc(l.py)}</span>` : ''}<span class="hz" lang="zh-CN">${esc(l.hz)}</span>`;
  const en = english && (enAll || showEn.has(i));
  return `<li><button class="line" data-i="${i}"><span class="who">${esc(CAST[l.speaker].name)}</span>${text}${en ? `<span class="en">${esc(l.en)}</span>${l.note ? `<span class="why">${esc(l.note)}</span>` : ''}` : ''}</button>${english ? `<button class="entap" data-en="${i}" aria-pressed="${en}" aria-label="English for sentence ${i + 1}">EN</button>` : ''}</li>`;
}
function head(s) {
  return `<div class="top"><button id="back">Stories</button><b>Level ${s.level} · ${s.n} of 30</b></div>
  <h1 lang="zh-CN">${esc(s.title)}</h1><p class="soft">${esc(s.en)} · ${esc(s.focus)}</p>${ladder()}`;
}
function wire(s, redraw) {
  $('back').onclick = () => { location.hash = ''; };
  on('[data-ladder]', b => { S.ladder = +b.dataset.ladder; save(); redraw(); say(`Assist: ${LADDER[S.ladder]}`); });
}
const allWords = s => [...s.words, ...s.bonus.filter(b => !s.words.some(w => w.hz === b.hz))];

function intro(s) {
  view = 'intro'; $app.className = ''; $looper.hidden = true; stopAudio();
  $app.innerHTML = `${head(s)}
  <section class="card"><h2>Timed 1-pass gist</h2><p>Hear the whole story once. No pausing, no replay, no English. Then answer ${s.gist.length} quick questions.</p>
  <p class="soft">${s.lines.length} sentences · about ${Math.round(s.lines.reduce((t, l) => t + l.hz.length, 0) * .3 + s.lines.length * .5)} seconds</p>
  <button class="main" id="gist-start">Start the gist pass</button>
  <button id="gist-skip">Skip to study</button></section>
  ${s.bonus.length ? `<section class="card"><h3>Glossed bonus words</h3>${s.bonus.map(b => `<p><b lang="zh-CN">${esc(b.hz)}</b> ${esc(b.py)} · <span class="soft">${esc(b.en)}</span></p>`).join('')}</section>` : ''}`;
  wire(s, () => intro(s));
  $('gist-start').onclick = () => gistPlay(s);
  $('gist-skip').onclick = () => study(s);
}

async function gistPlay(s) {
  view = 'gist'; stopAudio(); const id = run; gistStart = Date.now();
  $app.innerHTML = `${head(s)}<section class="card" id="gist"><h2>Listening once</h2><p class="soft">No pausing. Catch the gist, not every word.</p>
    <div class="timer" id="clock">0:00</div><div class="bar"><i id="prog"></i></div><p class="small" id="where">Sentence 1 of ${s.lines.length}</p>
    <button id="gist-quit">Stop and go back</button></section><ol class="lines">${s.lines.map((l, i) => lineHtml(s, l, i, false)).join('')}</ol>`;
  wire(s, () => { if (view === 'gist') $app.querySelectorAll('.lines').forEach(ol => { ol.innerHTML = s.lines.map((l, i) => lineHtml(s, l, i, false)).join(''); }); });
  on('.line', () => {}); // lines are not tappable during the pass
  $('gist-quit').onclick = () => intro(s);
  clearInterval(tick);
  tick = setInterval(() => { const c = $('clock'), t = Math.floor((Date.now() - gistStart) / 1000); if (c) c.textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; else clearInterval(tick); }, 250);
  for (let i = 0; i < s.lines.length; i++) {
    if (id !== run) return;
    const p = $('prog'), w = $('where'); if (p) p.style.width = `${100 * i / s.lines.length}%`; if (w) w.textContent = `Sentence ${i + 1} of ${s.lines.length}`;
    mark(i); const how = await playLine(s, i, 'n'); if (how === 'stop' || id !== run) return;
    await pause(250);
  }
  clearInterval(tick); if (id === run && view === 'gist') quiz(s, Math.round((Date.now() - gistStart) / 1000));
}

function quiz(s, secs) {
  view = 'quiz'; answers = s.gist.map(() => -1); checked = false; word = null;
  const draw = () => {
    const right = s.gist.filter((g, i) => answers[i] === g.ok).length;
    $app.innerHTML = `${head(s)}<section class="card"><h2>Gist check</h2><p class="soft">${secs ? `One pass took ${secs} seconds. ` : ''}Answer from what you caught.</p>
    ${s.gist.map((g, qi) => `<div class="q" data-q="${qi}"><p>${qi + 1}. ${esc(g.q)}</p>${g.a.map((a, ai) => `<button data-a="${ai}" aria-pressed="${answers[qi] === ai}" class="${checked ? (ai === g.ok ? 'right' : answers[qi] === ai ? 'wrong' : '') : ''}"${checked ? ' disabled' : ''}>${esc(a)}</button>`).join('')}</div>`).join('')}
    ${checked ? `<p class="note" id="score">${right} of ${s.gist.length} right. English is unlocked.</p>` : `<button class="main" id="check"${answers.includes(-1) ? ' disabled' : ''}>Check answers</button>`}</section>
    ${checked ? backfill(s) : ''}`;
    wire(s, draw);
    on('.q button[data-a]', b => { answers[+b.closest('.q').dataset.q] = +b.dataset.a; draw(); });
    const c = $('check'); if (c) c.onclick = () => {
      checked = true; const r = rec(s.id); n = s.gist.filter((g, i) => answers[i] === g.ok).length; r.gist = [Math.max(n, r.gist ? r.gist[0] : 0), s.gist.length]; r.done = Shared.day(); save();
      Shared.done(GAME); draw(); say(`${n} of ${s.gist.length} right.`);
    };
    on('[data-word]', b => { word = b.dataset.word; draw(); });
    const sv = $('save-word'); if (sv) sv.onclick = () => {
      const w = allWords(s).find(x => x.hz === word); if (!w) return;
      Shared.note(GAME, w, false); rec(s.id).word = w.hz; save(); draw(); say(`${w.hz} saved to your missed words.`);
    };
    const st = $('study'); if (st) st.onclick = () => study(s);
  };
  draw();
}
function backfill(s) {
  const saved = (S.stories[s.id] || {}).word;
  return `<section class="card" id="backfill"><h2>1-word backfill</h2><p class="soft">Pick the one gap word you want to keep from this story. It goes to your shared missed words, so the other Mandarin games bring it back.</p>
  <div class="words">${allWords(s).map(w => `<button data-word="${esc(w.hz)}" aria-pressed="${(saved || word) === w.hz}"${saved ? ' disabled' : ''}><span lang="zh-CN">${esc(w.hz)}</span> ${esc(w.py)}<small>${esc(w.en)}</small></button>`).join('')}</div>
  ${saved ? `<p class="note" id="word-saved">Saved: ${esc(saved)}. One word per story is enough.</p>` : `<button id="save-word"${word ? '' : ' disabled'}>Save this word</button>`}
  <button class="main" id="study">Open study and shadowing</button></section>`;
}

function study(s) {
  view = 'study'; stopAudio(); clearInterval(tick); $app.className = 'study'; looping = false; reps = 0; pickB = false;
  if (sel.a >= s.lines.length || sel.b >= s.lines.length) sel = { a: 0, b: 0 };
  const unlocked = isDone(s.id);
  $app.innerHTML = `${head(s)}
  ${unlocked ? `<div class="row"><button id="en-all" aria-pressed="${enAll}">${enAll ? 'Hide all English' : 'Show all English'}</button><button id="to-gist">Redo the gist</button></div>` : `<p class="note">English stays hidden until you do the gist pass. Tap EN beside a line to peek.</p><button id="to-gist">Do the gist pass</button>`}
  <p class="soft">Tap a sentence to loop it. Use “Set B” to loop a run of sentences.</p>
  <ol class="lines">${s.lines.map((l, i) => lineHtml(s, l, i, true)).join('')}</ol>`;
  wire(s, () => study(s));
  on('.line', b => { const i = +b.dataset.i; if (pickB) { sel = { a: Math.min(sel.a, i), b: Math.max(sel.a, i) }; pickB = false; } else sel = { a: i, b: i }; startLoop(s); });
  on('.entap', b => { const i = +b.dataset.en; showEn.has(i) ? showEn.delete(i) : showEn.add(i); redrawLine(s, i); });
  const ea = $('en-all'); if (ea) ea.onclick = () => { enAll = !enAll; study(s); };
  const tg = $('to-gist'); if (tg) tg.onclick = () => intro(s);
  looper(s); range();
}
function redrawLine(s, i) {
  const li = $app.querySelector(`.line[data-i="${i}"]`).parentNode, tmp = document.createElement('ol');
  tmp.innerHTML = lineHtml(s, s.lines[i], i, true); li.replaceWith(tmp.firstChild);
  const el = $app.querySelector(`.line[data-i="${i}"]`); el.onclick = () => { if (pickB) { sel = { a: Math.min(sel.a, i), b: Math.max(sel.a, i) }; pickB = false; } else sel = { a: i, b: i }; startLoop(s); };
  $app.querySelector(`[data-en="${i}"]`).onclick = () => { showEn.has(i) ? showEn.delete(i) : showEn.add(i); redrawLine(s, i); };
  range();
}
function range() { $app.querySelectorAll('.line').forEach(el => el.classList.toggle('in', +el.dataset.i >= sel.a && +el.dataset.i <= sel.b)); }

/* ---------- shadowing looper ---------- */
const speedFor = n => S.ramp ? (n < Math.ceil(S.target / 2) ? 's' : 'n') : S.speed;
function looper(s) {
  $looper.hidden = false;
  const label = sel.a === sel.b ? `Sentence ${sel.a + 1}` : `Sentences ${sel.a + 1}–${sel.b + 1}`;
  $looper.firstElementChild.innerHTML = `<div class="what"><span><b id="range">${label}</b> <span class="pill" id="now-speed">${SPEEDS[looping ? speedFor(reps) : S.ramp ? 's' : S.speed]}</span></span><span id="count" class="${reps >= S.target ? 'hit' : ''}">${reps} / ${S.target}</span></div>
  <div class="row"><button id="loop" class="${looping ? 'on main' : 'main'}" aria-pressed="${looping}">${looping ? 'Stop' : 'Loop'}</button><button id="setb" aria-pressed="${pickB}">${pickB ? 'Tap sentence B' : 'Set B'}</button><button id="playall">Play story</button></div>
  <div class="row"><div class="seg" style="grid-template-columns:1fr 1fr;flex:1 1 104px" role="group" aria-label="Speed">${Object.entries(SPEEDS).map(([k, t]) => `<button data-speed="${k}" aria-pressed="${!S.ramp && S.speed === k}"${S.ramp ? ' disabled' : ''}>${t}</button>`).join('')}</div>
  <label class="chk"><input type="checkbox" id="ramp"${S.ramp ? ' checked' : ''}>Ramp</label>
  <div class="tgt" aria-label="Target repeats"><button id="tminus" aria-label="Fewer repeats">−</button><b id="target">${S.target}</b><button id="tplus" aria-label="More repeats">+</button></div></div>`;
  $('loop').onclick = () => looping ? stopLoop(s) : startLoop(s);
  $('setb').onclick = () => { pickB = !pickB; looper(s); say(pickB ? 'Tap the last sentence of the loop.' : 'Single sentence loop.'); };
  $('playall').onclick = () => playAll(s);
  $looper.querySelectorAll('[data-speed]').forEach(b => b.onclick = () => { S.speed = b.dataset.speed; save(); looper(s); });
  $('ramp').onchange = e => { S.ramp = e.target.checked; save(); looper(s); };
  $('tminus').onclick = () => { S.target = Math.max(1, S.target - 1); save(); looper(s); };
  $('tplus').onclick = () => { S.target = Math.min(50, S.target + 1); save(); looper(s); };
}
async function startLoop(s) {
  stopAudio(); const id = run; looping = true; reps = 0; range(); looper(s);
  while (id === run && reps < S.target) {
    const ok = await playRange(s, sel.a, sel.b, speedFor(reps), id); if (!ok) return;
    reps++; rec(s.id).reps++; save();
    if (reps < S.target) { looper(s); await pause(600); }
  }
  if (id !== run) return;
  looping = false; mark(-1); looper(s); say(`Done: ${reps} repeats.`);
}
function stopLoop(s) { stopAudio(); looping = false; mark(-1); looper(s); }
async function playAll(s) {
  stopAudio(); const id = run; looping = false; looper(s);
  const ok = await playRange(s, 0, s.lines.length - 1, S.ramp ? 'n' : S.speed, id); if (ok) mark(-1);
}

/* ---------- routing ---------- */
function route() {
  stopAudio(); clearInterval(tick); showEn = new Set(); enAll = false; sel = { a: 0, b: 0 };
  story = byId[decodeURIComponent(location.hash.slice(1))] || null;
  if (!story) { document.title = 'Graded Stories'; home(); scrollTo(0, 0); return; }
  document.title = `${story.title}, Graded Stories`;
  isDone(story.id) ? study(story) : intro(story); scrollTo(0, 0);
}
async function copy() {
  const d = new Date(), iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, box = $('copied');
  const done = STORIES.filter(s => isDone(s.id));
  const text = `### ${iso}: Graded Stories\n- Done: ${done.length}/30 (${done.map(s => `${s.n} ${s.title} ${S.stories[s.id].gist.join('/')}`).join('; ')})\n- Shadowing reps: ${Object.values(S.stories).reduce((t, r) => t + r.reps, 0)}\n- Backfill words: ${done.map(s => S.stories[s.id].word).filter(Boolean).join(', ') || 'none'}`;
  try { await navigator.clipboard.writeText(text); box.innerHTML = '<p class="note">Copied. Paste it into your practice log.</p>'; }
  catch (e) { box.innerHTML = '<p class="note">Copying was blocked. Select the text below instead.</p><textarea rows="5" readonly></textarea>'; const a = box.querySelector('textarea'); a.value = text; a.focus(); a.select(); }
}
addEventListener('hashchange', route);
addEventListener('storage', e => { if (e.key === KEY) { load(); if (view === 'home') home(); } });
load(); route();
}
