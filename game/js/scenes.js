// Three hand-drawn vector scenes. Each scene is drawn twice; `side` 1 flips
// exactly the listed differences, so the pair is near-identical by construction.
export const PANEL_W = 560, PANEL_H = 430;

export const SCENES = [
  {
    name: 'Twinlight Harbor', sub: 'Level 1 · warm-up tide', time: 240,
    diffs: [
      { x: 472, y: 66, r: 44, label: 'the sun shrank' },
      { x: 150, y: 56, r: 42, label: 'an extra cloud drifted in' },
      { x: 78, y: 116, r: 28, label: 'the lighthouse lamp changed colour' },
      { x: 318, y: 250, r: 46, label: 'the big sail turned coral' },
      { x: 292, y: 164, r: 30, label: 'the mast flag vanished' },
      { x: 392, y: 92, r: 30, label: 'one gull flew away' },
      { x: 489, y: 273, r: 38, label: 'a crate left the pier' },
      { x: 150, y: 354, r: 36, label: 'the buoy turned purple' },
    ],
    draw: drawHarbor,
  },
  {
    name: 'The Clockwork Garden', sub: 'Level 2 · petals & pickets', time: 270,
    diffs: [
      { x: 118, y: 132, r: 30, label: 'an apple was picked' },
      { x: 338, y: 104, r: 32, label: 'the butterfly changed wings' },
      { x: 472, y: 148, r: 36, label: "the scarecrow's hat turned purple" },
      { x: 196, y: 196, r: 30, label: 'the birdhouse door changed colour' },
      { x: 420, y: 196, r: 28, label: 'the bee buzzed off' },
      { x: 302, y: 284, r: 30, label: 'a fence picket is missing' },
      { x: 238, y: 362, r: 38, label: 'the watering can turned red' },
      { x: 76, y: 374, r: 30, label: 'a tulip disappeared' },
      { x: 512, y: 380, r: 32, label: 'a mushroom sprouted' },
    ],
    draw: drawGarden,
  },
  {
    name: 'Snowfall Village', sub: 'Level 3 · ten quiet changes', time: 300,
    diffs: [
      { x: 478, y: 64, r: 44, label: 'the moon became a crescent' },
      { x: 150, y: 70, r: 34, label: 'a bright star appeared' },
      { x: 280, y: 148, r: 38, label: 'the tower clock jumped an hour' },
      { x: 72, y: 164, r: 34, label: 'the owl left its branch' },
      { x: 188, y: 176, r: 38, label: 'smoke rose from the chimney' },
      { x: 212, y: 238, r: 30, label: 'a lantern went dark' },
      { x: 112, y: 302, r: 30, label: 'a cottage window lit up' },
      { x: 336, y: 300, r: 30, label: 'a tree bauble changed colour' },
      { x: 436, y: 356, r: 36, label: "the snowman's scarf turned teal" },
      { x: 510, y: 332, r: 32, label: 'the door wreath vanished' },
    ],
    draw: drawVillage,
  },
];

// --- small drawing helpers -------------------------------------------------
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill(); }
function ell(c, x, y, rx, ry, fill) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fillStyle = fill; c.fill(); }
function poly(c, pts, fill) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = fill; c.fill(); }
function line(c, x1, y1, x2, y2, col, w = 3) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke(); }
function grad(c, y0, y1, stops) { const g = c.createLinearGradient(0, y0, 0, y1); stops.forEach(s => g.addColorStop(s[0], s[1])); return g; }
// deterministic scatter so both panels match pixel-for-pixel outside the diffs
function scatter(seed, n, fn) { let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) fn(rnd(), rnd(), rnd()); }
function cloud(c, x, y, s, col = 'rgba(255,255,255,.92)') {
  ell(c, x, y, 42 * s, 17 * s, col); ell(c, x - 28 * s, y + 5 * s, 28 * s, 13 * s, col); ell(c, x + 30 * s, y + 5 * s, 30 * s, 14 * s, col);
}
function bird(c, x, y, s, col = '#33506e') {
  c.beginPath(); c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95); c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  c.strokeStyle = col; c.lineWidth = 2.6 * s; c.lineCap = 'round'; c.stroke();
}

