// Twinlight: spot-the-difference across three illustrated scenes.
// Click either twin where they differ. H = hint, P = pause, R = restart, 1-3 = scene.
import { SCENES, PANEL_W, PANEL_H } from './scenes.js';
import { sfx, toggleSound, soundOn } from './audio.js';

const cv = document.getElementById('game');
const c = cv.getContext('2d');
const W = 1280, H = 720;
const PANELS = [{ x: 36, y: 122 }, { x: 684, y: 122 }];

const state = {
  level: 0, found: new Set(), mistakes: 0, score: 0, streak: 0,
  timeLeft: SCENES[0].time, hints: 3, hintAt: null, hintUntil: 0,
  paused: false, over: false, won: false, message: 'Click either picture where the twins differ.',
  marks: [], particles: [], mouse: null, startedAt: performance.now(),
};

const buttons = [
  { id: 'hint', label: '💡 Hint (H)', x: 36, y: 640, w: 150, h: 48 },
  { id: 'pause', label: '⏸ Pause (P)', x: 200, y: 640, w: 150, h: 48 },
  { id: 'restart', label: '↻ Restart (R)', x: 364, y: 640, w: 170, h: 48 },
  { id: 'sound', label: '🔊 Sound', x: 548, y: 640, w: 140, h: 48 },
  { id: 'next', label: 'Next scene →', x: 980, y: 640, w: 264, h: 48 },
];
const tabs = SCENES.map((s, i) => ({ id: 'tab' + i, label: `${i + 1}. ${s.name}`, x: 36 + i * 300, y: 564, w: 284, h: 42 }));

function scene() { return SCENES[state.level]; }
function loadLevel(i, keepScore = true) {
  state.level = i; state.found = new Set(); state.mistakes = 0; state.streak = 0;
  state.timeLeft = scene().time; state.hints = 3; state.hintAt = null;
  state.paused = false; state.over = false; state.won = false; state.marks = [];
  if (!keepScore) state.score = 0;
  state.message = `${scene().name}: find ${scene().diffs.length} differences.`;
}
function remaining() { return scene().diffs.length - state.found.size; }

function clickPanel(side, px, py) {
  if (state.paused || state.over) return;
  const diffs = scene().diffs;
  let best = -1, bestD = 1e9;
  diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(px - d.x, py - d.y);
    if (dist < Math.max(d.r, 34) && dist < bestD) { best = i; bestD = dist; }
  });
  if (best >= 0) {
    state.found.add(best); state.streak++;
    const gained = 100 + state.streak * 10;
    state.score += gained;
    state.message = `✓ Found: ${diffs[best].label}. +${gained} · ${remaining()} remain.`;
    sfx.found();
    PANELS.forEach(p => burst(p.x + diffs[best].x, p.y + diffs[best].y));
    if (remaining() === 0) {
      state.won = true; state.over = true;
      const bonus = Math.round(state.timeLeft) * 2;
      state.score += bonus;
      state.message = state.level === SCENES.length - 1
        ? `🏆 All three scenes solved! Final score ${state.score}.`
        : `🎉 Scene complete! Time bonus +${bonus}. Press Next scene.`;
      sfx.win();
    }
  } else {
    state.mistakes++; state.streak = 0; state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.score = Math.max(0, state.score - 25);
    state.marks.push({ side, x: px, y: py, until: performance.now() + 900 });
    state.message = '✗ No difference there — 5 seconds lost. Look again…';
    sfx.wrong();
  }
}
function burst(x, y) {
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * Math.PI * 2, v = 40 + Math.random() * 130;
    state.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, life: 1 });
  }
}
function useHint() {
  if (state.paused || state.over) return;
  if (state.hints <= 0) { state.message = 'No hints left in this scene.'; return; }
  const left = scene().diffs.map((d, i) => i).filter(i => !state.found.has(i));
  if (!left.length) return;
  state.hints--; state.score = Math.max(0, state.score - 50);
  state.hintAt = scene().diffs[left[Math.floor(Math.random() * left.length)]];
  state.hintUntil = performance.now() + 2600;
  state.message = `Hint: watch the pulsing ring (${state.hints} hints left, −50).`;
  sfx.hint();
}
function press(id) {
  sfx.click();
  if (id === 'hint') useHint();
  else if (id === 'pause') { state.paused = !state.paused; state.message = state.paused ? 'Paused. Press P to resume.' : 'Back to the hunt!'; }
  else if (id === 'restart') loadLevel(state.level);
  else if (id === 'sound') { toggleSound(); }
  else if (id === 'next') loadLevel((state.level + 1) % SCENES.length);
  else if (id.startsWith('tab')) loadLevel(+id.slice(3));
}

