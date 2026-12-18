// Twinspot Atelier scene code reused from TWINSPOT v3. Original TWINSPOT code, (c) 2026 Luis Corinthiano, MIT License.
// Scene 8 — The Midnight Menagerie: a circus menagerie under the big top after dark.
// Named objects: striped tent canvas, star bunting, crescent-moon ornament, spotlight beams,
// elephant with tusk and trunk, zebra with saddle blanket, top hat on a drum, balloon bunch,
// lion on a pedestal, parrot on a perch, monkey on a circus ball, popcorn cart, sawdust ring.
import {
  createRng, fillRR, strokeRR, circle, ellipse, polygon, line, path, linear, radial, glow, star, fourPointStar, text, cloud, lerp, flecks,
} from './helpers.js';

const P = {
  crimson: '#7a1f3e',
  crimsonHi: '#a02a50',
  plum: '#2a1030',
  gold: '#f5c451',
  cream: '#f7edd8',
  teal: '#3fb8c8',
  rose: '#ff6f85',
  violet: '#b58cff',
};

const BUNT = { x1: 30, y1: 26, cx: 450, cy: 130, x2: 870, y2: 30, count: 10 };

function buntingPoint(t) {
  const u = 1 - t;
  return {
    x: u * u * BUNT.x1 + 2 * u * t * BUNT.cx + t * t * BUNT.x2,
    y: u * u * BUNT.y1 + 2 * u * t * BUNT.cy + t * t * BUNT.y2,
  };
}

function buntingStarPoint(i) {
  const p = buntingPoint((i + 0.5) / BUNT.count);
  return { x: p.x, y: p.y + 20 };
}

const DIFF_STAR = buntingStarPoint(2);

