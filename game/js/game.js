// Twin Atlas game logic: two paintings, seven lies, one sharp eye.
import { SCENES, W, H, pickDiffs } from './scenes.js';
import { sound } from './audio.js';

const $ = (id) => document.getElementById(id);
const leftCanvas = $('left');
const rightCanvas = $('right');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const state = {
  scene: 0,
  seed: 1,
  diffs: [],
  found: new Set(),
  misses: 0,
  hints: 3,
  score: 0,
  streak: 0,
  startedAt: 0,
  elapsed: 0,
  running: false,
  sharp: false,
  reticle: { panel: 1, x: W / 2, y: H / 2, visible: false },
  ripples: [],
  hintPulse: null,
  completed: new Set(JSON.parse(localStorage.getItem('twin-atlas-done') || '[]')),
};

function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function buildSceneTabs() {
  const nav = $('scenes');
  nav.innerHTML = '';
  SCENES.forEach((scene, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `${i + 1}. ${scene.name}${state.completed.has(i) ? '<span class="done">✓</span>' : ''}`;
    b.classList.toggle('active', i === state.scene);
    b.addEventListener('click', () => { sound.click(); startScene(i); });
    nav.appendChild(b);
  });
}

function startScene(index, seed = Math.floor(Math.random() * 1000)) {
  state.scene = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  state.seed = seed;
  state.diffs = pickDiffs(SCENES[state.scene], seed);
  state.found = new Set();
  state.misses = 0;
  state.hints = 3;
  state.score = 0;
  state.streak = 0;
  state.elapsed = 0;
  state.startedAt = performance.now();
  state.running = true;
  state.ripples = [];
  state.hintPulse = null;
  $('overlay').hidden = true;
  $('scene-name-left').textContent = SCENES[state.scene].name;
  $('scene-name-right').textContent = SCENES[state.scene].name;
  say(`Seven lies hide in ${SCENES[state.scene].name}. Click either picture where they disagree.`);
  buildSceneTabs();
  updateHud();
}

function say(text, kind = '') {
  const el = $('message');
  el.textContent = text;
  el.className = kind;
}

function updateHud() {
  const remaining = state.diffs.length - state.found.size;
  $('remaining').textContent = remaining;
  $('found').textContent = `${state.found.size} / ${state.diffs.length}`;
  $('misses').textContent = state.misses;
  $('score').textContent = state.score;
  $('hints-left').textContent = `(${state.hints})`;
  $('hint').disabled = state.hints <= 0 || !state.running;
}