cv.addEventListener('pointermove', e => {
  const r = cv.getBoundingClientRect();
  state.mouse = { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
});
cv.addEventListener('pointerdown', e => {
  const r = cv.getBoundingClientRect();
  const x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
  for (const b of [...buttons, ...tabs]) if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return press(b.id);
  PANELS.forEach((p, side) => {
    if (x >= p.x && x <= p.x + PANEL_W && y >= p.y && y <= p.y + PANEL_H) clickPanel(side, x - p.x, y - p.y);
  });
});
addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (k === 'h') useHint();
  else if (k === 'p') press('pause');
  else if (k === 'r') loadLevel(state.level);
  else if (k === 'n' || k === 'enter') { if (state.over) press('next'); }
  else if (['1', '2', '3'].includes(k)) loadLevel(+k - 1);
});

// --- drawing ---------------------------------------------------------------
function rr(x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function text(str, x, y, size, col, align = 'left', weight = 'bold') {
  c.font = `${weight} ${size}px Georgia, serif`; c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle';
  c.fillText(str, x, y);
}
function drawButton(b, active = false) {
  rr(b.x, b.y, b.w, b.h, 12);
  c.fillStyle = active ? '#e8873a' : '#22355c'; c.fill();
  c.strokeStyle = active ? '#ffd94d' : '#4a6a9c'; c.lineWidth = 2; c.stroke();
  let label = b.label;
  if (b.id === 'hint') label = `💡 Hint ×${state.hints} (H)`;
  if (b.id === 'pause') label = state.paused ? '▶ Resume (P)' : '⏸ Pause (P)';
  if (b.id === 'sound') label = soundOn ? '🔊 Sound on' : '🔇 Sound off';
  if (b.id === 'next') label = state.level === SCENES.length - 1 ? '↻ Play again' : 'Next scene →';
  text(label, b.x + b.w / 2, b.y + b.h / 2 + 1, 19, '#f7ead2', 'center');
}
function drawPanel(side, now) {
  const p = PANELS[side];
  c.save();
  rr(p.x - 5, p.y - 5, PANEL_W + 10, PANEL_H + 10, 16);
  c.fillStyle = '#f7ead2'; c.fill();
  c.strokeStyle = '#8a6a4a'; c.lineWidth = 3; c.stroke();
  rr(p.x, p.y, PANEL_W, PANEL_H, 12); c.clip();
  c.translate(p.x, p.y);
  scene().draw(c, side);
  // found markers on both twins
  scene().diffs.forEach((d, i) => {
    if (!state.found.has(i)) return;
    c.beginPath(); c.arc(d.x, d.y, Math.min(d.r, 38), 0, 7);
    c.strokeStyle = '#22c55e'; c.lineWidth = 5; c.stroke();
    c.beginPath(); c.arc(d.x, d.y, Math.min(d.r, 38) + 5, 0, 7);
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2; c.stroke();
    c.beginPath(); c.arc(d.x + Math.min(d.r, 38) * .72, d.y - Math.min(d.r, 38) * .72, 13, 0, 7);
    c.fillStyle = '#22c55e'; c.fill();
    text('✓', d.x + Math.min(d.r, 38) * .72, d.y - Math.min(d.r, 38) * .72 + 1, 16, '#fff', 'center');
  });
  // hint pulse
  if (state.hintAt && now < state.hintUntil) {
    const pulse = 46 + Math.sin(now / 160) * 10;
    c.beginPath(); c.arc(state.hintAt.x, state.hintAt.y, pulse, 0, 7);
    c.strokeStyle = '#e8873a'; c.lineWidth = 5; c.setLineDash([10, 8]); c.stroke(); c.setLineDash([]);
  }
  // wrong-click crosses
  state.marks = state.marks.filter(m => now < m.until);
  state.marks.filter(m => m.side === side).forEach(m => {
    c.strokeStyle = '#e14b4b'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(m.x - 14, m.y - 14); c.lineTo(m.x + 14, m.y + 14);
    c.moveTo(m.x + 14, m.y - 14); c.lineTo(m.x - 14, m.y + 14); c.stroke();
  });
  c.restore();
  rr(p.x + 10, p.y + 10, 104, 26, 13); c.fillStyle = 'rgba(22,38,74,.75)'; c.fill(); text(side === 0 ? 'ORIGINAL' : 'THE TWIN', p.x + 62, p.y + 24, 14, '#f7ead2', 'center');
}
function draw(now) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16264a'); g.addColorStop(1, '#101827');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  text('🔎 Twinlight', 36, 38, 40, '#ffd94d');
  text(scene().sub, 36, 76, 19, '#9fb2cc', 'left', 'normal');
  // big counter: the heart of the game, readable at a glance
  rr(430, 14, 420, 84, 16); c.fillStyle = '#22355c'; c.fill();
  c.strokeStyle = '#e8873a'; c.lineWidth = 3; c.stroke();
  text(`Found ${state.found.size} of ${scene().diffs.length}`, 640, 42, 34, '#ffffff', 'center');
  text(remaining() ? `${remaining()} still hiding` : 'all found! 🎉', 640, 78, 20, '#ffd94d', 'center');
  scene().diffs.forEach((d, i) => {
    c.beginPath(); c.arc(640 + (i - (scene().diffs.length - 1) / 2) * 26, 104, 8, 0, 7);
    c.fillStyle = state.found.has(i) ? '#22c55e' : '#3a4a66'; c.fill();
  });
  const mm = Math.floor(state.timeLeft / 60), ss = String(Math.floor(state.timeLeft % 60)).padStart(2, '0');
  text(`⏱ ${mm}:${ss}`, 1244, 38, 36, state.timeLeft < 30 ? '#ff7a7a' : '#f7ead2', 'right');
  text(`Score ${state.score} · ✗ ${state.mistakes}`, 1244, 78, 20, '#9fb2cc', 'right', 'normal');
  // timer bar
  rr(900, 96, 344, 10, 5); c.fillStyle = '#22355c'; c.fill();
  rr(900, 96, 344 * Math.max(0, state.timeLeft / scene().time), 10, 5);
  c.fillStyle = state.timeLeft < 30 ? '#e14b4b' : '#37c8b4'; c.fill();

  drawPanel(0, now); drawPanel(1, now);
  text('≠', 640, 337, 44, '#e8873a', 'center');

  tabs.forEach((t, i) => drawButton(t, i === state.level));
  text(state.message, 36, 624, 21, '#f7ead2');
  buttons.forEach(b => drawButton(b, b.id === 'next' && state.won));

  // particles
  state.particles = state.particles.filter(p => p.life > 0);
  state.particles.forEach(p => {
    p.x += p.vx / 60; p.y += p.vy / 60; p.vy += 260 / 60; p.life -= 1 / 45;
    c.beginPath(); c.arc(p.x, p.y, 4 * p.life + 1, 0, 7);
    c.fillStyle = `rgba(255,217,77,${Math.max(0, p.life)})`; c.fill();
  });
  // magnifier ring under the cursor
  if (state.mouse && !state.over) {
    const over = PANELS.some(p => state.mouse.x >= p.x && state.mouse.x <= p.x + PANEL_W && state.mouse.y >= p.y && state.mouse.y <= p.y + PANEL_H);
    if (over) {
      c.beginPath(); c.arc(state.mouse.x, state.mouse.y, 26, 0, 7);
      c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 3; c.stroke();
      c.beginPath(); c.arc(state.mouse.x, state.mouse.y, 26, 0, 7);
      c.strokeStyle = 'rgba(22,38,74,.6)'; c.lineWidth = 1; c.stroke();
      c.beginPath(); c.arc(state.mouse.x, state.mouse.y, 2.5, 0, 7); c.fillStyle = '#e8873a'; c.fill();
    }
  }
  if (state.paused || (state.over && !state.won)) {
    c.fillStyle = 'rgba(10,16,30,.72)'; c.fillRect(0, 110, W, 460);
    text(state.paused ? '⏸ Paused' : '⏰ Time up!', 640, 300, 54, '#ffd94d', 'center');
    text(state.paused ? 'Press P or Resume to keep hunting.' : `${remaining()} differences stayed hidden. Press R to retry.`, 640, 352, 24, '#f7ead2', 'center', 'normal');
  }
  if (state.won) {
    rr(390, 452, 500, 104, 18); c.fillStyle = 'rgba(22,38,74,.94)'; c.fill();
    c.strokeStyle = '#ffd94d'; c.lineWidth = 3; c.stroke();
    text('🎉 Scene complete!', 640, 486, 34, '#ffd94d', 'center');
    text(`Score ${state.score} · mistakes ${state.mistakes} · ${state.level < 2 ? 'Next scene awaits ↓' : 'you solved Twinlight!'}`, 640, 524, 20, '#f7ead2', 'center', 'normal');
  }
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (!state.paused && !state.over) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) { state.timeLeft = 0; state.over = true; state.message = 'Time up — press R to try this scene again.'; }
  }
  draw(now);
  requestAnimationFrame(frame);
}

// screenshot / demo states: ?shot=play|garden|night|win pre-finds a few diffs
const shot = new URLSearchParams(location.search).get('shot');
if (shot === 'play') { [0, 3, 6].forEach(i => state.found.add(i)); state.score = 340; state.timeLeft = 187; state.message = '✓ Found: the big sail turned coral. +120 · 5 remain.'; }
if (shot === 'garden') { loadLevel(1); [0, 1, 5, 8].forEach(i => state.found.add(i)); state.score = 820; state.timeLeft = 204; state.message = '✓ Found: a fence picket is missing. +130 · 5 remain.'; }
if (shot === 'night') { loadLevel(2); [0, 2, 5, 7, 9].forEach(i => state.found.add(i)); state.score = 1490; state.timeLeft = 231; state.message = "✓ Found: the tower clock jumped an hour. +140 · 5 remain."; }
if (shot === 'win') { scene().diffs.forEach((d, i) => state.found.add(i)); state.won = true; state.over = true; state.score = 1240; state.timeLeft = 96; state.message = '🎉 Scene complete! Time bonus +192. Press Next scene.'; }
requestAnimationFrame(frame);