function drawTent(ctx, rng) {
  // deep dusk backdrop behind the ring
  ctx.fillStyle = linear(ctx, 0, 0, 0, 620, [[0, '#1c0c28'], [0.5, '#3a1238'], [1, '#1a0c20']]);
  ctx.fillRect(0, 0, 900, 620);
  // striped tent walls
  const stripes = 12;
  const sw = 900 / stripes;
  for (let i = 0; i < stripes; i++) {
    const alt = i % 2 === 0;
    const x = i * sw;
    const g = ctx.createLinearGradient(x, 0, x + sw, 0);
    if (alt) {
      g.addColorStop(0, '#4a1430');
      g.addColorStop(0.45, P.crimson);
      g.addColorStop(1, '#541836');
    } else {
      g.addColorStop(0, '#7a2548');
      g.addColorStop(0.5, '#a03058');
      g.addColorStop(1, '#6b1c3e');
    }
    ctx.fillStyle = g;
    ctx.fillRect(x, 30, sw + 1, 450);
    // fabric fold lines
    ctx.strokeStyle = 'rgba(20,6,20,0.35)';
    ctx.lineWidth = 2.5;
    line(ctx, x + sw * 0.5, 36, x + sw * 0.5, 474, 'rgba(20,6,20,0.28)', 2.5);
  }
  // horizontal seam
  line(ctx, 0, 250, 900, 250, 'rgba(20,6,20,0.35)', 4);
  // scalloped valance across the top
  for (let i = 0; i < 12; i++) {
    const x = i * sw;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + sw, 0);
    ctx.lineTo(x + sw, 40);
    ctx.quadraticCurveTo(x + sw / 2, 70, x, 40);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? '#5a1630' : '#3e1026';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245,196,81,0.55)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  ctx.fillStyle = P.gold;
  ctx.fillRect(0, 0, 900, 8);
  // back drape swags at the sides
  for (const side of [0, 1]) {
    const sx = side === 0 ? 0 : 900;
    const dir = side === 0 ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(sx, 30);
    ctx.quadraticCurveTo(sx + dir * 120, 180, sx + dir * 30, 470);
    ctx.lineTo(sx, 470);
    ctx.closePath();
    ctx.fillStyle = 'rgba(30,8,34,0.72)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245,196,81,0.4)';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  // spotlight beams from the rig
  for (const [sx, tx] of [[90, 450], [810, 450]]) {
    const g = ctx.createLinearGradient(sx, 40, tx, 540);
    g.addColorStop(0, 'rgba(255,225,150,0.32)');
    g.addColorStop(0.6, 'rgba(255,225,150,0.1)');
    g.addColorStop(1, 'rgba(255,225,150,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(sx - 10, 44);
    ctx.lineTo(sx + 10, 44);
    ctx.lineTo(tx + 200, 560);
    ctx.lineTo(tx - 200, 560);
    ctx.closePath();
    ctx.fill();
    // lamp fixture
    fillRR(ctx, sx - 18, 30, 36, 18, 6, '#1c1424');
    circle(ctx, sx, 50, 12, '#fff2b0', '#5a3a10', 2.5);
    glow(ctx, sx, 50, 46, 'rgba(255,225,150,0.5)', 1);
  }
  // floor
  ctx.fillStyle = linear(ctx, 0, 470, 0, 620, [[0, '#2a1424'], [1, '#160a16']]);
  ctx.fillRect(0, 470, 900, 150);
  // sawdust ring
  ellipse(ctx, 450, 546, 404, 80, '#3a1420', '#0e0612', 4);
  ellipse(ctx, 450, 542, 390, 70, '#c99a5a', '#a8702a', 5);
  ellipse(ctx, 450, 538, 372, 60, null, 'rgba(255,235,190,0.3)', 3);
  flecks(ctx, rng, 90, 80, 480, 740, 112, 0.8, 2.2, 'rgba(120,80,30,0.5)', 0.8);
  flecks(ctx, rng, 40, 90, 484, 720, 104, 0.8, 2, 'rgba(255,240,200,0.5)', 0.8);
  void rng;
}

function drawBunting(ctx, on) {
  // string
  ctx.beginPath();
  ctx.moveTo(BUNT.x1, BUNT.y1);
  ctx.quadraticCurveTo(BUNT.cx, BUNT.cy, BUNT.x2, BUNT.y2);
  ctx.strokeStyle = '#1e0a1a';
  ctx.lineWidth = 4;
  ctx.stroke();
  const cols = [P.gold, P.rose, P.teal, P.gold, P.rose, P.violet, P.gold, P.teal, P.rose, P.gold];
  for (let i = 0; i < BUNT.count; i++) {
    if (i === 2 && on('bunting-star')) continue; // a star is missing from the bunting on the copy
    const p = buntingPoint((i + 0.5) / BUNT.count);
    const s = buntingStarPoint(i);
    line(ctx, p.x, p.y, s.x, s.y - 10, 'rgba(245,196,81,0.7)', 1.8);
    star(ctx, s.x, s.y, 5, 12, 5, cols[i], '#3a1a08', 2.2);
    circle(ctx, s.x - 2.5, s.y - 3, 2.2, 'rgba(255,255,255,0.5)');
  }
}

function drawMoonOrnament(ctx, on) {
  // hanging crescent ornament (mirrored on the copy)
  line(ctx, 450, 0, 450, 62, '#e0b060', 3);
  ctx.save();
  ctx.translate(450, 100);
  ctx.scale(on('moon-flip') ? -1 : 1, 1);
  glow(ctx, 0, 0, 64, 'rgba(255,225,150,0.45)', 1);
  circle(ctx, 0, 0, 31, '#ffe08a', '#7a5412', 3);
  circle(ctx, 10, -5, 27, '#6b1c3e');
  circle(ctx, 0, 0, 31, null, '#7a5412', 3);
  // tiny face on the visible crescent: closed eye + smile on the left tip
  path(ctx, [[-22, -6], [-18, -2], [-14, -6]], '#7a5412', 2.4);
  path(ctx, [[-22, 8], [-17, 12], [-11, 9]], '#7a5412', 2.4);
  // ring cap
  fillRR(ctx, -7, -38, 14, 9, 3, P.gold);
  ctx.restore();
}

function drawElephant(ctx, on) {
  // shadow
  ellipse(ctx, 160, 540, 110, 16, 'rgba(10,4,16,0.5)');
  // tail
  path(ctx, [[64, 420], [44, 438], [48, 460]], '#5a6478', 7);
  ellipse(ctx, 49, 464, 5, 9, '#3a4254');
  // back legs
  fillRR(ctx, 90, 468, 34, 66, 12, '#6f7a90');
  strokeRR(ctx, 90, 468, 34, 66, 12, '#2a3040', 3);
  fillRR(ctx, 132, 472, 32, 64, 12, '#7a869c');
  strokeRR(ctx, 132, 472, 32, 64, 12, '#2a3040', 3);
  // body
  const bg = ctx.createLinearGradient(0, 368, 0, 500);
  bg.addColorStop(0, '#9aa6bc');
  bg.addColorStop(0.55, '#7f8ba2');
  bg.addColorStop(1, '#5c6880');
  ellipse(ctx, 152, 434, 88, 64, bg, '#2a3040', 4);
  // front legs
  fillRR(ctx, 172, 474, 36, 62, 12, '#8a96ac');
  strokeRR(ctx, 172, 474, 36, 62, 12, '#2a3040', 3);
  fillRR(ctx, 212, 470, 32, 64, 12, '#7a869c');
  strokeRR(ctx, 212, 470, 32, 64, 12, '#2a3040', 3);
  // toenails
  for (const [tx, ty] of [[98, 528], [108, 530], [140, 530], [150, 532], [180, 530], [190, 532], [222, 528], [232, 530]]) {
    ellipse(ctx, tx, ty, 5, 4, '#e8e2d0', '#2a3040', 1.4);
  }
  // belly highlight
  ellipse(ctx, 150, 470, 56, 22, 'rgba(255,255,255,0.1)');
  // head
  circle(ctx, 218, 396, 46, '#8a96ac', '#2a3040', 4);
  // ear (big, overlapping)
  ctx.save();
  ctx.translate(190, 392);
  ctx.rotate(-0.15);
  ellipse(ctx, 0, 0, 34, 46, '#73809a', '#2a3040', 4);
  ellipse(ctx, 2, 4, 22, 32, 'rgba(200,130,150,0.45)', null, 0);
  ctx.restore();
  // eye
  circle(ctx, 236, 386, 4.5, '#141824');
  circle(ctx, 237.5, 384.5, 1.6, '#ffffff');
  // trunk curling up from the head
  ctx.beginPath();
  ctx.moveTo(250, 414);
  ctx.bezierCurveTo(276, 452, 300, 440, 288, 404);
  ctx.bezierCurveTo(282, 386, 296, 376, 302, 368);
  ctx.strokeStyle = '#2a3040';
  ctx.lineWidth = 30;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.strokeStyle = '#8a96ac';
  ctx.lineWidth = 23;
  ctx.stroke();
  // trunk wrinkles
  ctx.strokeStyle = 'rgba(42,48,64,0.45)';
  ctx.lineWidth = 3;
  for (const [wx, wy] of [[264, 428], [278, 428], [290, 420], [288, 402], [292, 386]]) {
    line(ctx, wx - 9, wy, wx + 9, wy + 2, 'rgba(42,48,64,0.45)', 3);
  }
  // open trunk tip
  ellipse(ctx, 303, 365, 9, 6, '#3a4254', '#1a2030', 2.2, 0.4);
  // tusk: present on the original, gone on the copy
  if (!on('tusk')) {
    ctx.beginPath();
    ctx.moveTo(240, 430);
    ctx.quadraticCurveTo(262, 442, 280, 418);
    ctx.strokeStyle = '#3a3228';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.strokeStyle = '#fbf3dc';
    ctx.lineWidth = 9;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  // festive headdress
  fillRR(ctx, 196, 356, 46, 12, 5, P.gold);
  strokeRR(ctx, 196, 356, 46, 12, 5, '#7a5412', 2.2);
  for (const [fx, fy, col] of [[206, 354, P.rose], [222, 350, P.teal], [238, 354, P.rose]]) {
    circle(ctx, fx, fy, 6, col, '#3a1a1a', 1.8);
  }
}

function drawZebra(ctx, on) {
  ellipse(ctx, 400, 540, 86, 14, 'rgba(10,4,16,0.5)');
  // legs
  for (const lx of [352, 382, 416, 444]) {
    fillRR(ctx, lx, 474, 16, 58, 6, '#f7f3ea');
    strokeRR(ctx, lx, 474, 16, 58, 6, '#2a2a36', 3);
    ctx.fillStyle = '#2a2a36';
    ctx.fillRect(lx + 2, 492, 12, 6);
    ctx.fillRect(lx + 2, 510, 12, 6);
    ellipse(ctx, lx + 8, 532, 9, 5, '#2a2a36');
  }
  // tail
  path(ctx, [[338, 418], [324, 448], [332, 474]], '#f7f3ea', 6);
  ctx.save();
  ctx.setLineDash([]);
  path(ctx, [[338, 418], [324, 448], [332, 474]], '#2a2a36', 2.5);
  ctx.restore();
  ellipse(ctx, 333, 480, 4.5, 9, '#2a2a36');
  // body
  ellipse(ctx, 398, 432, 68, 40, '#f7f3ea', '#2a2a36', 4);
  // stripes on body
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(398, 432, 66, 38, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#2a2a36';
  for (let i = 0; i < 7; i++) {
    const sx = 344 + i * 18;
    ctx.beginPath();
    ctx.moveTo(sx - 6, 396);
    ctx.quadraticCurveTo(sx + 4, 432, sx - 6, 470);
    ctx.lineTo(sx + 2, 470);
    ctx.quadraticCurveTo(sx + 12, 432, sx + 2, 396);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  // neck
  polygon(ctx, [[430, 410], [446, 336], [484, 344], [468, 426], [440, 448]], '#f7f3ea', '#2a2a36', 4);
  // mane
  for (let i = 0; i < 5; i++) {
    fillRR(ctx, 442 + i * 7, 326 - i * 0.5 + i * 3, 7, 22, 3, '#2a2a36');
  }
  // neck stripes
  for (let i = 0; i < 4; i++) {
    const t = i / 4;
    line(ctx, 446 + t * 26, 344 + t * 58, 440 + t * 26, 356 + t * 58, '#2a2a36', 5);
  }
  // head
  ctx.save();
  ctx.translate(478, 336);
  ctx.rotate(0.32);
  ellipse(ctx, 0, 0, 30, 19, '#f7f3ea', '#2a2a36', 3.5);
  ellipse(ctx, 26, 4, 13, 11, '#d8d2c4', '#2a2a36', 3);
  // ears
  polygon(ctx, [[-8, -16], [-2, -38], [8, -17]], '#f7f3ea', '#2a2a36', 3);
  polygon(ctx, [[8, -17], [16, -36], [22, -12]], '#f7f3ea', '#2a2a36', 3);
  // stripes on face
  line(ctx, -10, -12, -4, 4, '#2a2a36', 4);
  line(ctx, 2, -16, 8, 0, '#2a2a36', 4);
  // eye
  circle(ctx, 4, -4, 4, '#1a1a24');
  circle(ctx, 5.5, -5.5, 1.4, '#ffffff');
  circle(ctx, 30, 2, 3, '#2a2a36');
  ctx.restore();
  // saddle blanket: teal with gold trim, only on the original
  if (!on('zebra-blanket')) {
    ctx.save();
    ctx.translate(392, 396);
    ctx.rotate(-0.06);
    fillRR(ctx, -36, -17, 72, 38, 9, P.teal);
    strokeRR(ctx, -36, -17, 72, 38, 9, '#0e3a44', 3.5);
    fillRR(ctx, -30, -11, 60, 26, 5, null);
    strokeRR(ctx, -30, -11, 60, 26, 5, P.gold, 3);
    // diamond motif
    polygon(ctx, [[0, -8], [11, 2], [0, 12], [-11, 2]], P.gold, '#7a5412', 2);
    circle(ctx, 0, 2, 3, P.rose);
    // tassels along the bottom
    for (let i = 0; i < 6; i++) {
      line(ctx, -28 + i * 11.2, 21, -28 + i * 11.2, 29, P.gold, 3);
      circle(ctx, -28 + i * 11.2, 30, 2.4, P.gold);
    }
    ctx.restore();
  }
}

function drawTopHat(ctx, on) {
  // small drum pedestal
  const cx = 330;
  ellipse(ctx, cx, 524, 48, 14, 'rgba(10,4,16,0.5)');
  fillRR(ctx, cx - 42, 480, 84, 42, 8, '#e8dfc8');
  strokeRR(ctx, cx - 42, 480, 84, 42, 8, '#3a2a2a', 3.5);
  for (const y of [492, 506]) {
    fillRR(ctx, cx - 42, y, 84, 7, 0, '#c8324a');
  }
  ellipse(ctx, cx, 480, 42, 12, '#f7edd8', '#3a2a2a', 3.5);
  ellipse(ctx, cx, 520, 42, 12, '#d8cfb8', '#3a2a2a', 3.5);
  // cane leaning on the drum
  line(ctx, cx + 36, 520, cx + 60, 428, '#2a1c14', 9);
  line(ctx, cx + 36, 520, cx + 60, 428, '#5a3a1e', 5);
  ctx.beginPath();
  ctx.arc(cx + 66, 424, 10, Math.PI * 0.2, Math.PI * 1.4);
  ctx.strokeStyle = '#f5c451';
  ctx.lineWidth = 7;
  ctx.stroke();
  // top hat on the drum
  const bandCol = on('hat-band') ? '#8a6ad0' : P.gold;
  // brim
  ellipse(ctx, cx, 478, 46, 12, '#1c1826', '#0a0810', 3.5);
  ellipse(ctx, cx, 474, 46, 12, '#2a2438', '#0a0810', 3.5);
  // crown
  ctx.beginPath();
  ctx.moveTo(cx - 30, 474);
  ctx.lineTo(cx - 34, 410);
  ctx.quadraticCurveTo(cx, 398, cx + 34, 410);
  ctx.lineTo(cx + 30, 474);
  ctx.closePath();
  const hatG = ctx.createLinearGradient(cx - 34, 0, cx + 34, 0);
  hatG.addColorStop(0, '#181422');
  hatG.addColorStop(0.45, '#3a3350');
  hatG.addColorStop(1, '#120f1c');
  ctx.fillStyle = hatG;
  ctx.fill();
  ctx.strokeStyle = '#0a0810';
  ctx.lineWidth = 4;
  ctx.stroke();
  // top ellipse
  ellipse(ctx, cx, 410, 34, 10, '#2e2844', '#0a0810', 3);
  // hat band
  ctx.save();
  ctx.beginPath();
  ctx.rect(cx - 34, 440, 68, 18);
  ctx.clip();
  fillRR(ctx, cx - 40, 444, 80, 16, 2, bandCol);
  strokeRR(ctx, cx - 40, 444, 80, 16, 2, 'rgba(30,16,6,0.6)', 2);
  ctx.restore();
  // buckle
  fillRR(ctx, cx - 8, 444, 16, 16, 3, '#fff3c4');
  strokeRR(ctx, cx - 8, 444, 16, 16, 3, '#5a3a10', 2.2);
  fillRR(ctx, cx - 3.5, 448, 7, 8, 2, bandCol);
  // shine on crown
  line(ctx, cx - 22, 420, cx - 20, 462, 'rgba(255,255,255,0.18)', 5);
}

function drawBalloon(ctx, x, y, r, col, light) {
  glow(ctx, x, y, r * 2, col, 0.18);
  // string
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r * 1.05);
  g.addColorStop(0, light);
  g.addColorStop(0.55, col);
  g.addColorStop(1, '#2a1a30');
  ctx.beginPath();
  ctx.ellipse(x, y, r * 0.86, r, 0, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = 'rgba(30,10,30,0.65)';
  ctx.lineWidth = 3;
  ctx.stroke();
  // knot
  polygon(ctx, [[x - 5, y + r - 2], [x + 5, y + r - 2], [x, y + r + 8]], col, 'rgba(30,10,30,0.65)', 2.2);
  // highlight
  ellipse(ctx, x - r * 0.32, y - r * 0.38, r * 0.18, r * 0.28, 'rgba(255,255,255,0.55)', null, 0, -0.5);
  line(ctx, x, y + r + 8, 622, 424, 'rgba(240,225,190,0.75)', 1.8);
}

function drawBalloons(ctx, on) {
  // weight tied on the ring
  fillRR(ctx, 604, 500, 36, 28, 7, '#3a4a5a');
  strokeRR(ctx, 604, 500, 36, 28, 7, '#101820', 3);
  polygon(ctx, [[612, 500], [632, 500], [622, 482]], '#3a4a5a', '#101820', 3);
  line(ctx, 622, 484, 622, 424, 'rgba(240,225,190,0.85)', 2.2);
  circle(ctx, 622, 424, 5, P.gold, '#5a3a10', 2);
  drawBalloon(ctx, 590, 312, 28, P.gold, '#fff3c4');
  drawBalloon(ctx, 654, 300, 30, P.rose, '#ffd0d8');
  drawBalloon(ctx, 614, 280, 26, P.teal, '#c8f8ff');
  // the top violet balloon is missing on the copy
  if (!on('balloon')) drawBalloon(ctx, 624, 236, 30, P.violet, '#eadfff');
}

function drawLion(ctx, on) {
  const cx = 748;
  // pedestal drum
  ellipse(ctx, cx, 540, 62, 14, 'rgba(10,4,16,0.55)');
  fillRR(ctx, cx - 52, 480, 104, 56, 10, '#e8dfc8');
  strokeRR(ctx, cx - 52, 480, 104, 56, 10, '#2a1a20', 4);
  for (const y of [492, 510]) {
    fillRR(ctx, cx - 52, y, 104, 8, 0, '#c8324a');
    for (let k = 0; k < 13; k++) circle(ctx, cx - 46 + k * 7.7, y + 4, 1.6, 'rgba(255,240,200,0.65)');
  }
  ellipse(ctx, cx, 480, 52, 14, '#f7edd8', '#2a1a20', 4);
  ellipse(ctx, cx, 534, 52, 14, '#d8cfb8', '#2a1a20', 4);
  // gold stars on the drum
  for (const sx of [cx - 30, cx, cx + 30]) {
    star(ctx, sx, 478, 5, 6, 2.6, P.gold, '#5a3a10', 1.4);
  }
  // tail
  path(ctx, [[cx + 34, 462], [cx + 64, 466], [cx + 68, 440], [cx + 54, 432]], '#d9a441', 9);
  ellipse(ctx, cx + 52, 430, 7, 10, '#8a4a1c', null, 0, 0.4);
  // body
  ellipse(ctx, cx, 452, 36, 40, '#d9a441', '#4a2a12', 4);
  ellipse(ctx, cx, 462, 20, 26, '#f0c878');
  // front paws
  for (const px of [cx - 20, cx + 20]) {
    fillRR(ctx, px - 11, 474, 22, 16, 6, '#e0b050');
    strokeRR(ctx, px - 11, 474, 22, 16, 6, '#4a2a12', 3);
    for (const tx of [-5, 0, 5]) line(ctx, px + tx, 476, px + tx, 486, 'rgba(74,42,18,0.55)', 2);
  }
  // mane: golden on the original, magenta on the copy
  const maneCol = on('lion-mane') ? '#c0509a' : '#e0962e';
  const maneDark = on('lion-mane') ? '#5a1848' : '#6b3e0e';
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    ellipse(ctx, cx + Math.cos(a) * 38, 388 + Math.sin(a) * 38, 20, 15, maneCol, maneDark, 3, a);
  }
  circle(ctx, cx, 388, 42, maneCol, maneDark, 3.5);
  // face
  circle(ctx, cx, 390, 27, '#f0c070', '#4a2a12', 3);
  // ears
  circle(ctx, cx - 22, 366, 8, '#e0b050', '#4a2a12', 2.5);
  circle(ctx, cx + 22, 366, 8, '#e0b050', '#4a2a12', 2.5);
  // eyes
  circle(ctx, cx - 10, 384, 3.6, '#2a1808');
  circle(ctx, cx + 10, 384, 3.6, '#2a1808');
  circle(ctx, cx - 8.8, 382.8, 1.2, '#ffffff');
  circle(ctx, cx + 11.2, 382.8, 1.2, '#ffffff');
  // muzzle
  ellipse(ctx, cx, 402, 15, 11, '#fbe6c0', null, 0);
  polygon(ctx, [[cx - 5, 396], [cx + 5, 396], [cx, 402]], '#5a3010');
  path(ctx, [[cx, 402], [cx, 407], [cx - 5, 408]], '#5a3010', 2.2);
  path(ctx, [[cx, 407], [cx + 5, 408]], '#5a3010', 2.2);
  // whiskers
  for (const s of [-1, 1]) {
    line(ctx, cx + s * 12, 402, cx + s * 28, 398, 'rgba(255,250,235,0.8)', 1.6);
    line(ctx, cx + s * 12, 406, cx + s * 28, 408, 'rgba(255,250,235,0.8)', 1.6);
  }
}

function drawParrot(ctx, on) {
  // perch stand
  ellipse(ctx, 852, 538, 34, 8, 'rgba(10,4,16,0.5)');
  line(ctx, 852, 470, 852, 286, '#2a1c14', 9);
  line(ctx, 852, 470, 852, 286, '#7a5430', 5);
  line(ctx, 820, 470, 884, 470, '#2a1c14', 8);
  ellipse(ctx, 852, 472, 28, 8, '#7a5430', '#1a1008', 3);
  // perch bar
  fillRR(ctx, 810, 338, 70, 10, 5, '#7a5430');
  strokeRR(ctx, 810, 338, 70, 10, 5, '#1a1008', 2.5);
  // tail feathers
  polygon(ctx, [[842, 356], [862, 400], [874, 396], [856, 352]], '#2a8a5a', '#0e3a22', 2.5);
  polygon(ctx, [[848, 354], [870, 392], [880, 384], [860, 348]], '#c8324a', '#4a0e16', 2.5);
  // body
  const g = ctx.createLinearGradient(830, 300, 856, 356);
  g.addColorStop(0, '#6fd68a');
  g.addColorStop(0.6, '#2f9a5a');
  g.addColorStop(1, '#17603a');
  ellipse(ctx, 838, 324, 19, 30, g, '#0e3a22', 3.5);
  // belly
  ellipse(ctx, 832, 332, 10, 18, 'rgba(255,240,170,0.55)');
  // wing: teal on the original, rose on the copy
  const wingCol = on('parrot-wing') ? P.rose : P.teal;
  const wingDark = on('parrot-wing') ? '#7a2038' : '#0e4a5a';
  ellipse(ctx, 846, 326, 12, 23, wingCol, wingDark, 3, 0.18);
  for (let i = 0; i < 3; i++) {
    line(ctx, 840, 316 + i * 8, 852, 322 + i * 8, wingDark, 2);
  }
  // head
  circle(ctx, 832, 294, 16, '#3fae6a', '#0e3a22', 3.2);
  // crest
  ellipse(ctx, 840, 278, 5, 11, P.gold, '#7a5412', 2, 0.4);
  ellipse(ctx, 828, 276, 5, 10, P.rose, '#6b1a2a', 2, -0.1);
  // eye
  circle(ctx, 836, 290, 5, '#fff3d8', '#0e3a22', 1.8);
  circle(ctx, 836.5, 290, 2.6, '#1a1208');
  circle(ctx, 837.4, 289.2, 0.9, '#ffffff');
  // beak
  ctx.beginPath();
  ctx.moveTo(818, 290);
  ctx.quadraticCurveTo(800, 296, 806, 312);
  ctx.quadraticCurveTo(816, 306, 820, 300);
  ctx.closePath();
  ctx.fillStyle = '#f5c451';
  ctx.fill();
  ctx.strokeStyle = '#5a3a10';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  // feet
  for (const fx of [832, 844]) {
    path(ctx, [[fx, 348], [fx, 336], [fx + 6, 338]], '#d98a3a', 3.2);
    path(ctx, [[fx, 336], [fx - 6, 338]], '#d98a3a', 3.2);
  }
  // little cage ring hanging from the perch
  circle(ctx, 822, 362, 8, null, P.gold, 3);
  circle(ctx, 822, 372, 4, P.gold, '#5a3a10', 1.8);
}

function drawMonkey(ctx, on) {
  const cx = 580;
  // circus ball
  ellipse(ctx, cx, 542, 30, 8, 'rgba(10,4,16,0.5)');
  circle(ctx, cx, 518, 27, '#e8dfc8', '#2a1a20', 3.5);
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, 518, 26, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#c8324a';
  ctx.fillRect(cx - 28, 494, 56, 9);
  ctx.fillRect(cx - 28, 530, 56, 9);
  ctx.restore();
  circle(ctx, cx, 518, 27, null, '#2a1a20', 3.5);
  ellipse(ctx, cx - 10, 508, 8, 5, 'rgba(255,255,255,0.45)');
  // monkey mirrored on the copy
  ctx.save();
  ctx.translate(cx, 0);
  ctx.scale(on('monkey-tail') ? -1 : 1, 1);
  ctx.translate(-cx, 0);
  // tail curls to the right
  ctx.beginPath();
  ctx.moveTo(cx + 14, 498);
  ctx.bezierCurveTo(cx + 44, 494, cx + 46, 464, cx + 26, 466);
  ctx.bezierCurveTo(cx + 14, 468, cx + 22, 480, cx + 30, 476);
  ctx.strokeStyle = '#3a2210';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.strokeStyle = '#8a5a2e';
  ctx.lineWidth = 7;
  ctx.stroke();
  // body
  ellipse(ctx, cx, 494, 19, 22, '#8a5a2e', '#3a2210', 3.2);
  ellipse(ctx, cx, 498, 11, 14, '#e0b878');
  // arms
  path(ctx, [[cx - 14, 488], [cx - 26, 502], [cx - 18, 510]], '#3a2210', 10);
  path(ctx, [[cx - 14, 488], [cx - 26, 502], [cx - 18, 510]], '#8a5a2e', 6);
  path(ctx, [[cx + 14, 488], [cx + 26, 502], [cx + 18, 510]], '#3a2210', 10);
  path(ctx, [[cx + 14, 488], [cx + 26, 502], [cx + 18, 510]], '#8a5a2e', 6);
  // feet
  ellipse(ctx, cx - 12, 514, 8, 5, '#e0b878', '#3a2210', 2.2);
  ellipse(ctx, cx + 12, 514, 8, 5, '#e0b878', '#3a2210', 2.2);
  // head
  circle(ctx, cx, 464, 18, '#8a5a2e', '#3a2210', 3.2);
  circle(ctx, cx - 18, 464, 8, '#8a5a2e', '#3a2210', 2.8);
  circle(ctx, cx + 18, 464, 8, '#8a5a2e', '#3a2210', 2.8);
  circle(ctx, cx - 18, 464, 4, '#e0b878');
  circle(ctx, cx + 18, 464, 4, '#e0b878');
  ellipse(ctx, cx, 468, 13, 12, '#e0b878');
  // face
  circle(ctx, cx - 6, 462, 2.6, '#1a1208');
  circle(ctx, cx + 6, 462, 2.6, '#1a1208');
  circle(ctx, cx - 5.2, 461.2, 0.9, '#ffffff');
  circle(ctx, cx + 6.8, 461.2, 0.9, '#ffffff');
  path(ctx, [[cx - 6, 472], [cx, 476], [cx + 6, 472]], '#3a2210', 2.4);
  // tiny fez
  fillRR(ctx, cx - 9, 444, 18, 12, 3, '#c8324a');
  strokeRR(ctx, cx - 9, 444, 18, 12, 3, '#4a0e16', 2);
  line(ctx, cx, 444, cx, 434, P.gold, 2.5);
  circle(ctx, cx, 433, 3, P.gold);
  ctx.restore();
}

function drawPopcornCart(ctx, on) {
  const x0 = 58;
  const y0 = 486;
  const w = 112;
  const h = 76;
  // wheels
  for (const wx of [x0 + 20, x0 + w - 20]) {
    circle(ctx, wx, y0 + h + 4, 15, '#1c1424', '#0a0810', 3.5);
    circle(ctx, wx, y0 + h + 4, 8, null, P.gold, 3);
    circle(ctx, wx, y0 + h + 4, 3, P.gold);
  }
  // cart body with stripes
  const stripes = 6;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    let col = i % 2 === 0 ? '#c8324a' : P.cream;
    if (i === 2 && on('popcorn-stripe')) col = P.teal;
    ctx.fillStyle = col;
    ctx.fillRect(x0 + i * sw + 2, y0, sw, h);
  }
  // rounded frame + shadows
  ctx.save();
  ctx.strokeStyle = 'rgba(20,8,16,0.35)';
  ctx.lineWidth = 3;
  for (let i = 1; i < stripes; i++) line(ctx, x0 + i * sw + 2, y0 + 4, x0 + i * sw + 2, y0 + h - 4, 'rgba(20,8,16,0.3)', 3);
  ctx.restore();
  strokeRR(ctx, x0, y0, w, h, 10, '#2a1420', 4.5);
  fillRR(ctx, x0, y0 + h - 22, w, 22, 6, 'rgba(30,10,20,0.35)');
  strokeRR(ctx, x0, y0 + h - 22, w, 22, 6, 'rgba(30,10,20,0.55)', 3);
  text(ctx, 'POPCORN', x0 + w / 2, y0 + h - 10, { size: 12, fill: '#fff3d8', font: 'Georgia, serif', stroke: 'rgba(60,10,20,0.8)', lw: 3 });
  // handle
  path(ctx, [[x0 + w, y0 + 18], [x0 + w + 26, y0 + 12], [x0 + w + 26, y0 + 40]], '#2a1420', 7);
  path(ctx, [[x0 + w, y0 + 18], [x0 + w + 26, y0 + 12], [x0 + w + 26, y0 + 40]], '#8a5a2e', 3.5);
  // ruffled canopy strip on top
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.arc(x0 + 8 + i * 13.5, y0 - 2, 8, 0, Math.PI);
    ctx.fillStyle = i % 2 === 0 ? P.gold : P.cream;
    ctx.fill();
    ctx.strokeStyle = '#3a1a08';
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }
  // big popcorn tub
  const tx = x0 + w / 2;
  const ty = y0 - 14;
  // puffs
  for (const [dx, dy, pr] of [[-26, -26, 14], [-8, -36, 16], [12, -32, 15], [28, -24, 13], [-14, -18, 12], [6, -20, 13], [24, -12, 11], [-30, -12, 11]]) {
    circle(ctx, tx + dx, ty + dy, pr, '#fff0c4', '#a8782a', 2.4);
    circle(ctx, tx + dx - pr * 0.3, ty + dy - pr * 0.3, pr * 0.35, '#ffd98a');
  }
  // tub
  polygon(ctx, [[tx - 32, ty - 18], [tx + 32, ty - 18], [tx + 24, ty + 22], [tx - 24, ty + 22]], P.cream, '#3a1a08', 3.2);
  for (const k of [-18, 0, 18]) {
    line(ctx, tx + k - 2, ty - 16, tx + k * 0.8, ty + 20, '#c8324a', 5);
  }
  ellipse(ctx, tx, ty - 18, 32, 8, '#fff0c4', '#3a1a08', 3);
}

export default {
  name: 'menagerie',
  title: 'The Midnight Menagerie',
  wingIndex: 2,
  blurb: 'The big top glows after midnight.',
  time: 45,
  seed: 108,
  diffs: [
    { id: 'moon-flip', label: 'the hanging crescent moon is mirrored', x: 450, y: 100, r: 40 },
    { id: 'bunting-star', label: 'a star is missing from the bunting', x: Math.round(DIFF_STAR.x), y: Math.round(DIFF_STAR.y), r: 28 },
    { id: 'tusk', label: "the elephant's tusk is gone", x: 256, y: 424, r: 30 },
    { id: 'zebra-blanket', label: 'the zebra lost its teal saddle blanket', x: 398, y: 414, r: 36 },
    { id: 'hat-band', label: "the top hat's band changed colour", x: 330, y: 468, r: 34 },
    { id: 'balloon', label: 'the violet balloon floated away', x: 624, y: 236, r: 36 },
    { id: 'lion-mane', label: "the lion's mane turned magenta", x: 748, y: 388, r: 48 },
    { id: 'parrot-wing', label: "the parrot's wing turned rose", x: 846, y: 326, r: 34 },
    { id: 'monkey-tail', label: 'the monkey is facing the other way', x: 580, y: 480, r: 34 },
    { id: 'popcorn-stripe', label: 'a popcorn cart stripe changed to teal', x: 106, y: 520, r: 36 },
  ],
  draw(ctx, on, seed) {
    const rng = createRng(seed || 108);
    ctx.save();
    drawTent(ctx, rng);
    drawBunting(ctx, on);
    drawMoonOrnament(ctx, on);
    drawElephant(ctx, on);
    drawZebra(ctx, on);
    drawTopHat(ctx, on);
    drawBalloons(ctx, on);
    drawLion(ctx, on);
    drawParrot(ctx, on);
    drawMonkey(ctx, on);
    drawPopcornCart(ctx, on);
    // floating gold dust in the spotlight
    flecks(ctx, rng, 34, 120, 120, 660, 380, 0.8, 2.2, 'rgba(255,230,170,0.55)', 0.9);
    fourPointStar(ctx, 660, 160, 5, 'rgba(255,240,200,0.8)', 0.9);
    fourPointStar(ctx, 200, 220, 4.5, 'rgba(255,240,200,0.75)', 0.9);
    // vignette
    const vg = ctx.createRadialGradient(450, 320, 300, 450, 320, 690);
    vg.addColorStop(0, 'rgba(16,4,20,0)');
    vg.addColorStop(1, 'rgba(16,4,20,0.55)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, 900, 620);
    ctx.restore();
  },
};