// --- Level 1: harbor -------------------------------------------------------
function drawHarbor(c, side) {
  c.fillStyle = grad(c, 0, 430, [[0, '#8fd0e8'], [.55, '#cdeef2'], [.56, '#2e7fa8'], [1, '#155e86']]);
  c.fillRect(0, 0, PANEL_W, PANEL_H);
  // sun (diff 1)
  circ(c, 472, 66, side ? 20 : 32, side ? '#f2d38a' : '#ffd94d');
  circ(c, 472, 66, side ? 28 : 42, 'rgba(255,217,77,.25)');
  cloud(c, 300, 52, .8); cloud(c, 60, 170, .55, 'rgba(255,255,255,.7)');
  if (side) cloud(c, 150, 56, .9); // diff 2
  // gulls (diff 6: third gull only on the left)
  bird(c, 330, 120, 1); bird(c, 356, 142, .8); if (!side) bird(c, 392, 92, 1.1);
  // distant headland
  poly(c, [[330, 242], [430, 196], [560, 226], [560, 252], [330, 252]], '#5d9c8a');
  poly(c, [[0, 252], [120, 224], [210, 252]], '#4c8a78');
  // sea sparkle
  scatter(12345, 70, (a, b) => { if (b > .1) line(c, a * 560, 258 + b * 160, a * 560 + 14, 258 + b * 160, 'rgba(255,255,255,.35)', 2); });
  // lighthouse on rocks
  poly(c, [[28, 330], [130, 330], [112, 288], [48, 288]], '#6b7a8c');
  poly(c, [[52, 292], [104, 292], [96, 140], [60, 140]], '#f4f1e6');
  poly(c, [[56, 252], [100, 252], [98, 216], [58, 216]], '#e14b4b');
  poly(c, [[59, 182], [97, 182], [96, 150], [60, 150]], '#e14b4b');
  rr(c, 56, 104, 44, 34, 4); c.fillStyle = '#33475e'; c.fill();
  circ(c, 78, 121, 11, side ? '#37c8b4' : '#ffe27a'); // diff 3 (marker centre 78,116)
  poly(c, [[50, 106], [106, 106], [78, 82]], '#33475e');
  rr(c, 70, 258, 16, 32, 7); c.fillStyle = '#33475e'; c.fill();
  // boat
  line(c, 285, 300, 285, 158, '#7a4a2b', 5);
  poly(c, [[292, 176], [292, 292], [368, 292]], side ? '#ff7a59' : '#fdf3d8'); // diff 4
  poly(c, [[278, 196], [278, 292], [222, 292]], '#bfe3ea');
  if (!side) poly(c, [[285, 158], [318, 166], [285, 176]], '#e14b4b'); // diff 5
  poly(c, [[212, 300], [372, 300], [344, 336], [240, 336]], '#8a5a33');
  poly(c, [[212, 300], [372, 300], [364, 312], [220, 312]], '#a96f3f');
  circ(c, 268, 320, 7, '#f4f1e6'); circ(c, 300, 320, 7, '#f4f1e6'); circ(c, 332, 320, 7, '#f4f1e6');
  ell(c, 292, 344, 92, 8, 'rgba(255,255,255,.35)');
  // pier + crates (diff 7)
  c.fillStyle = '#7a5c40'; c.fillRect(428, 330, 132, 12);
  [440, 492, 540].forEach(x => c.fillRect(x, 342, 10, 62));
  const crate = (x, y) => { rr(c, x, y, 38, 38, 3); c.fillStyle = '#c98f4e'; c.fill(); c.strokeStyle = '#8a5a33'; c.lineWidth = 3; c.stroke(); line(c, x, y, x + 38, y + 38, '#8a5a33', 2); line(c, x + 38, y, x, y + 38, '#8a5a33', 2); };
  crate(448, 292); crate(492, 292); if (!side) crate(470, 254);
  // buoy (diff 8)
  poly(c, [[150, 318], [128, 378], [172, 378]], side ? '#8b5cf6' : '#ff8c42');
  c.fillStyle = '#f4f1e6'; c.fillRect(136, 348, 28, 10);
  circ(c, 150, 312, 8, '#33475e'); ell(c, 150, 386, 40, 7, 'rgba(255,255,255,.4)');
  // foreground waves
  scatter(777, 26, (a, b) => line(c, a * 540, 392 + b * 30, a * 540 + 26, 392 + b * 30, 'rgba(255,255,255,.5)', 3));
}

