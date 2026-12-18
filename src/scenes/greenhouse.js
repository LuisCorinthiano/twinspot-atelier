// Twinspot Atelier scene code reused from TWINSPOT v3. Original TWINSPOT code, (c) 2026 Luis Corinthiano, MIT License.
// Scene 5 — The Alchemist's Greenhouse: a glasshouse where botany meets bubbling brass.
// Named objects: glass roof panes and iron arches, sun shafts, hanging vine strands, butterfly,
// venus flytrap in a terracotta pot, potted fern, orchid on a pedestal, watering can, workbench,
// brass lantern, mortar and pestle, spellbook, iron cauldron with brew, glowing mushrooms on a log,
// potion hutch with coloured flasks, checkered tile floor.
import {
  createRng, fillRR, strokeRR, circle, ellipse, polygon, line, path, linear, radial, glow, star, fourPointStar, text, cloud, lerp, flecks,
} from './helpers.js';

const P = {
  jade: '#2f8a6a',
  emerald: '#1f5f4a',
  teal: '#3fbfa8',
  copper: '#c9783a',
  amber: '#ffb347',
  violet: '#b58cff',
  cream: '#f3e6c8',
  ink: '#12241e',
  terracotta: '#c86a3c',
};

function drawGlasshouse(ctx, rng) {
  // glass backdrop
  ctx.fillStyle = linear(ctx, 0, 0, 0, 480, [[0, '#123a4a'], [0.4, '#1f5f5a'], [1, '#2f8068']]);
  ctx.fillRect(0, 0, 900, 480);
  // outside foliage blobs beyond the glass
  for (const [x, y, r, c] of [[80, 300, 110, '#1c5548'], [300, 380, 100, '#1a5044'], [600, 360, 130, '#1f5f4c'], [840, 300, 120, '#1b5848'], [450, 430, 140, '#1a5346']]) {
    circle(ctx, x, y, r, c);
  }
  // sky glow near the roof
  glow(ctx, 300, 40, 320, 'rgba(255,220,140,0.35)', 1);
  // sun shafts angling through the panes
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(255,230,160,${0.1 - i * 0.015})`;
    ctx.beginPath();
    ctx.moveTo(220 + i * 90, 0);
    ctx.lineTo(300 + i * 90, 0);
    ctx.lineTo(560 + i * 110, 480);
    ctx.lineTo(420 + i * 110, 480);
    ctx.closePath();
    ctx.fill();
  }
  // iron mullion grid
  ctx.strokeStyle = '#0e2622';
  ctx.lineWidth = 8;
  for (let x = 0; x <= 900; x += 112.5) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 470);
    ctx.stroke();
  }
  ctx.lineWidth = 7;
  for (let y = 90; y <= 470; y += 95) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(900, y);
    ctx.stroke();
  }
  // central fanlight arch
  ctx.save();
  ctx.strokeStyle = '#0e2622';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(450, 470, 360, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();
  ctx.lineWidth = 6;
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * 1.12 + (i / 8) * Math.PI * 0.76;
    ctx.beginPath();
    ctx.moveTo(450 + Math.cos(a) * 300, 470 + Math.sin(a) * 300);
    ctx.lineTo(450 + Math.cos(a) * 360, 470 + Math.sin(a) * 360);
    ctx.stroke();
  }
  ctx.restore();
  // glass sheen
  ctx.save();
  ctx.globalAlpha = 0.12;
  ctx.strokeStyle = '#d6fff4';
  ctx.lineWidth = 20;
  for (const x of [60, 285, 510]) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x - 90, 460);
    ctx.stroke();
  }
  ctx.restore();
  // low mossy wall band
  ctx.fillStyle = '#123028';
  ctx.fillRect(0, 462, 900, 58);
  ctx.fillStyle = 'rgba(80,150,120,0.22)';
  for (let i = 0; i < 30; i++) {
    ellipse(ctx, rng() * 900, 466 + rng() * 10, 14 + rng() * 18, 6, 'rgba(80,160,120,0.22)');
  }
  // stone kerb
  fillRR(ctx, 0, 512, 900, 10, 0, '#0a1c18');
  // checkered tile floor
  const tile = 44;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 22; c++) {
      const x = c * tile - (r % 2) * tile / 2;
      const y = 522 + r * 34;
      ctx.fillStyle = (r + c) % 2 === 0 ? '#6b4434' : '#4f3a2e';
      ctx.fillRect(x, y, tile, 34);
      ctx.strokeStyle = 'rgba(10,20,16,0.35)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, tile, 34);
    }
  }
  // central runner
  polygon(ctx, [[300, 522], [600, 522], [680, 620], [220, 620]], 'rgba(200,150,90,0.16)');
  ctx.fillStyle = 'rgba(10,24,20,0.5)';
  ctx.fillRect(0, 620, 900, 0);
}

function drawHangingVine(ctx, x, len, leafColor = '#4fbf7a', potted = false) {
  // iron hook
  line(ctx, x - 12, 0, x, 26, '#0e2622', 5);
  ctx.beginPath();
  ctx.arc(x + 6, 26, 9, Math.PI, Math.PI * 0.1, false);
  ctx.strokeStyle = '#0e2622';
  ctx.lineWidth = 4;
  ctx.stroke();
  // rope
  line(ctx, x, 34, x, 46, '#a89060', 3);
  if (potted) {
    polygon(ctx, [[x - 20, 46], [x + 20, 46], [x + 14, 72], [x - 14, 72]], P.terracotta, '#4a2414', 2.5);
    fillRR(ctx, x - 23, 42, 46, 8, 3, '#d97c4a');
  }
  // wavy main vine
  ctx.beginPath();
  ctx.moveTo(x, potted ? 70 : 44);
  for (let i = 1; i <= 10; i++) {
    const t = i / 10;
    ctx.lineTo(x + Math.sin(t * 6 + x) * 12, (potted ? 70 : 44) + t * len);
  }
  ctx.strokeStyle = '#173a26';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.strokeStyle = leafColor;
  ctx.lineWidth = 3.2;
  ctx.stroke();
  // leaves
  for (let i = 1; i <= 9; i++) {
    const t = i / 10;
    const px = x + Math.sin(t * 6 + x) * 12;
    const py = (potted ? 70 : 44) + t * len;
    const dir = i % 2 === 0 ? 1 : -1;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(dir * 0.7);
    ellipse(ctx, dir * 15, 0, 15, 6.5, i % 3 === 0 ? '#6fd694' : leafColor, '#0e3320', 1.6);
    ctx.restore();
  }
  // tip bud
  const ty = (potted ? 70 : 44) + len;
  circle(ctx, x, ty + 4, 5, '#9be0a8', '#173a26', 1.6);
}

function drawVines(ctx, on) {
  drawHangingVine(ctx, 96, 120, '#4fbf7a');
  drawHangingVine(ctx, 244, 92, '#3fae88', true);
  // the middle-right strand is missing on the copy
  if (!on('vine-missing')) drawHangingVine(ctx, 690, 128, '#5fc98a');
  drawHangingVine(ctx, 830, 86, '#3fae88', true);
}

function drawButterfly(ctx, on) {
  const cx = 420;
  const cy = 152;
  const fx = on('butterfly-flip') ? -1 : 1;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(fx, 1);
  ctx.rotate(-0.18);
  const wing = (pts, col1, col2) => {
    ctx.beginPath();
    pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.quadraticCurveTo(px, py, px, py)));
    ctx.closePath();
    ctx.fillStyle = col1;
    ctx.fill();
    ctx.strokeStyle = col2;
    ctx.lineWidth = 3;
    ctx.stroke();
  };
  // upper wings
  ellipse(ctx, -26, -16, 30, 24, linear(ctx, -56, -40, 0, 8, [[0, '#e6a8ff'], [0.6, '#9a5ce0'], [1, '#5a2aa0']]), '#2a1046', 3, -0.4);
  ellipse(ctx, 26, -16, 30, 24, linear(ctx, 0, -40, 56, 8, [[0, '#ffb8e0'], [0.6, '#d05aa8'], [1, '#7a2a70']]), '#3a1040', 3, 0.4);
  // lower wings
  ellipse(ctx, -18, 18, 20, 17, '#8f5ad0', '#2a1046', 2.6, 0.3);
  ellipse(ctx, 18, 18, 20, 17, '#c05aa0', '#3a1040', 2.6, -0.3);
  // asymmetric spot pattern so the mirror flip is noticeable
  circle(ctx, -32, -20, 9, '#ffe08a', '#7a4a10', 2);
  circle(ctx, -32, -20, 4, '#5a2a90');
  circle(ctx, 22, -18, 5.5, '#ffe08a', '#7a4a10', 1.8);
  circle(ctx, 34, -8, 3.5, '#fff3c0');
  circle(ctx, -20, 20, 4.5, '#ffe08a');
  circle(ctx, 22, 20, 4.5, '#ffe08a');
  // body + antennae
  ellipse(ctx, 0, 2, 4.5, 22, '#2a1838', '#0e0618', 1.5);
  circle(ctx, 0, -22, 6, '#2a1838');
  path(ctx, [[-2, -27], [-10, -42], [-16, -44]], '#2a1838', 2.2);
  path(ctx, [[2, -27], [10, -42], [16, -44]], '#2a1838', 2.2);
  circle(ctx, -16, -44, 2.4, '#ffe08a');
  circle(ctx, 16, -44, 2.4, '#ffe08a');
  ctx.restore();
  glow(ctx, cx, cy, 56, 'rgba(220,170,255,0.18)', 1);
}

function drawFlytrap(ctx) {
  // terracotta pot
  const px = 130;
  const py = 520;
  ellipse(ctx, px, py - 2, 52, 10, 'rgba(0,0,0,0.35)');
  polygon(ctx, [[px - 46, py - 58], [px + 46, py - 58], [px + 34, py - 4], [px - 34, py - 4]], linear(ctx, px - 46, 0, px + 46, 0, [[0, '#a8542e'], [0.5, '#e08a54'], [1, '#9a4a26']]), '#3a1c0e', 3.5);
  fillRR(ctx, px - 52, py - 66, 104, 14, 6, '#d97c4a');
  strokeRR(ctx, px - 52, py - 66, 104, 14, 6, '#3a1c0e', 3);
  // soil
  ellipse(ctx, px, py - 66, 44, 8, '#2a1a10');
  // stems
  const stem = (x1, y1, x2, y2) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(x1 + (x2 - x1) * 0.2, y1 - (y1 - y2) * 0.7, x2, y2);
    ctx.strokeStyle = '#173a26';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.strokeStyle = '#4fbf7a';
    ctx.lineWidth = 4;
    ctx.stroke();
  };
  // trap jaws
  const trap = (cx, cy, open, rot) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    // outer lobe
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-30, -32, -46, -6);
    ctx.quadraticCurveTo(-30, 12, 0, 0);
    ctx.closePath();
    ctx.fillStyle = '#3fae5a';
    ctx.fill();
    ctx.strokeStyle = '#123a20';
    ctx.lineWidth = 3;
    ctx.stroke();
    // inner red
    ctx.beginPath();
    ctx.moveTo(-4, -2);
    ctx.quadraticCurveTo(-28, -22, -40, -6);
    ctx.quadraticCurveTo(-26, 4, -4, -2);
    ctx.closePath();
    ctx.fillStyle = '#d94f5a';
    ctx.fill();
    // teeth along edge
    ctx.strokeStyle = '#eaf7d0';
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 5; i++) {
      const tx = -10 - i * 7;
      const ty = -14 - i * 1.6;
      line(ctx, tx, ty, tx - 4, ty - 8, '#eaf7d0', 2.2);
    }
    // lower lobe (opens wider on the upper-right trap)
    ctx.save();
    ctx.rotate(open ? 0.75 : 0.35);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-24, 26, -46, 8);
    ctx.quadraticCurveTo(-30, -2, 0, 0);
    ctx.closePath();
    ctx.fillStyle = '#2f9a4e';
    ctx.fill();
    ctx.strokeStyle = '#123a20';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  };
  stem(px - 10, py - 66, px - 44, py - 150);
  stem(px + 8, py - 66, px + 28, py - 190);
  stem(px + 16, py - 66, px + 66, py - 128);
  trap(px - 44, py - 152, false, -0.45);
  trap(px + 30, py - 194, true, -0.2);
  trap(px + 68, py - 130, false, 0.35);
  // little fly near the open trap
  circle(ctx, px + 62, py - 224, 4, '#1a1410');
  ellipse(ctx, px + 56, py - 228, 6, 3, 'rgba(230,240,255,0.7)', null, 0, -0.5);
  ellipse(ctx, px + 68, py - 228, 6, 3, 'rgba(230,240,255,0.7)', null, 0, 0.5);
}

function drawFern(ctx) {
  const px = 52;
  const py = 596;
  ellipse(ctx, px, py - 4, 56, 12, 'rgba(0,0,0,0.4)');
  polygon(ctx, [[px - 44, py - 70], [px + 44, py - 70], [px + 34, py - 6], [px - 34, py - 6]], '#4a5a8a', '#141c34', 3.5);
  fillRR(ctx, px - 50, py - 78, 100, 13, 6, '#6a7ab0');
  strokeRR(ctx, px - 50, py - 78, 100, 13, 6, '#141c34', 3);
  // fronds arcing outward
  for (let k = 0; k < 5; k++) {
    const ang = -Math.PI / 2 + (k - 2) * 0.42;
    const len = 110 + (k % 2) * 26;
    const ex = px + Math.cos(ang) * len;
    const ey = py - 74 + Math.sin(ang) * len;
    const mx = px + Math.cos(ang) * len * 0.55;
    const my = py - 74 + Math.sin(ang) * len * 0.55 - 16;
    ctx.beginPath();
    ctx.moveTo(px, py - 74);
    ctx.quadraticCurveTo(mx, my, ex, ey);
    ctx.strokeStyle = '#173a26';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.strokeStyle = '#3fae6a';
    ctx.lineWidth = 3;
    ctx.stroke();
    for (let i = 2; i <= 7; i++) {
      const t = i / 8;
      const lx = (1 - t) * (1 - t) * px + 2 * (1 - t) * t * mx + t * t * ex;
      const ly = (1 - t) * (1 - t) * (py - 74) + 2 * (1 - t) * t * my + t * t * ey;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(ang + (i % 2 === 0 ? 1.1 : -1.1));
      ellipse(ctx, 10, 0, 13, 5, '#4fbf7a', '#123a20', 1.4);
      ctx.restore();
    }
  }
}

function drawOrchid(ctx, on) {
  const px = 252;
  const py = 540;
  // stone pedestal
  fillRR(ctx, px - 44, py - 40, 88, 40, 5, '#5a6a7a');
  strokeRR(ctx, px - 44, py - 40, 88, 40, 5, '#1c2634', 3);
  fillRR(ctx, px - 52, py - 48, 104, 12, 5, '#8a9ab0');
  strokeRR(ctx, px - 52, py - 48, 104, 12, 5, '#1c2634', 3);
  // pot
  polygon(ctx, [[px - 28, py - 86], [px + 28, py - 86], [px + 20, py - 48], [px - 20, py - 48]], '#d9c8a8', '#4a3a24', 3);
  fillRR(ctx, px - 32, py - 94, 64, 12, 5, '#f0e2c4');
  strokeRR(ctx, px - 32, py - 94, 64, 12, 5, '#4a3a24', 2.5);
  // leaves at the base
  ellipse(ctx, px - 26, py - 104, 30, 10, '#2f8a5a', '#123a20', 2.5, -0.35);
  ellipse(ctx, px + 26, py - 106, 30, 10, '#3fae6a', '#123a20', 2.5, 0.3);
  // stem
  ctx.beginPath();
  ctx.moveTo(px, py - 94);
  ctx.bezierCurveTo(px - 16, py - 140, px + 22, py - 180, px + 6, py - 216);
  ctx.strokeStyle = '#123a20';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.strokeStyle = '#4fbf7a';
  ctx.lineWidth = 4;
  ctx.stroke();
  // blooms
  const bloom = (bx, by, s, rot) => {
    const petal = on('orchid-color') ? '#ff9ac0' : '#fff6e6';
    const petalEdge = on('orchid-color') ? '#a8325a' : '#b09a6a';
    const heart = on('orchid-color') ? '#ffe08a' : '#c05a8a';
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(rot);
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i / 5) * Math.PI * 2);
      ellipse(ctx, 0, -16 * s, 9 * s, 16 * s, petal, petalEdge, 2.4);
      ctx.restore();
    }
    ellipse(ctx, 0, 0, 6.5 * s, 6.5 * s, heart, '#6b2a4a', 2);
    circle(ctx, 0, 0, 2.4 * s, '#ffe08a');
    ctx.restore();
  };
  bloom(px + 6, py - 232, 1.0, 0.2);
  bloom(px - 26, py - 190, 0.82, -0.5);
  bloom(px + 34, py - 176, 0.86, 0.6);
  // bud
  ellipse(ctx, px + 4, py - 268, 6, 12, '#7fd694', '#123a20', 2.2);
  glow(ctx, px + 4, py - 210, 70, on('orchid-color') ? 'rgba(255,150,190,0.18)' : 'rgba(255,245,220,0.16)', 1);
}

function drawWateringCan(ctx, on) {
  const cx = 206;
  const cy = 520;
  const fx = on('watering-can') ? -1 : 1;
  ellipse(ctx, cx, cy + 2, 46, 9, 'rgba(0,0,0,0.35)');
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(fx, 1);
  // handle
  ctx.beginPath();
  ctx.arc(-38, -34, 22, Math.PI * 0.55, Math.PI * 1.5);
  ctx.strokeStyle = '#3a2210';
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.strokeStyle = '#d98a4a';
  ctx.lineWidth = 5;
  ctx.stroke();
  // body
  const g = ctx.createLinearGradient(-36, 0, 36, 0);
  g.addColorStop(0, '#8a4a22');
  g.addColorStop(0.45, '#e09a54');
  g.addColorStop(1, '#9a5426');
  fillRR(ctx, -38, -62, 72, 62, 14, g);
  strokeRR(ctx, -38, -62, 72, 62, 14, '#3a2210', 3.5);
  // rim
  fillRR(ctx, -42, -68, 80, 12, 6, '#c9783a');
  strokeRR(ctx, -42, -68, 80, 12, 6, '#3a2210', 3);
  // spout (points right on the original, left on the copy)
  polygon(ctx, [[32, -34], [78, -66], [86, -54], [40, -14]], g, '#3a2210', 3.5);
  // rose
  ellipse(ctx, 84, -62, 14, 9, '#d9a441', '#3a2210', 3, -0.5);
  for (const [dx, dy] of [[-4, -2], [2, 0], [6, 4], [-2, 3]]) {
    circle(ctx, 84 + dx, -62 + dy, 1.8, '#3a2210');
  }
  // water droplets
  for (const [dx, dy] of [[96, -46], [102, -32], [92, -26]]) {
    ctx.beginPath();
    ctx.moveTo(dx, dy - 6);
    ctx.quadraticCurveTo(dx + 5, dy + 2, dx, dy + 5);
    ctx.quadraticCurveTo(dx - 5, dy + 2, dx, dy - 6);
    ctx.fillStyle = 'rgba(160,235,255,0.85)';
    ctx.fill();
  }
  // embossed leaf motif
  ellipse(ctx, 0, -32, 12, 16, 'rgba(255,220,170,0.25)', 'rgba(90,50,20,0.5)', 2);
  ctx.restore();
}

function drawFlask(ctx, x, baseY, w, h, shape, liquid, glowCol = true) {
  // glass body
  if (glowCol && liquid) glow(ctx, x, baseY - h * 0.45, w * 2.2, liquid, 0.22);
  ctx.save();
  if (shape === 'round') {
    circle(ctx, x, baseY - w * 0.62, w * 0.62, 'rgba(190,240,235,0.22)', '#0e2622', 3);
    ctx.beginPath();
    ctx.arc(x, baseY - w * 0.62, w * 0.5, 0.15, Math.PI - 0.15);
    ctx.closePath();
    ctx.fillStyle = liquid || 'rgba(120,180,170,0.3)';
    ctx.fill();
    fillRR(ctx, x - w * 0.18, baseY - h, w * 0.36, h - w * 0.8, 3, 'rgba(190,240,235,0.28)');
    strokeRR(ctx, x - w * 0.18, baseY - h, w * 0.36, h - w * 0.8, 3, '#0e2622', 2.5);
    fillRR(ctx, x - w * 0.26, baseY - h - 5, w * 0.52, 7, 3, '#8a6a3a');
    // highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, baseY - w * 0.62, w * 0.42, Math.PI * 1.05, Math.PI * 1.45);
    ctx.stroke();
  } else if (shape === 'cone') {
    polygon(ctx, [[x - w * 0.5, baseY], [x + w * 0.5, baseY], [x + w * 0.16, baseY - h * 0.7], [x - w * 0.16, baseY - h * 0.7]], 'rgba(190,240,235,0.22)', '#0e2622', 3);
    if (liquid) {
      polygon(ctx, [[x - w * 0.44, baseY - 3], [x + w * 0.44, baseY - 3], [x + w * 0.28, baseY - h * 0.42], [x - w * 0.28, baseY - h * 0.42]], liquid);
    }
    fillRR(ctx, x - w * 0.15, baseY - h, w * 0.3, h * 0.34, 2, 'rgba(190,240,235,0.3)');
    strokeRR(ctx, x - w * 0.15, baseY - h, w * 0.3, h * 0.34, 2, '#0e2622', 2.5);
  } else {
    fillRR(ctx, x - w * 0.36, baseY - h * 0.74, w * 0.72, h * 0.74, w * 0.2, 'rgba(190,240,235,0.22)');
    if (liquid) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x - w * 0.36, baseY - h * 0.38, w * 0.72, h * 0.4);
      ctx.clip();
      ctx.fillStyle = liquid;
      ctx.fillRect(x - w * 0.4, baseY - h * 0.38, w * 0.8, h * 0.42);
      ctx.restore();
    }
    strokeRR(ctx, x - w * 0.36, baseY - h * 0.74, w * 0.72, h * 0.74, w * 0.2, '#0e2622', 3);
    fillRR(ctx, x - w * 0.16, baseY - h, w * 0.32, h * 0.32, 2, 'rgba(190,240,235,0.3)');
    strokeRR(ctx, x - w * 0.16, baseY - h, w * 0.32, h * 0.32, 2, '#0e2622', 2.5);
    fillRR(ctx, x - w * 0.24, baseY - h - 5, w * 0.48, 7, 3, '#8a6a3a');
  }
  ctx.restore();
}

function drawHutch(ctx, on) {
  const x0 = 696;
  const y0 = 232;
  const w = 170;
  const h = 244;
  fillRR(ctx, x0, y0, w, h, 8, '#2f2014');
  strokeRR(ctx, x0, y0, w, h, 8, '#0e0a06', 4);
  fillRR(ctx, x0 + 9, y0 + 10, w - 18, h - 16, 4, '#122e2a');
  // back panel sheen
  ctx.fillStyle = 'rgba(80,170,150,0.08)';
  ctx.fillRect(x0 + 9, y0 + 10, w - 18, h - 16);
  const shelves = [306, 372, 440];
  // top row: small bottles
  drawFlask(ctx, x0 + 30, 306, 30, 54, 'round', '#45d6c8');
  drawFlask(ctx, x0 + 66, 306, 24, 48, 'tube', '#ff9a3c');
  drawFlask(ctx, x0 + 98, 306, 30, 52, 'cone', '#6fe08a');
  drawFlask(ctx, x0 + 134, 306, 26, 56, 'round', '#ff6f85');
  // middle row: the featured flask changes colour amber -> violet
  drawFlask(ctx, x0 + 32, 372, 30, 54, 'cone', '#c8d8ff');
  drawFlask(ctx, x0 + 64, 372, 26, 58, 'tube', '#ff6f85');
  drawFlask(ctx, x0 + 98, 372, 36, 62, 'round', on('flask-liquid') ? P.violet : P.amber);
  drawFlask(ctx, x0 + 138, 372, 28, 50, 'cone', '#6fe08a');
  // bottom row: jars and a big bottle
  drawFlask(ctx, x0 + 30, 440, 34, 58, 'tube', '#45d6c8');
  drawFlask(ctx, x0 + 68, 440, 30, 64, 'round', '#ffb347');
  drawFlask(ctx, x0 + 104, 440, 32, 56, 'cone', '#ff6f85');
  drawFlask(ctx, x0 + 140, 440, 26, 60, 'tube', '#b58cff');
  // shelf boards
  shelves.forEach((sy) => {
    fillRR(ctx, x0 + 5, sy, w - 10, 10, 3, '#7a5432');
    fillRR(ctx, x0 + 5, sy, w - 10, 3, 1.5, 'rgba(255,220,160,0.3)');
    ctx.fillStyle = '#170e08';
    ctx.fillRect(x0 + 5, sy + 10, w - 10, 3);
  });
  // little labels under middle shelf
  text(ctx, 'ELIXIRS', x0 + w / 2, y0 + 26, { size: 10, fill: '#ffd98a', font: '"Trebuchet MS", sans-serif' });
  // glass shine streaks
  ctx.strokeStyle = 'rgba(200,255,245,0.12)';
  ctx.lineWidth = 10;
  line(ctx, x0 + 40, y0 + 40, x0 + 24, y0 + 210, 'rgba(200,255,245,0.1)', 10);
}

function drawTable(ctx, on) {
  // workbench
  fillRR(ctx, 306, 420, 190, 16, 5, '#8a5a34');
  fillRR(ctx, 306, 420, 190, 5, 2.5, 'rgba(255,220,160,0.35)');
  strokeRR(ctx, 306, 420, 190, 16, 5, '#2a160a', 2.5);
  fillRR(ctx, 318, 436, 14, 86, 4, '#4a2e1a');
  fillRR(ctx, 466, 436, 14, 86, 4, '#4a2e1a');
  fillRR(ctx, 318, 478, 162, 10, 3, '#3a2214');
  // brass lantern on the table (lit on the original, dark on the copy)
  const lx = 342;
  const baseY = 420;
  const lit = !on('lantern-flame');
  ellipse(ctx, lx, baseY - 2, 26, 6, 'rgba(0,0,0,0.35)');
  if (lit) glow(ctx, lx, baseY - 40, 64, 'rgba(255,190,90,0.5)', 1);
  // base + glass chimney + cap
  fillRR(ctx, lx - 22, baseY - 12, 44, 12, 4, '#b9863a');
  strokeRR(ctx, lx - 22, baseY - 12, 44, 12, 4, '#3a2410', 2.5);
  fillRR(ctx, lx - 16, baseY - 56, 32, 44, 8, lit ? 'rgba(255,220,150,0.35)' : 'rgba(110,130,150,0.35)');
  strokeRR(ctx, lx - 16, baseY - 56, 32, 44, 8, '#3a2410', 3);
  // frame bars
  line(ctx, lx - 16, baseY - 34, lx + 16, baseY - 34, '#b9863a', 4);
  fillRR(ctx, lx - 14, baseY - 66, 28, 12, 4, '#b9863a');
  strokeRR(ctx, lx - 14, baseY - 66, 28, 12, 4, '#3a2410', 2.5);
  ctx.beginPath();
  ctx.arc(lx, baseY - 74, 10, Math.PI, 0);
  ctx.strokeStyle = '#b9863a';
  ctx.lineWidth = 4;
  ctx.stroke();
  if (lit) {
    ctx.beginPath();
    ctx.moveTo(lx, baseY - 52);
    ctx.bezierCurveTo(lx + 10, baseY - 40, lx + 8, baseY - 30, lx, baseY - 28);
    ctx.bezierCurveTo(lx - 8, baseY - 30, lx - 10, baseY - 40, lx, baseY - 52);
    ctx.fillStyle = '#ffb347';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(lx, baseY - 46);
    ctx.bezierCurveTo(lx + 4, baseY - 40, lx + 4, baseY - 32, lx, baseY - 31);
    ctx.bezierCurveTo(lx - 4, baseY - 32, lx - 4, baseY - 40, lx, baseY - 46);
    ctx.fillStyle = '#fff3b0';
    ctx.fill();
  } else {
    circle(ctx, lx, baseY - 42, 4, '#26323e');
  }
  // mortar and pestle
  ellipse(ctx, 404, baseY - 2, 20, 5, 'rgba(0,0,0,0.3)');
  ctx.beginPath();
  ctx.moveTo(386, baseY - 26);
  ctx.quadraticCurveTo(388, baseY - 2, 404, baseY - 2);
  ctx.quadraticCurveTo(420, baseY - 2, 422, baseY - 26);
  ctx.closePath();
  ctx.fillStyle = '#8a94a8';
  ctx.fill();
  ctx.strokeStyle = '#232b3a';
  ctx.lineWidth = 3;
  ctx.stroke();
  ellipse(ctx, 404, baseY - 26, 18, 5, '#3a4458', '#232b3a', 2);
  ellipse(ctx, 398, baseY - 25, 8, 2.5, '#b8e08a');
  polygon(ctx, [[408, baseY - 30], [414, baseY - 58], [421, baseY - 56], [416, baseY - 28]], '#c9b28a', '#3a2a14', 2.2);
  // open spellbook with a violet ribbon
  polygon(ctx, [[438, baseY - 2], [448, baseY - 14], [478, baseY - 14], [488, baseY - 2]], '#f3e6c8', '#6b4a24', 2.5);
  line(ctx, 463, baseY - 14, 463, baseY - 3, '#6b4a24', 2);
  ctx.strokeStyle = 'rgba(90,58,26,0.5)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 2; i++) {
    line(ctx, 446 + i, baseY - 9 + i * 3, 460, baseY - 9 + i * 3, 'rgba(90,58,26,0.5)', 1.5);
    line(ctx, 467, baseY - 9 + i * 3, 480, baseY - 9 + i * 3, 'rgba(90,58,26,0.5)', 1.5);
  }
  // quill in an ink pot
  fillRR(ctx, 490, baseY - 14, 12, 14, 3, '#1f2a44');
  ctx.save();
  ctx.translate(496, baseY - 14);
  ctx.rotate(0.35);
  ellipse(ctx, 0, -18, 4, 16, '#ffe08a', '#8a6a2a', 1.8);
  ctx.restore();
}

function drawCauldron(ctx, on) {
  const cx = 548;
  const cy = 470;
  // stone hearth ring
  ellipse(ctx, cx, cy + 40, 64, 14, 'rgba(0,0,0,0.4)');
  ellipse(ctx, cx, cy + 34, 58, 13, '#3a3a44', '#14141c', 3);
  // logs & fire glow
  for (const [a, b] of [[-40, 8], [-10, 14], [26, 10]]) {
    fillRR(ctx, cx + a, cy + 30, 44, 10, 5, '#5a341c');
    strokeRR(ctx, cx + a, cy + 30, 44, 10, 5, '#22120a', 2.5);
  }
  glow(ctx, cx, cy + 30, 62, 'rgba(255,150,60,0.3)', 1);
  // small flames under the pot
  for (const fx of [-22, 0, 22]) {
    polygon(ctx, [[cx + fx - 8, cy + 32], [cx + fx, cy + 32 - (fx === 0 ? 26 : 18)], [cx + fx + 8, cy + 32]], '#ffb347', '#b05a1a', 1.5);
    polygon(ctx, [[cx + fx - 3, cy + 32], [cx + fx, cy + 32 - 11], [cx + fx + 3, cy + 32]], '#fff0a8');
  }
  // iron pot
  const g = ctx.createRadialGradient(cx - 18, cy - 6, 6, cx, cy, 52);
  g.addColorStop(0, '#4a4a58');
  g.addColorStop(0.6, '#26262e');
  g.addColorStop(1, '#0e0e14');
  ellipse(ctx, cx, cy, 48, 40, g, '#06060a', 4);
  // rim
  ellipse(ctx, cx, cy - 26, 46, 13, '#1c1c24', '#06060a', 4);
  // brew surface
  const brew = ctx.createRadialGradient(cx - 10, cy - 30, 3, cx, cy - 26, 40);
  brew.addColorStop(0, '#d6ffb0');
  brew.addColorStop(0.45, '#6fe08a');
  brew.addColorStop(1, '#1f7a5a');
  ellipse(ctx, cx, cy - 25, 38, 10, brew);
  glow(ctx, cx, cy - 30, 74, 'rgba(110,224,138,0.35)', 1);
  // swirl on the surface
  ellipse(ctx, cx - 10, cy - 27, 14, 4, null, 'rgba(230,255,220,0.6)', 2);
  // glowing bubbles rising: three on the original, the top one is missing on the copy
  const bubbles = [[cx - 24, cy - 46, 6], [cx + 4, cy - 42, 8], [cx - 8, cy - 66, 5.5]];
  bubbles.forEach(([bx, by, br], i) => {
    if (i === 2 && on('cauldron-bubbles')) return;
    glow(ctx, bx, by, br * 3, 'rgba(150,255,170,0.35)', 1);
    circle(ctx, bx, by, br, 'rgba(190,255,200,0.28)', 'rgba(220,255,220,0.9)', 2);
    circle(ctx, bx - br * 0.3, by - br * 0.3, br * 0.28, 'rgba(255,255,255,0.85)');
  });
  // handles
  ctx.strokeStyle = '#06060a';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(cx - 48, cy - 14, 12, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx + 48, cy - 14, 12, -Math.PI * 0.5, Math.PI * 0.5);
  ctx.stroke();
  // drip
  circle(ctx, cx + 34, cy - 4, 4, 'rgba(150,240,150,0.8)');
}

function drawMushrooms(ctx, on) {
  // mossy log
  ellipse(ctx, 648, 514, 78, 24, '#3a2a1a', '#1a120a', 3.5);
  ellipse(ctx, 648, 506, 78, 24, '#5a4428', '#1a120a', 3.5);
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = 'rgba(30,20,10,0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(590 + i * 28, 502 + (i % 2) * 5);
    ctx.quadraticCurveTo(604 + i * 28, 494 + (i % 2) * 6, 616 + i * 28, 502 + (i % 2) * 5);
    ctx.stroke();
  }
  // moss patches
  for (const [mx, my, mr] of [[584, 502, 14], [700, 496, 16], [640, 490, 10]]) {
    ellipse(ctx, mx, my, mr, mr * 0.5, '#3f8a5a', '#173a26', 1.5);
  }
  const shroom = (x, baseY, capR, stemH, color1, color2) => {
    glow(ctx, x, baseY - stemH - capR * 0.5, capR * 3.4, color1, 0.35);
    fillRR(ctx, x - capR * 0.24, baseY - stemH, capR * 0.48, stemH + 4, capR * 0.2, '#e8dcc0');
    strokeRR(ctx, x - capR * 0.24, baseY - stemH, capR * 0.48, stemH + 4, capR * 0.2, '#5a4a30', 2.2);
    ctx.beginPath();
    ctx.moveTo(x - capR, baseY - stemH);
    ctx.quadraticCurveTo(x - capR * 0.9, baseY - stemH - capR * 1.25, x, baseY - stemH - capR * 1.3);
    ctx.quadraticCurveTo(x + capR * 0.9, baseY - stemH - capR * 1.25, x + capR, baseY - stemH);
    ctx.quadraticCurveTo(x + capR * 0.5, baseY - stemH + capR * 0.28, x, baseY - stemH + capR * 0.12);
    ctx.quadraticCurveTo(x - capR * 0.5, baseY - stemH + capR * 0.28, x - capR, baseY - stemH);
    ctx.closePath();
    const g = ctx.createLinearGradient(x - capR, baseY - stemH - capR, x + capR, baseY - stemH);
    g.addColorStop(0, color1);
    g.addColorStop(1, color2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = '#123a3a';
    ctx.lineWidth = 2.8;
    ctx.stroke();
    circle(ctx, x - capR * 0.38, baseY - stemH - capR * 0.62, capR * 0.16, 'rgba(255,255,255,0.85)');
    circle(ctx, x + capR * 0.3, baseY - stemH - capR * 0.5, capR * 0.12, 'rgba(255,255,255,0.8)');
    circle(ctx, x + capR * 0.02, baseY - stemH - capR * 0.9, capR * 0.1, 'rgba(255,255,255,0.75)');
  };
  shroom(604, 506, 16, 26, '#9af0ff', '#3fa8c8');
  shroom(634, 498, 21, 34, '#c8a8ff', '#7b5ad0');
  if (!on('mushroom-count')) shroom(662, 508, 13, 22, '#9af0ff', '#3fa8c8');
  shroom(690, 496, 17, 28, '#ffd0a0', '#e08a4a');
}

export default {
  name: 'greenhouse',
  title: "The Alchemist's Greenhouse",
  wingIndex: 1,
  blurb: 'Glass, vines and something bubbling.',
  time: 55,
  seed: 105,
  diffs: [
    { id: 'flask-liquid', label: 'a potion changed from amber to violet', x: 794, y: 344, r: 32 },
    { id: 'mushroom-count', label: 'a glowing mushroom vanished', x: 662, y: 484, r: 32 },
    { id: 'butterfly-flip', label: 'the butterfly is mirrored', x: 420, y: 152, r: 46 },
    { id: 'vine-missing', label: 'a hanging vine strand is missing', x: 690, y: 96, r: 58 },
    { id: 'watering-can', label: 'the watering can faces the other way', x: 206, y: 490, r: 42 },
    { id: 'orchid-color', label: 'the orchid blooms turned pink', x: 262, y: 380, r: 44 },
    { id: 'lantern-flame', label: 'the table lantern went out', x: 342, y: 384, r: 36 },
    { id: 'cauldron-bubbles', label: 'the top bubble above the cauldron is gone', x: 540, y: 404, r: 32 },
  ],
  draw(ctx, on, seed) {
    const rng = createRng(seed || 105);
    ctx.save();
    drawGlasshouse(ctx, rng);
    drawVines(ctx, on);
    drawHutch(ctx, on);
    drawButterfly(ctx, on);
    drawFern(ctx);
    drawOrchid(ctx, on);
    drawWateringCan(ctx, on);
    drawTable(ctx, on);
    drawCauldron(ctx, on);
    drawMushrooms(ctx, on);
    drawFlytrap(ctx);
    // floating spores and glints
    flecks(ctx, rng, 28, 0, 40, 900, 420, 0.8, 2.2, 'rgba(220,255,200,0.5)', 0.8);
    fourPointStar(ctx, 500, 120, 5, 'rgba(255,245,200,0.8)', 0.9);
    fourPointStar(ctx, 780, 180, 4.5, 'rgba(200,255,240,0.75)', 0.85);
    fourPointStar(ctx, 180, 210, 4, 'rgba(255,240,200,0.7)', 0.85);
    // vignette
    const vg = ctx.createRadialGradient(450, 310, 290, 450, 310, 670);
    vg.addColorStop(0, 'rgba(6,26,20,0)');
    vg.addColorStop(1, 'rgba(6,26,20,0.48)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, 900, 620);
    ctx.restore();
  },
};