function drawPanel(canvas, mutated, t) {
  const ctx = canvas.getContext('2d');
  const scene = SCENES[state.scene];
  const ids = mutated ? new Set(state.diffs.map((d) => d.id)) : new Set();
  scene.draw(ctx, ids, t);
  // found markers ring both paintings
  state.diffs.forEach((d) => {
    if (!state.found.has(d.id)) return;
    ctx.strokeStyle = '#e0a458';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,246,220,.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r + 4, 0, Math.PI * 2);
    ctx.stroke();
  });
  // hint pulse
  if (state.hintPulse && t - state.hintPulse.at < 1800) {
    const d = state.hintPulse.diff;
    const phase = ((t - state.hintPulse.at) % 600) / 600;
    ctx.strokeStyle = `rgba(224,164,88,${1 - phase})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(d.x, d.y, 18 + phase * 46, 0, Math.PI * 2);
    ctx.stroke();
  }
  // miss ripples
  state.ripples = state.ripples.filter((r) => t - r.at < 550);
  state.ripples.forEach((r) => {
    const panelIndex = mutated ? 1 : 0;
    if (r.panel !== panelIndex) return;
    const phase = (t - r.at) / 550;
    ctx.strokeStyle = `rgba(200,85,61,${1 - phase})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(r.x, r.y, 8 + phase * 26, 0, Math.PI * 2);
    ctx.stroke();
    const s = 7;
    ctx.beginPath();
    ctx.moveTo(r.x - s, r.y - s);
    ctx.lineTo(r.x + s, r.y + s);
    ctx.moveTo(r.x + s, r.y - s);
    ctx.lineTo(r.x - s, r.y + s);
    ctx.stroke();
  });
  // keyboard reticle
  const panelIndex = mutated ? 1 : 0;
  if (state.reticle.visible && state.reticle.panel === panelIndex) {
    const { x, y } = state.reticle;
    ctx.strokeStyle = '#22304a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#fff6dc';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#c8553d';
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function frame(t) {
  if (state.running) {
    state.elapsed = (t - state.startedAt) / 1000;
    $('time').textContent = fmtTime(state.elapsed);
  }
  drawPanel(leftCanvas, false, t);
  drawPanel(rightCanvas, true, t);
  requestAnimationFrame(frame);
}

function guess(x, y, panel) {
  if (!state.running) return;
  const hit = state.diffs.find(
    (d) => !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6,
  );
  if (hit) {
    state.found.add(hit.id);
    state.streak += 1;
    const gained = 100 + Math.min(state.streak - 1, 5) * 20;
    state.score += gained;
    sound.found(state.streak);
    const left = state.diffs.length - state.found.size;
    say(
      left > 0
        ? `Found — ${hit.label}. +${gained} · ${left} still hiding.`
        : `Found — ${hit.label}. That was the last lie.`,
      'good',
    );
    updateHud();
    if (left === 0) finish();
  } else {
    state.misses += 1;
    state.streak = 0;
    state.score = Math.max(0, state.score - 25);
    if (state.sharp) state.startedAt -= 5000;
    state.ripples.push({ x, y, panel, at: performance.now() });
    sound.miss();
    say(state.sharp ? 'No lie there. Sharp mode adds five seconds.' : 'No lie there — the paintings agree at that spot.', 'bad');
    updateHud();
  }
}

function finish() {
  state.running = false;
  const time = state.elapsed;
  const timeBonus = Math.max(0, Math.round(600 - time * 4));
  state.score += timeBonus;
  const stars = state.misses === 0 && state.hints === 3 ? 3 : state.misses <= 3 ? 2 : 1;
  $('stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  $('overlay-title').textContent = `${SCENES[state.scene].name}, restored`;
  const bestKey = `twin-atlas-best-${state.scene}`;
  const best = Number(localStorage.getItem(bestKey) || 0);
  const isBest = !best || time < best;
  if (isBest) localStorage.setItem(bestKey, String(Math.round(time)));
  state.completed.add(state.scene);
  localStorage.setItem('twin-atlas-done', JSON.stringify([...state.completed]));
  $('overlay-text').textContent =
    `All seven lies found in ${fmtTime(time)} with ${state.misses} miss${state.misses === 1 ? '' : 'es'}. ` +
    `Score ${state.score} (time bonus +${timeBonus}).` +
    (isBest ? ' A new best time for this place.' : ` Best here: ${fmtTime(best)}.`) +
    (state.completed.size === SCENES.length ? ' The whole atlas is restored — every place, every lie.' : '');
  $('overlay').hidden = false;
  sound.win();
  buildSceneTabs();
  updateHud();
}

function useHint() {
  if (!state.running || state.hints <= 0) return;
  const remaining = state.diffs.filter((d) => !state.found.has(d.id));
  if (!remaining.length) return;
  state.hints -= 1;
  state.score = Math.max(0, state.score - 50);
  const diff = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintPulse = { diff, at: performance.now() };
  sound.hint();
  say('The gold ring breathes around one hiding place. −50 points.');
  updateHud();
}

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

[leftCanvas, rightCanvas].forEach((canvas, panel) => {
  canvas.addEventListener('pointerdown', (event) => {
    const p = canvasPoint(canvas, event);
    state.reticle = { panel, x: p.x, y: p.y, visible: false };
    guess(p.x, p.y, panel);
  });
});

$('hint').addEventListener('click', useHint);
$('restart').addEventListener('click', () => { sound.click(); startScene(state.scene); });
$('again').addEventListener('click', () => startScene(state.scene));
$('next').addEventListener('click', () => startScene(state.scene + 1));
$('mode').addEventListener('click', (event) => {
  state.sharp = !state.sharp;
  event.currentTarget.textContent = `Mode: ${state.sharp ? 'Sharp' : 'Gentle'}`;
  event.currentTarget.setAttribute('aria-pressed', String(state.sharp));
  say(state.sharp ? 'Sharp mode: every miss costs five seconds.' : 'Gentle mode: misses cost points, never time.');
});
$('sound').addEventListener('click', (event) => {
  const on = sound.toggle();
  event.currentTarget.textContent = `Sound: ${on ? 'on' : 'off'}`;
  event.currentTarget.setAttribute('aria-pressed', String(on));
});

window.addEventListener('keydown', (event) => {
  const r = state.reticle;
  const step = event.shiftKey ? 4 : 16;
  if (event.key.startsWith('Arrow')) {
    r.visible = true;
    if (event.key === 'ArrowLeft') r.x = Math.max(0, r.x - step);
    if (event.key === 'ArrowRight') r.x = Math.min(W, r.x + step);
    if (event.key === 'ArrowUp') r.y = Math.max(0, r.y - step);
    if (event.key === 'ArrowDown') r.y = Math.min(H, r.y + step);
    event.preventDefault();
  } else if (event.key === 'Tab') {
    r.visible = true;
    r.panel = 1 - r.panel;
    event.preventDefault();
  } else if (event.key === 'Enter' || event.key === ' ') {
    if (r.visible) {
      guess(r.x, r.y, r.panel);
      event.preventDefault();
    }
  } else if (event.key === 'h' || event.key === 'H') {
    useHint();
  } else if (event.key === 'r' || event.key === 'R') {
    startScene(state.scene);
  } else if (/^[1-6]$/.test(event.key)) {
    startScene(Number(event.key) - 1);
  }
});

// Screenshot staging: ?shot=play&scene=2&found=3 freezes a mid-hunt board;
// ?shot=win shows the restored overlay. Real renders, staged state only.
const startIndex = Number(params.get('scene') || 0);
startScene(startIndex, Number(params.get('seed') || 7));
if (shot) {
  const foundCount = shot === 'win' ? state.diffs.length : Number(params.get('found') || 3);
  state.diffs.slice(0, foundCount).forEach((d) => state.found.add(d.id));
  state.score = foundCount * 120;
  state.misses = shot === 'win' ? 1 : 2;
  state.elapsed = shot === 'win' ? 96 : 74;
  state.startedAt = performance.now() - state.elapsed * 1000;
  if (shot === 'win') {
    state.running = true;
    finish();
  } else {
    say(`Found — ${state.diffs[foundCount - 1].label}. ${state.diffs.length - foundCount} still hiding.`, 'good');
  }
  updateHud();
  $('time').textContent = fmtTime(state.elapsed);
}
requestAnimationFrame(frame);