// --- Level 2: garden -------------------------------------------------------
function drawGarden(c, side) {
  c.fillStyle = grad(c, 0, 430, [[0, '#a8dcf0'], [.5, '#e8f6d8'], [.52, '#8fce6e'], [1, '#5da84c']]);
  c.fillRect(0, 0, PANEL_W, PANEL_H);
  circ(c, 505, 52, 26, '#ffd94d'); cloud(c, 330, 48, .75); cloud(c, 90, 44, .6);
  ell(c, 120, 252, 210, 46, '#7cc45e'); ell(c, 470, 258, 190, 42, '#74ba56');
  // tree
  poly(c, [[104, 300], [128, 300], [120, 196], [112, 196]], '#7a4a2b');
  line(c, 116, 220, 76, 176, '#7a4a2b', 9); line(c, 118, 210, 164, 168, '#7a4a2b', 8);
  [[116, 130, 66], [66, 162, 44], [168, 158, 48], [116, 92, 46]].forEach(([x, y, r]) => circ(c, x, y, r, '#3f9142'));
  scatter(4242, 90, (a, b) => circ(c, 46 + a * 150, 62 + b * 140, 5, 'rgba(255,255,255,.14)'));
  const apples = [[84, 112], [150, 100], [66, 168], [168, 176], [128, 158]];
  apples.forEach(([x, y]) => circ(c, x, y, 9, '#e14b4b'));
  if (!side) circ(c, 118, 132, 10, '#e14b4b'); // diff 1
  // birdhouse (diff 4)
  rr(c, 180, 178, 34, 40, 4); c.fillStyle = '#c98f4e'; c.fill();
  poly(c, [[174, 180], [220, 180], [197, 158]], '#8a5a33');
  circ(c, 197, 196, 8, side ? '#37c8b4' : '#5b3a1e');
  // butterfly (diff 2)
  const wing = side ? '#5b8def' : '#ff9f43';
  ell(c, 326, 96, 15, 10, wing); ell(c, 352, 96, 15, 10, wing);
  ell(c, 328, 114, 12, 8, wing); ell(c, 350, 114, 12, 8, wing);
  ell(c, 339, 105, 4, 14, '#33475e');
  // bee (diff 5)
  if (!side) { ell(c, 420, 196, 13, 9, '#ffd94d'); line(c, 416, 188, 416, 204, '#33475e', 4); line(c, 424, 188, 424, 204, '#33475e', 4); ell(c, 420, 184, 9, 5, 'rgba(255,255,255,.8)'); }
  // scarecrow (diff 3)
  line(c, 472, 320, 472, 190, '#7a4a2b', 7); line(c, 428, 226, 516, 214, '#7a4a2b', 6);
  poly(c, [[446, 206], [498, 206], [506, 286], [438, 286]], '#4a7fb5');
  circ(c, 472, 178, 24, '#f2d38a');
  circ(c, 464, 174, 3, '#33475e'); circ(c, 480, 174, 3, '#33475e');
  c.beginPath(); c.arc(472, 182, 10, .2, Math.PI - .2); c.strokeStyle = '#33475e'; c.lineWidth = 2.5; c.stroke();
  ell(c, 472, 156, 40, 9, side ? '#8b5cf6' : '#e8c15a');
  rr(c, 452, 128, 40, 30, 5); c.fillStyle = side ? '#7c4dd6' : '#d9a83f'; c.fill();
  // fence (diff 6: picket near x=302 missing on the right)
  c.fillStyle = '#e8dcc4'; c.fillRect(0, 286, 560, 8); c.fillRect(0, 312, 560, 8);
  for (let x = 14; x < 560; x += 36) {
    if (side && Math.abs(x + 7 - 302) < 18) continue;
    poly(c, [[x, 330], [x, 272], [x + 7, 260], [x + 14, 272], [x + 14, 330]], '#f4ecd8');
  }
  // path + flower beds
  poly(c, [[252, 430], [330, 430], [306, 336], [276, 336]], '#e8d3a8');
  scatter(999, 130, (a, b, d) => {
    const x = a * 560, y = 344 + b * 80;
    if (x > 246 && x < 338) return;
    circ(c, x, y, 4.5, ['#ff7a9e', '#ffd94d', '#ffffff', '#c39bff'][Math.floor(d * 4)]);
    circ(c, x, y, 1.8, '#e8873a');
  });
  // tulips (diff 8)
  const tulip = (x, y, col) => { line(c, x, y + 22, x, y, '#3f9142', 3); poly(c, [[x - 8, y - 14], [x - 3, y], [x, y - 16], [x + 3, y], [x + 8, y - 14], [x + 6, y + 4], [x - 6, y + 4]], col); };
  tulip(40, 382, '#e14b4b'); tulip(112, 392, '#ff9f43'); tulip(396, 388, '#ff7a9e'); tulip(452, 378, '#e14b4b');
  if (!side) tulip(76, 374, '#c39bff');
  // watering can (diff 7)
  const can = side ? '#e14b4b' : '#2a9d8f';
  rr(c, 214, 348, 50, 34, 7); c.fillStyle = can; c.fill();
  poly(c, [[214, 356], [188, 336], [196, 330], [218, 344]], can);
  circ(c, 192, 332, 8, can);
  c.beginPath(); c.arc(239, 348, 20, Math.PI, 0); c.strokeStyle = can; c.lineWidth = 6; c.stroke();
  // mushrooms (diff 9)
  const shroom = (x, y, s) => { rr(c, x - 5 * s, y, 10 * s, 16 * s, 4); c.fillStyle = '#f4ecd8'; c.fill(); c.beginPath(); c.arc(x, y + 2, 16 * s, Math.PI, 0); c.fillStyle = '#e14b4b'; c.fill(); circ(c, x - 6 * s, y - 8 * s, 3 * s, '#fff'); circ(c, x + 6 * s, y - 5 * s, 2.4 * s, '#fff'); };
  shroom(478, 392, 1); if (side) shroom(512, 380, 1.15);
  // cat watching
  ell(c, 366, 398, 26, 16, '#5b6b7f'); circ(c, 342, 384, 14, '#5b6b7f');
  poly(c, [[332, 376], [330, 362], [342, 370]], '#5b6b7f'); poly(c, [[346, 372], [352, 360], [356, 374]], '#5b6b7f');
  circ(c, 338, 383, 2.4, '#ffd94d'); circ(c, 348, 383, 2.4, '#ffd94d');
  c.beginPath(); c.arc(392, 392, 16, -.4, 1.6); c.strokeStyle = '#5b6b7f'; c.lineWidth = 6; c.stroke();
}

// --- Level 3: snowy village ------------------------------------------------
function drawVillage(c, side) {
  c.fillStyle = grad(c, 0, 430, [[0, '#16264a'], [.6, '#2c4470'], [.62, '#dfeaf6'], [1, '#f4f9ff']]);
  c.fillRect(0, 0, PANEL_W, PANEL_H);
  scatter(31337, 110, (a, b, d) => circ(c, a * 560, b * 240, d > .9 ? 2.4 : 1.3, 'rgba(255,255,255,.85)'));
  if (side) { // diff 2: bright star
    circ(c, 150, 70, 5, '#ffe27a');
    line(c, 150, 52, 150, 88, '#ffe27a', 2.5); line(c, 132, 70, 168, 70, '#ffe27a', 2.5);
  }
  // moon (diff 1)
  circ(c, 478, 64, 30, '#f7ead2');
  if (side) circ(c, 494, 54, 26, '#1b2c52');
  circ(c, 466, 56, 5, 'rgba(200,180,140,.6)'); circ(c, 486, 78, 4, 'rgba(200,180,140,.5)');
  // owl on branch (diff 4)
  line(c, 0, 196, 120, 178, '#3a2c22', 9); line(c, 60, 188, 96, 162, '#3a2c22', 6);
  if (!side) {
    ell(c, 72, 168, 17, 22, '#8a6a4a'); circ(c, 72, 148, 15, '#a37f57');
    circ(c, 66, 146, 6, '#fff'); circ(c, 78, 146, 6, '#fff');
    circ(c, 66, 146, 2.8, '#16264a'); circ(c, 78, 146, 2.8, '#16264a');
    poly(c, [[68, 154], [76, 154], [72, 160]], '#e8873a');
  }
  // clock tower (diff 3)
  rr(c, 252, 168, 56, 150, 4); c.fillStyle = '#7a5c7e'; c.fill();
  poly(c, [[244, 170], [316, 170], [280, 112]], '#4a3a5e');
  circ(c, 280, 148, 27, '#f7ead2'); c.beginPath(); c.arc(280, 148, 27, 0, 7); c.strokeStyle = '#33475e'; c.lineWidth = 4; c.stroke();
  line(c, 280, 148, 280, 130, '#33475e', 4);
  if (side) line(c, 280, 148, 296, 156, '#33475e', 4); else line(c, 280, 148, 264, 156, '#33475e', 4);
  rr(c, 268, 268, 24, 50, 11); c.fillStyle = '#4a3a5e'; c.fill();
  // cottages
  const cottage = (x, y, w, h, wall, roof) => {
    rr(c, x, y, w, h, 3); c.fillStyle = wall; c.fill();
    poly(c, [[x - 10, y + 4], [x + w + 10, y + 4], [x + w / 2, y - 42]], roof);
    poly(c, [[x - 10, y + 4], [x + w + 10, y + 4], [x + w / 2, y - 42], [x + w / 2, y - 30], [x + 6, y + 2]], 'rgba(255,255,255,.85)');
  };
  cottage(56, 272, 118, 92, '#b5654d', '#5e3a4a');
  cottage(392, 262, 140, 102, '#4d7a8a', '#3a4a6e');
  // chimney + smoke (diff 5)
  rr(c, 168, 196, 18, 40, 2); c.fillStyle = '#6e4a3a'; c.fill();
  if (side) { ell(c, 182, 182, 13, 10, 'rgba(240,246,255,.9)'); ell(c, 192, 162, 17, 13, 'rgba(240,246,255,.75)'); ell(c, 206, 140, 21, 15, 'rgba(240,246,255,.55)'); }
  // windows (diff 6 lantern below; diff 7 cottage window)
  const win = (x, y, lit) => { rr(c, x, y, 24, 28, 3); c.fillStyle = lit ? '#ffd94d' : '#22355c'; c.fill(); line(c, x + 12, y, x + 12, y + 28, '#33475e', 2.5); line(c, x, y + 14, x + 24, y + 14, '#33475e', 2.5); };
  win(72, 292, true); win(100, 292, side); // diff 7 centre ~112,302
  win(412, 288, true); win(452, 288, true);
  // door + wreath (diff 10)
  rr(c, 496, 308, 30, 56, 4); c.fillStyle = '#5e3a2b'; c.fill();
  if (!side) { c.beginPath(); c.arc(511, 330, 11, 0, 7); c.strokeStyle = '#2e7d4f'; c.lineWidth = 6; c.stroke(); circ(c, 511, 320, 3.4, '#e14b4b'); circ(c, 501, 336, 3, '#e14b4b'); circ(c, 521, 336, 3, '#ffd94d'); }
  circ(c, 520, 338, 3, '#ffd94d');
  // lantern string (diff 6)
  c.beginPath(); c.moveTo(150, 214); c.quadraticCurveTo(280, 262, 400, 210);
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.stroke();
  [[176, 228], [212, 240], [250, 246], [290, 246], [330, 238], [366, 226]].forEach(([x, y], i) => {
    const dark = side && i === 1;
    circ(c, x, y, dark ? 7 : 9, dark ? '#3a4a66' : ['#ffd94d', '#ff9f43', '#ff7a9e'][i % 3]);
    if (!dark) circ(c, x, y, 15, 'rgba(255,217,77,.22)');
  });
  // pine tree + baubles (diff 8)
  poly(c, [[352, 238], [318, 320], [386, 320]], '#2e6e4e');
  poly(c, [[352, 272], [310, 362], [394, 362]], '#2a6446');
  rr(c, 344, 360, 16, 22, 2); c.fillStyle = '#5e3a2b'; c.fill();
  [[352, 262], [336, 300], [368, 296], [344, 338], [366, 340]].forEach(([x, y], i) =>
    circ(c, x, y, 6, i === 1 ? (side ? '#37c8b4' : '#e14b4b') : ['#ffd94d', '#ff7a9e', '#5b8def', '#e14b4b'][i % 4]));
  circ(c, 352, 232, 7, '#ffd94d');
  // snowman (diff 9)
  circ(c, 436, 382, 30, '#ffffff'); circ(c, 436, 336, 21, '#ffffff');
  circ(c, 429, 332, 2.6, '#16264a'); circ(c, 443, 332, 2.6, '#16264a');
  poly(c, [[436, 338], [458, 342], [436, 346]], '#e8873a');
  rr(c, 416, 350, 40, 10, 5); c.fillStyle = side ? '#2a9d8f' : '#e14b4b'; c.fill();
  rr(c, 446, 356, 11, 26, 4); c.fillStyle = side ? '#238276' : '#c73e3e'; c.fill();
  line(c, 414, 372, 388, 350, '#5e3a2b', 4); line(c, 458, 372, 482, 348, '#5e3a2b', 4);
  // falling snow
  scatter(2024, 90, (a, b) => circ(c, a * 560, b * 430, 2, 'rgba(255,255,255,.75)'));
  ell(c, 120, 424, 180, 16, 'rgba(255,255,255,.8)'); ell(c, 440, 426, 170, 14, 'rgba(255,255,255,.8)');
}
