// Twin Atlas scenes: six places, each painted by code twice. The right-hand
// painting receives a set of mutation ids; every mutation is one of the
// seven differences the player hunts. Coordinates live in a 560x420 frame.

export const W = 560;
export const H = 420;

function sky(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}
function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}
function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}
function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}
function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}
function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}
function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 12 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 13 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 24 * s, 14 * s, color);
}
function bird(ctx, x, y, s, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 8 * s, y, 8 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 8 * s, y, 8 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}
function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rr;
    const py = y + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}
function pine(ctx, x, y, s, dark, light) {
  rect(ctx, x - 3 * s, y - 14 * s, 6 * s, 16 * s, '#6b4a2f');
  poly(ctx, [[x, y - 86 * s], [x - 24 * s, y - 34 * s], [x + 24 * s, y - 34 * s]], dark);
  poly(ctx, [[x, y - 70 * s], [x - 28 * s, y - 14 * s], [x + 28 * s, y - 14 * s]], light);
}
function windowPane(ctx, x, y, w, h, lit) {
  rect(ctx, x - 2, y - 2, w + 4, h + 4, '#4a3826');
  rect(ctx, x, y, w, h, lit ? '#ffd97a' : '#9fc4d4');
  line(ctx, x + w / 2, y, x + w / 2, y + h, '#4a3826', 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, '#4a3826', 2);
}

// ---------------------------------------------------------------- Harbor
function harbor(ctx, m, t) {
  sky(ctx, '#f7c98b', '#fdeeda');
  circle(ctx, 452, 74, 34, '#ffb85c');
  circle(ctx, 452, 74, 46, 'rgba(255,184,92,.25)');
  cloud(ctx, 110, 58, 1, '#fff6e8');
  cloud(ctx, 300, 42, 0.75, '#ffedd6');
  if (!m.has('cloud')) cloud(ctx, 205, 96, 0.6, '#fff1de');
  bird(ctx, 150, 118, 1, '#5a4a5e');
  bird(ctx, 196, 100, 0.8, '#5a4a5e');
  if (!m.has('bird')) bird(ctx, 352, 128, 0.9, '#5a4a5e');
  // sea
  const g = ctx.createLinearGradient(0, 250, 0, H);
  g.addColorStop(0, '#3d8fa8');
  g.addColorStop(1, '#1d5f7a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 250, W, H - 250);
  ctx.strokeStyle = 'rgba(255,255,255,.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const x = (i * 67 + 23) % 540;
    const y = 268 + ((i * 37) % 130);
    const wob = Math.sin(t / 700 + i) * 4;
    ctx.beginPath();
    ctx.moveTo(x + wob, y);
    ctx.quadraticCurveTo(x + 11 + wob, y - 4, x + 22 + wob, y);
    ctx.stroke();
  }
  // distant headland + lighthouse
  poly(ctx, [[0, 252], [120, 252], [88, 196], [0, 210]], '#7a8b6f');
  const stripe = m.has('lighthouse') ? '#1d7874' : '#c8553d';
  poly(ctx, [[52, 204], [60, 118], [78, 118], [86, 204]], '#fdf6e9');
  poly(ctx, [[57, 168], [81, 168], [83, 188], [55, 188]], stripe);
  poly(ctx, [[59, 132], [79, 132], [80, 148], [58, 148]], stripe);
  rect(ctx, 58, 104, 22, 15, '#33415e');
  circle(ctx, 69, 111, 5, '#ffe9a3');
  poly(ctx, [[54, 104], [84, 104], [69, 88]], '#33415e');
  // harbour houses on the quay
  rect(ctx, 330, 246, 230, 14, '#8a6a4a');
  const houses = [
    [338, '#e8b4a0', '#a84a3a'], [392, '#f2d8a7', '#7a5a8c'],
    [446, '#b7d3c5', '#3d6e8c'], [500, '#f0c6c6', '#8c5a3d'],
  ];
  houses.forEach(([x, wall, roof], i) => {
    rect(ctx, x, 196, 48, 52, wall);
    poly(ctx, [[x - 4, 198], [x + 24, 172], [x + 52, 198]], roof);
    windowPane(ctx, x + 8, 208, 13, 16, i === 1 && m.has('window') ? false : i !== 2);
    windowPane(ctx, x + 28, 208, 13, 16, i === 2);
    rect(ctx, x + 18, 230, 13, 18, '#5a4030');
  });
  // boats
  boat(ctx, 168, 318, 1.15, m.has('sail') ? '#1d7874' : '#c8553d');
  boat(ctx, 300, 356, 0.85, '#e0a458');
  boat(ctx, 448, 330, 0.95, '#7a5a8c');
  // flag on the quay pole
  line(ctx, 318, 250, 318, 176, '#5a4030', 4);
  poly(ctx, [[318, 178], [318, 198], [352, 188]], m.has('flag') ? '#1d7874' : '#e0a458');
  // buoys and crates
  buoy(ctx, 96, 372);
  if (m.has('buoy')) buoy(ctx, 520, 386);
  buoy(ctx, 238, 392);
  crate(ctx, 356, 262);
  crate(ctx, 382, 262);
  if (!m.has('crate')) crate(ctx, 369, 238);
}
function boat(ctx, x, y, s, stripe) {
  poly(ctx, [[x - 34 * s, y], [x + 34 * s, y], [x + 22 * s, y + 16 * s], [x - 22 * s, y + 16 * s]], '#7a4a30');
  line(ctx, x, y, x, y - 62 * s, '#5a4030', 3 * s);
  poly(ctx, [[x + 3 * s, y - 60 * s], [x + 3 * s, y - 6 * s], [x + 30 * s, y - 6 * s]], '#fdf6e9');
  poly(ctx, [[x + 3 * s, y - 42 * s], [x + 3 * s, y - 26 * s], [x + 19 * s, y - 26 * s]], stripe);
  poly(ctx, [[x - 3 * s, y - 52 * s], [x - 3 * s, y - 6 * s], [x - 24 * s, y - 6 * s]], '#f2e2c4');
}
function buoy(ctx, x, y) {
  poly(ctx, [[x - 9, y], [x + 9, y], [x + 5, y - 18], [x - 5, y - 18]], '#c8553d');
  rect(ctx, x - 7, y - 11, 14, 5, '#fdf6e9');
  circle(ctx, x, y - 21, 3.5, '#e0a458');
}
function crate(ctx, x, y) {
  rect(ctx, x, y, 24, 24, '#b98a56');
  ctx.strokeStyle = '#7a5a36';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, 22, 22);
  line(ctx, x, y, x + 24, y + 24, '#7a5a36', 2);
  line(ctx, x + 24, y, x, y + 24, '#7a5a36', 2);
}

// ---------------------------------------------------------------- Alpine
function alpine(ctx, m) {
  sky(ctx, '#bfe0f2', '#fdf3e0');
  circle(ctx, 84, 66, m.has('sun') ? 20 : 27, '#ffd97a');
  circle(ctx, 84, 66, m.has('sun') ? 30 : 38, 'rgba(255,217,122,.28)');
  cloud(ctx, 330, 52, 0.9, '#ffffff');
  cloud(ctx, 472, 88, 0.65, '#ffffff');
  // mountains
  poly(ctx, [[-20, 300], [140, 92], [300, 300]], '#8fa8bf');
  poly(ctx, [[104, 140], [140, 92], [178, 142], [158, 132], [140, 150], [122, 130]], '#ffffff');
  poly(ctx, [[210, 300], [392, 70], [580, 300]], '#7d99b5');
  poly(ctx, [[348, 126], [392, 70], [438, 128], [414, 114], [392, 138], [370, 112]], '#ffffff');
  if (m.has('peak')) star(ctx, 392, 52, 9, '#e0a458');
  // snow field
  poly(ctx, [[0, 292], [560, 272], [560, 420], [0, 420]], '#fbfdff');
  ellipse(ctx, 130, 356, 150, 26, '#eaf4fb');
  ellipse(ctx, 452, 382, 160, 28, '#eaf4fb');
  pine(ctx, 52, 330, 1.1, '#2e5e4e', '#3d7a5e');
  pine(ctx, 104, 344, 0.85, '#2e5e4e', '#3d7a5e');
  if (!m.has('pine')) pine(ctx, 508, 330, 1, '#2e5e4e', '#3d7a5e');
  pine(ctx, 462, 346, 0.75, '#2e5e4e', '#3d7a5e');
  // cabins
  cabin(ctx, 176, 316, '#a8703f', m.has('smoke'));
  cabin(ctx, 330, 330, '#8c5a44', false);
  // snowman
  circle(ctx, 452, 388, 21, '#ffffff');
  circle(ctx, 452, 356, 15, '#ffffff');
  circle(ctx, 452, 332, 11, '#ffffff');
  circle(ctx, 448, 330, 1.8, '#22304a');
  circle(ctx, 456, 330, 1.8, '#22304a');
  poly(ctx, [[452, 334], [466, 337], [452, 339]], '#e07b39');
  rect(ctx, 440, 316, 24, 6, '#33415e');
  rect(ctx, 444, 302, 16, 15, m.has('hat') ? '#c8553d' : '#33415e');
  line(ctx, 438, 352, 416, 338, '#7a5a36', 3);
  line(ctx, 466, 352, 488, 340, '#7a5a36', 3);
  circle(ctx, 452, 354, 2.4, '#22304a');
  if (!m.has('button')) circle(ctx, 452, 364, 2.4, '#22304a');
  // sled + fence
  const sledX = m.has('sled') ? 118 : 96;
  line(ctx, sledX, 398, sledX + 56, 398, '#c8553d', 5);
  line(ctx, sledX + 6, 398, sledX + 12, 386, '#8c5a44', 4);
  line(ctx, sledX + 44, 398, sledX + 48, 386, '#8c5a44', 4);
  rect(ctx, sledX + 6, 380, 46, 7, '#e0a458');
  for (let i = 0; i < 6; i++) {
    const x = 236 + i * 26;
    rect(ctx, x, 386, 5, 24, '#8a6a4a');
  }
  line(ctx, 232, 394, 372, 394, '#8a6a4a', 4);
  // footprints
  ctx.fillStyle = '#cfe2ef';
  for (let i = 0; i < 7; i++) ellipse(ctx, 196 + i * 22, 404 - (i % 2) * 7, 6, 3.4, '#cfe2ef');
}
function cabin(ctx, x, y, wall, noSmoke) {
  rect(ctx, x, y - 52, 86, 54, wall);
  poly(ctx, [[x - 8, y - 50], [x + 43, y - 88], [x + 94, y - 50]], '#6b4a2f');
  poly(ctx, [[x - 8, y - 50], [x + 43, y - 88], [x + 94, y - 50], [x + 86, y - 50], [x + 43, y - 80], [x, y - 50]], '#ffffff');
  rect(ctx, x + 62, y - 86, 13, 26, '#8c8c8c');
  if (!noSmoke) {
    circle(ctx, x + 70, y - 98, 7, 'rgba(255,255,255,.9)');
    circle(ctx, x + 80, y - 112, 10, 'rgba(255,255,255,.75)');
    circle(ctx, x + 94, y - 128, 13, 'rgba(255,255,255,.55)');
  }
  windowPane(ctx, x + 10, y - 40, 16, 18, true);
  rect(ctx, x + 38, y - 34, 18, 36, '#5a4030');
  circle(ctx, x + 52, y - 16, 2.4, '#e0a458');
  for (let i = 0; i < 4; i++) line(ctx, x, y - 40 + i * 12, x + 86, y - 40 + i * 12, 'rgba(0,0,0,.14)', 2);
}

// ---------------------------------------------------------------- Market
function market(ctx, m, t) {
  sky(ctx, '#2c2a55', '#6b4a7a');
  circle(ctx, 496, 58, 24, '#f7ead0');
  if (!m.has('moon')) circle(ctx, 486, 50, 21, '#37335f');
  for (let i = 0; i < 42; i++) {
    const x = (i * 83 + 17) % 550;
    const y = (i * 41 + 9) % 150;
    if (m.has('star') && i === 5) continue;
    circle(ctx, x, y, i % 5 === 0 ? 2.2 : 1.3, 'rgba(255,244,214,.9)');
  }
  rect(ctx, 0, 344, W, 76, '#3a2c4a');
  ellipse(ctx, 280, 392, 300, 26, '#46355a');
  // lantern strings
  lanternString(ctx, 10, 66, 280, 116, m);
  lanternString(ctx, 280, 116, 552, 62, m);
  // stalls
  stall(ctx, 36, 344, '#c8553d', '#f2d8a7', m.has('awning') ? '#1d7874' : null);
  stall(ctx, 216, 344, '#1d7874', '#f7ead0', null);
  stall(ctx, 396, 344, '#7a5a8c', '#f2d8a7', null);
  // fruit piles
  fruit(ctx, 66, 318, '#e07b39');
  fruit(ctx, 126, 318, m.has('fruit') ? '#7ab648' : '#c83d4e');
  fruit(ctx, 246, 318, '#e0a458');
  fruit(ctx, 306, 318, '#8c5ab0');
  fruit(ctx, 426, 318, '#c83d4e');
  fruit(ctx, 486, 318, '#e07b39');
  // signpost
  line(ctx, 196, 344, 196, 238, '#5a4030', 6);
  rect(ctx, 162, 240, 70, 26, '#8a6a4a');
  ctx.fillStyle = '#fdf6e9';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(m.has('sign') ? 'TEA →' : '← TEA', 197, 258);
  // cat on a crate
  crate(ctx, 500, 356);
  if (!m.has('cat')) cat(ctx, 512, 356);
  // bunting glow on ground
  ctx.fillStyle = `rgba(255,205,120,${0.10 + Math.sin(t / 900) * 0.02})`;
  ctx.beginPath();
  ctx.ellipse(280, 356, 270, 34, 0, 0, Math.PI * 2);
  ctx.fill();
}
function lanternString(ctx, x1, y1, x2, y2, m) {
  ctx.strokeStyle = 'rgba(20,16,40,.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 44, x2, y2);
  ctx.stroke();
  const colors = ['#ff9d5c', '#ffd97a', '#ff7a8c', '#7ad4c8', '#ffb85c'];
  for (let i = 1; i <= 6; i++) {
    const u = i / 7;
    const x = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
    const y = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + 44) + u * u * y2;
    const gone = m.has('lantern') && x1 > 100 && i === 3;
    if (gone) continue;
    line(ctx, x, y, x, y + 8, 'rgba(20,16,40,.8)', 2);
    ellipse(ctx, x, y + 19, 10, 12, colors[i % colors.length]);
    ellipse(ctx, x, y + 19, 16, 17, 'rgba(255,205,120,.16)');
    line(ctx, x - 6, y + 10, x - 6, y + 28, 'rgba(120,60,30,.35)', 1.5);
    line(ctx, x + 6, y + 10, x + 6, y + 28, 'rgba(120,60,30,.35)', 1.5);
  }
}
function stall(ctx, x, ground, awning, stripe, altStripe) {
  rect(ctx, x + 6, ground - 92, 8, 92, '#5a4030');
  rect(ctx, x + 126, ground - 92, 8, 92, '#5a4030');
  rect(ctx, x, ground - 46, 140, 14, '#8a6a4a');
  rect(ctx, x + 4, ground - 32, 132, 32, '#6b4a5e');
  for (let i = 0; i < 7; i++) {
    const c = i % 2 === 0 ? awning : (altStripe && i === 3 ? altStripe : stripe);
    poly(ctx, [[x - 6 + i * 22, ground - 96], [x + 16 + i * 22, ground - 96], [x + 10 + i * 22, ground - 128], [x - 12 + i * 22, ground - 128]], c);
  }
  for (let i = 0; i < 7; i++) circle(ctx, x + 5 + i * 22, ground - 94, 8, i % 2 === 0 ? awning : stripe);
}
function fruit(ctx, x, y, color) {
  poly(ctx, [[x - 24, y + 14], [x + 24, y + 14], [x + 17, y + 28], [x - 17, y + 28]], '#8a6a4a');
  const spots = [[-14, 8], [0, 4], [14, 8], [-7, -4], [7, -4], [0, -12]];
  spots.forEach(([dx, dy]) => {
    circle(ctx, x + dx, y + dy, 8.5, color);
    circle(ctx, x + dx - 2.5, y + dy - 2.5, 2.4, 'rgba(255,255,255,.5)');
  });
}
function cat(ctx, x, y) {
  ellipse(ctx, x, y - 8, 15, 10, '#2e2a3e');
  circle(ctx, x + 13, y - 18, 9, '#2e2a3e');
  poly(ctx, [[x + 7, y - 25], [x + 9, y - 34], [x + 14, y - 26]], '#2e2a3e');
  poly(ctx, [[x + 15, y - 26], [x + 20, y - 34], [x + 21, y - 24]], '#2e2a3e');
  circle(ctx, x + 16, y - 18, 1.8, '#ffd97a');
  ctx.strokeStyle = '#2e2a3e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 14, y - 10);
  ctx.quadraticCurveTo(x - 28, y - 22, x - 22, y - 36);
  ctx.stroke();
}

// ---------------------------------------------------------------- Greenhouse
function greenhouse(ctx, m, t) {
  sky(ctx, '#dff2e4', '#fdf6dd');
  circle(ctx, 500, 56, 26, '#ffd97a');
  // glass house frame
  ctx.strokeStyle = 'rgba(61,110,92,.55)';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 6; i++) line(ctx, 30 + i * 84, 420, 30 + i * 84, 130 - Math.abs(i - 3) * -18, 'rgba(61,110,92,.35)', 3);
  poly(ctx, [[20, 150], [280, 44], [540, 150]], 'rgba(190,230,220,.20)');
  line(ctx, 20, 150, 280, 44, '#3d6e5c', 5);
  line(ctx, 280, 44, 540, 150, '#3d6e5c', 5);
  line(ctx, 20, 150, 540, 150, 'rgba(61,110,92,.5)', 3);
  if (!m.has('pane')) line(ctx, 150, 98, 410, 98, 'rgba(61,110,92,.45)', 3);
  rect(ctx, 0, 368, W, 52, '#8a6a4a');
  for (let i = 0; i < 8; i++) line(ctx, i * 74, 368, i * 74 + 30, 420, 'rgba(0,0,0,.12)', 3);
  // shelves with pots
  shelf(ctx, 44, 250);
  shelf(ctx, 316, 250);
  pot(ctx, 84, 250, '#3d7a5e', m.has('flower') ? '#f2d8a7' : '#e07a9c');
  pot(ctx, 150, 250, '#2e8c6e', '#ffd97a');
  pot(ctx, 216, 250, '#4a9c5e', '#c8553d');
  pot(ctx, 356, 250, '#3d7a5e', '#8c5ab0');
  pot(ctx, 422, 250, '#2e8c6e', '#ff9d5c');
  if (!m.has('pot')) pot(ctx, 488, 250, '#4a9c5e', '#e07a9c');
  // big monstera + fern
  monstera(ctx, 96, 368, m.has('leaf'));
  fern(ctx, 452, 368);
  // watering can
  const canX = m.has('can') ? 268 : 246;
  rect(ctx, canX, 332, 44, 34, m.has('can') ? '#c8553d' : '#1d7874');
  poly(ctx, [[canX + 44, 340], [canX + 70, 322], [canX + 76, 332], [canX + 44, 354]], '#16665f');
  ctx.strokeStyle = '#16665f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(canX + 22, 330, 15, Math.PI, 0);
  ctx.stroke();
  // butterfly + bee
  butterfly(ctx, 300 + Math.sin(t / 600) * 8, 150 + Math.cos(t / 500) * 6, m.has('butterfly') ? '#7ad4c8' : '#e07a9c');
  if (!m.has('bee')) {
    ellipse(ctx, 176, 176, 10, 7, '#e0a458');
    rect(ctx, 172, 170, 4, 13, '#33415e');
    ellipse(ctx, 176, 164, 8, 4, 'rgba(255,255,255,.8)');
  }
  // hanging planters
  hanger(ctx, 120, 96);
  hanger(ctx, 440, 96);
}
function shelf(ctx, x, y) {
  rect(ctx, x, y, 200, 9, '#7a5a36');
  rect(ctx, x + 8, y + 9, 7, 44, '#5a4030');
  rect(ctx, x + 185, y + 9, 7, 44, '#5a4030');
}
function pot(ctx, x, shelfY, leaf, bloom) {
  poly(ctx, [[x - 17, shelfY - 26], [x + 17, shelfY - 26], [x + 12, shelfY], [x - 12, shelfY]], '#b45a3d');
  rect(ctx, x - 19, shelfY - 32, 38, 8, '#9c4a30');
  for (let i = -2; i <= 2; i++) {
    ctx.strokeStyle = leaf;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, shelfY - 30);
    ctx.quadraticCurveTo(x + i * 9, shelfY - 52, x + i * 14, shelfY - 62 + Math.abs(i) * 6);
    ctx.stroke();
    circle(ctx, x + i * 14, shelfY - 64 + Math.abs(i) * 6, 5.5, bloom);
  }
}
function monstera(ctx, x, ground, extraLeaf) {
  poly(ctx, [[x - 30, ground - 44], [x + 30, ground - 44], [x + 22, ground], [x - 22, ground]], '#8c5a44');
  const leaves = [[-38, -96, -0.7], [-14, -122, -0.25], [16, -128, 0.2], [42, -100, 0.65], [0, -92, 0]];
  if (extraLeaf) leaves.push([-52, -64, -1]);
  leaves.forEach(([dx, dy, rot]) => {
    ctx.save();
    ctx.translate(x + dx, ground + dy);
    ctx.rotate(rot);
    ellipse(ctx, 0, 0, 17, 27, '#2e7a52');
    line(ctx, 0, -24, 0, 24, '#1d5c3a', 2.5);
    ctx.restore();
    line(ctx, x, ground - 42, x + dx, ground + dy + 18, '#2e7a52', 4);
  });
}
function fern(ctx, x, ground) {
  poly(ctx, [[x - 26, ground - 38], [x + 26, ground - 38], [x + 19, ground], [x - 19, ground]], '#3d6e8c');
  for (let i = -4; i <= 4; i++) {
    ctx.strokeStyle = '#3d9c6e';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(x, ground - 36);
    ctx.quadraticCurveTo(x + i * 13, ground - 92, x + i * 19, ground - 66 + Math.abs(i) * 7);
    ctx.stroke();
  }
}
function hanger(ctx, x, y) {
  line(ctx, x, y - 40, x, y, '#7a5a36', 2.5);
  poly(ctx, [[x - 20, y], [x + 20, y], [x + 13, y + 22], [x - 13, y + 22]], '#c8a24a');
  for (let i = -2; i <= 2; i++) {
    ctx.strokeStyle = '#3d9c6e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + i * 7, y + 4);
    ctx.quadraticCurveTo(x + i * 13, y + 30, x + i * 10, y + 46 - Math.abs(i) * 5);
    ctx.stroke();
  }
}
function butterfly(ctx, x, y, color) {
  ellipse(ctx, x - 11, y - 6, 12, 8, color);
  ellipse(ctx, x + 11, y - 6, 12, 8, color);
  ellipse(ctx, x - 9, y + 7, 9, 6, color);
  ellipse(ctx, x + 9, y + 7, 9, 6, color);
  ellipse(ctx, x, y, 3.4, 11, '#33415e');
  line(ctx, x, y - 10, x - 8, y - 20, '#33415e', 2);
  line(ctx, x, y - 10, x + 8, y - 20, '#33415e', 2);
}

// ---------------------------------------------------------------- Observatory
function observatory(ctx, m, t) {
  sky(ctx, '#1e2a52', '#5e4a7a');
  for (let i = 0; i < 70; i++) {
    const x = (i * 67 + 11) % 552;
    const y = (i * 43 + 7) % 210;
    const tw = 0.55 + 0.45 * Math.sin(t / 500 + i * 1.7);
    circle(ctx, x, y, i % 9 === 0 ? 2.4 : 1.4, `rgba(255,246,220,${tw})`);
  }
  circle(ctx, 84, 70, 27, '#f7ead0');
  circle(ctx, 74, 62, 24, '#26335e');
  if (m.has('shooting')) {
    line(ctx, 430, 44, 486, 78, '#fff6dc', 3);
    line(ctx, 442, 40, 486, 70, 'rgba(255,246,220,.5)', 2);
    star(ctx, 488, 80, 6, '#fff6dc');
  }
  // dunes
  poly(ctx, [[0, 330], [180, 282], [380, 322], [560, 292], [560, 420], [0, 420]], '#d9a05e');
  poly(ctx, [[0, 372], [220, 330], [430, 366], [560, 344], [560, 420], [0, 420]], '#c8894a');
  ctx.strokeStyle = 'rgba(140,90,44,.5)';
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(30 + i * 18, 388 + i * 6);
    ctx.quadraticCurveTo(180, 368 + i * 8, 340 + i * 12, 392 + i * 5);
    ctx.stroke();
  }
  // observatory dome + tower
  rect(ctx, 330, 252, 128, 96, '#e8dcc4');
  rect(ctx, 330, 252, 128, 12, '#b8a888');
  ctx.fillStyle = m.has('dome') ? '#7a5a8c' : '#4a6e8c';
  ctx.beginPath();
  ctx.arc(394, 252, 66, Math.PI, 0);
  ctx.fill();
  rect(ctx, 380, 176, 30, 40, '#22304a');
  // telescope poking out
  ctx.save();
  ctx.translate(404, 196);
  ctx.rotate(-0.62);
  rect(ctx, 0, -9, 86, 18, '#c8ccd4');
  rect(ctx, 74, -12, 16, 24, '#8c94a4');
  rect(ctx, -14, -6, 16, 12, '#5e6a7a');
  ctx.restore();
  windowPane(ctx, 348, 282, 18, 22, true);
  windowPane(ctx, 420, 282, m.has('window') ? 26 : 18, 22, !m.has('window'));
  rect(ctx, 384, 306, 22, 42, '#5a4030');
  circle(ctx, 400, 328, 2.6, '#e0a458');
  // cacti, rocks, campfire, tent
  cactus(ctx, 92, 368, 1.1, m.has('flower'));
  cactus(ctx, 508, 356, 0.8, false);
  if (!m.has('cactus')) cactus(ctx, 196, 392, 0.55, false);
  rock(ctx, 150, 356, 1);
  rock(ctx, 478, 392, 0.8);
  tent(ctx, 232, 368, m.has('tent') ? '#1d7874' : '#c8553d');
  campfire(ctx, 316, 392, t);
  // owl on a post
  line(ctx, 140, 330, 140, 282, '#6b4a2f', 6);
  if (!m.has('owl')) {
    ellipse(ctx, 140, 266, 13, 16, '#8a6a4a');
    circle(ctx, 134, 258, 5.5, '#f7ead0');
    circle(ctx, 146, 258, 5.5, '#f7ead0');
    circle(ctx, 134, 258, 2.4, '#22304a');
    circle(ctx, 146, 258, 2.4, '#22304a');
    poly(ctx, [[137, 264], [143, 264], [140, 269]], '#e0a458');
  }
}
function cactus(ctx, x, ground, s, bloom) {
  ctx.fillStyle = '#3d8c5e';
  const w = 17 * s;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, ground - 78 * s, w, 78 * s, w / 2);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(x - 30 * s, ground - 56 * s, 11 * s, 30 * s, 5 * s);
  ctx.fill();
  rect(ctx, x - 30 * s, ground - 36 * s, 24 * s, 10 * s, '#3d8c5e');
  ctx.beginPath();
  ctx.roundRect(x + 19 * s, ground - 66 * s, 11 * s, 34 * s, 5 * s);
  ctx.fill();
  rect(ctx, x + 6 * s, ground - 42 * s, 24 * s, 10 * s, '#3d8c5e');
  if (bloom) {
    circle(ctx, x, ground - 84 * s, 7 * s, '#e07a9c');
    circle(ctx, x, ground - 84 * s, 3 * s, '#ffd97a');
  }
}
function rock(ctx, x, y, s) {
  poly(ctx, [[x - 26 * s, y], [x - 12 * s, y - 20 * s], [x + 10 * s, y - 24 * s], [x + 27 * s, y]], '#9c8a76');
  poly(ctx, [[x - 12 * s, y - 20 * s], [x + 10 * s, y - 24 * s], [x + 4 * s, y]], '#b3a08a');
}
function tent(ctx, x, ground, color) {
  poly(ctx, [[x - 46, ground], [x, ground - 58], [x + 46, ground]], color);
  poly(ctx, [[x - 16, ground], [x, ground - 36], [x + 16, ground]], '#33415e');
  line(ctx, x, ground - 58, x, ground - 74, '#5a4030', 3);
  poly(ctx, [[x, ground - 74], [x, ground - 62], [x + 20, ground - 68]], '#e0a458');
}
function campfire(ctx, x, y, t) {
  line(ctx, x - 18, y, x + 18, y - 6, '#6b4a2f', 6);
  line(ctx, x - 16, y - 7, x + 18, y, '#7a5a36', 6);
  const flick = Math.sin(t / 130) * 3;
  poly(ctx, [[x - 13, y - 4], [x, y - 34 - flick], [x + 13, y - 4]], '#e07b39');
  poly(ctx, [[x - 7, y - 4], [x + 1, y - 24 - flick], [x + 8, y - 4]], '#ffd97a');
  circle(ctx, x - 6, y - 42 - flick, 2.2, '#ffb85c');
  circle(ctx, x + 8, y - 50 + flick, 1.8, '#ffb85c');
  ellipse(ctx, x, y + 4, 34, 7, 'rgba(255,170,80,.28)');
}

// ---------------------------------------------------------------- Coral cove
function cove(ctx, m, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#5ec8d8');
  g.addColorStop(0.6, '#2a8ca8');
  g.addColorStop(1, '#16607e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // god rays
  ctx.fillStyle = 'rgba(255,255,230,.13)';
  [[60, 130], [220, 310], [400, 470]].forEach(([a, b]) => {
    poly(ctx, [[a, 0], [b, 0], [b - 70, 420], [a - 90, 420]], 'rgba(255,255,230,.10)');
  });
  // sand
  poly(ctx, [[0, 372], [160, 348], [360, 368], [560, 350], [560, 420], [0, 420]], '#eed9a8');
  // coral + seaweed
  coral(ctx, 66, 392, '#e07a9c', 1.1);
  coral(ctx, 492, 396, '#ff9d5c', 0.95);
  coral(ctx, 300, 404, '#c85a8c', 0.7);
  seaweed(ctx, 130, 396, t, 0);
  seaweed(ctx, 428, 392, t, 2);
  if (!m.has('weed')) seaweed(ctx, 196, 402, t, 4);
  // turtle
  turtle(ctx, 356, 150, m.has('turtle'));
  // fish school
  fish(ctx, 120, 110, '#ffd97a', 1);
  fish(ctx, 168, 88, '#ff9d5c', 0.85);
  fish(ctx, 92, 152, '#7ad4c8', 0.9);
  fish(ctx, 452, 96, m.has('fish') ? '#8c5ab0' : '#e07a9c', 1);
  if (!m.has('school')) fish(ctx, 206, 128, '#ffd97a', 0.75);
  fish(ctx, 498, 150, '#ffd97a', 0.8);
  // jellyfish
  jelly(ctx, 250, 84 + Math.sin(t / 800) * 5, '#f2b8d8');
  // treasure chest
  chest(ctx, 238, 384, m.has('chest'));
  // starfish + shells
  star(ctx, 150, 398, 15, m.has('starfish') ? '#1d7874' : '#e07b39');
  star(ctx, 452, 404, 12, '#e07a9c');
  shell(ctx, 338, 402);
  shell(ctx, 96, 410);
  // bubbles
  for (let i = 0; i < 16; i++) {
    const x = (i * 97 + 31) % 540;
    const y = 400 - (((i * 53) + Math.floor(t / 40)) % 360);
    ctx.strokeStyle = 'rgba(255,255,255,.65)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(x, y, 3 + (i % 4), 0, Math.PI * 2);
    ctx.stroke();
  }
  if (m.has('pearl')) {
    ellipse(ctx, 520, 386, 20, 12, '#c8a8c8');
    circle(ctx, 520, 378, 7, '#fdf6ff');
    circle(ctx, 517, 375, 2.4, '#ffffff');
  }
}
function coral(ctx, x, ground, color, s) {
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  const branches = [[0, -58, 9], [-24, -40, 7], [24, -44, 7], [-38, -22, 5.5], [38, -26, 5.5]];
  branches.forEach(([dx, dy, w]) => {
    ctx.lineWidth = w * s;
    ctx.beginPath();
    ctx.moveTo(x, ground);
    ctx.quadraticCurveTo(x + dx * 0.4 * s, ground + dy * 0.6 * s, x + dx * s, ground + dy * s);
    ctx.stroke();
    circle(ctx, x + dx * s, ground + dy * s, w * 0.55 * s, color);
  });
}
function seaweed(ctx, x, ground, t, phase) {
  ctx.strokeStyle = '#2e9c6e';
  ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    ctx.lineWidth = 7 - Math.abs(i) * 2;
    ctx.beginPath();
    ctx.moveTo(x + i * 12, ground);
    const sway = Math.sin(t / 700 + phase + i) * 9;
    ctx.bezierCurveTo(x + i * 12 + sway, ground - 42, x + i * 12 - sway, ground - 76, x + i * 12 + sway, ground - 104 + Math.abs(i) * 18);
    ctx.stroke();
  }
}
function fish(ctx, x, y, color, s) {
  ellipse(ctx, x, y, 21 * s, 12 * s, color);
  poly(ctx, [[x - 18 * s, y], [x - 34 * s, y - 13 * s], [x - 34 * s, y + 13 * s]], color);
  poly(ctx, [[x - 2 * s, y - 10 * s], [x + 8 * s, y - 20 * s], [x + 12 * s, y - 8 * s]], color);
  circle(ctx, x + 11 * s, y - 2 * s, 3 * s, '#ffffff');
  circle(ctx, x + 12 * s, y - 2 * s, 1.7 * s, '#22304a');
  ctx.strokeStyle = 'rgba(34,48,74,.35)';
  ctx.lineWidth = 2.4 * s;
  ctx.beginPath();
  ctx.arc(x + 2 * s, y, 8 * s, -1.1, 1.1);
  ctx.stroke();
}
function turtle(ctx, x, y, plainShell) {
  ellipse(ctx, x - 50, y + 20, 19, 9, '#5e9c6e');
  ellipse(ctx, x + 34, y + 30, 19, 9, '#5e9c6e');
  circle(ctx, x + 66, y - 8, 14, '#7ab648');
  ellipse(ctx, x, y, 52, 34, '#3d7a52');
  ellipse(ctx, x, y - 4, 42, 26, '#5e9c6e');
  if (!plainShell) {
    [[-22, -12], [2, -18], [24, -10], [-10, 4], [16, 6]].forEach(([dx, dy]) => {
      ctx.strokeStyle = '#2e5e3e';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(x + dx, y + dy, 10, 0, Math.PI * 2);
      ctx.stroke();
    });
  }
  circle(ctx, x + 70, y - 11, 2.6, '#22304a');
  ctx.strokeStyle = '#2e5e3e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x + 66, y - 2, 5, 0.2, 1.6);
  ctx.stroke();
}
function jelly(ctx, x, y, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 24, Math.PI, 0);
  ctx.quadraticCurveTo(x + 12, y + 10, x, y + 4);
  ctx.quadraticCurveTo(x - 12, y + 10, x - 24, y);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 9, y + 6);
    ctx.quadraticCurveTo(x + i * 13, y + 30, x + i * 8, y + 52 - Math.abs(i) * 6);
    ctx.stroke();
  }
  circle(ctx, x - 7, y - 10, 2.4, '#8c5a7a');
  circle(ctx, x + 7, y - 10, 2.4, '#8c5a7a');
}
function chest(ctx, x, ground, open) {
  rect(ctx, x - 34, ground - 30, 68, 32, '#7a4a30');
  if (open) {
    poly(ctx, [[x - 34, ground - 30], [x - 44, ground - 58], [x + 26, ground - 64], [x + 34, ground - 30]], '#8c5a36');
    ellipse(ctx, x, ground - 32, 30, 9, '#ffd97a');
    circle(ctx, x - 14, ground - 38, 6, '#e0a458');
    circle(ctx, x + 10, ground - 40, 7, '#ffd97a');
  } else {
    ctx.fillStyle = '#8c5a36';
    ctx.beginPath();
    ctx.arc(x, ground - 30, 34, Math.PI, 0);
    ctx.fill();
  }
  rect(ctx, x - 5, ground - 34, 10, 36, '#c8a24a');
  circle(ctx, x, ground - 18, 6, '#e0a458');
  circle(ctx, x, ground - 18, 2.6, '#7a5a1e');
}
function shell(ctx, x, y) {
  ctx.fillStyle = '#f2c6c6';
  ctx.beginPath();
  ctx.arc(x, y, 13, Math.PI, 0);
  ctx.fill();
  for (let i = -2; i <= 2; i++) line(ctx, x, y, x + i * 6, y - 11 + Math.abs(i) * 2, '#d89cae', 2);
}

export const SCENES = [
  {
    name: 'Harbor Dawn', draw: harbor,
    diffs: [
      { id: 'flag', x: 335, y: 188, r: 30, label: 'the harbour flag changed colour' },
      { id: 'bird', x: 352, y: 128, r: 30, label: 'a gull went missing' },
      { id: 'sail', x: 180, y: 284, r: 34, label: 'the big sail lost its red band' },
      { id: 'lighthouse', x: 69, y: 158, r: 36, label: 'the lighthouse stripes turned teal' },
      { id: 'buoy', x: 520, y: 372, r: 32, label: 'an extra buoy appeared' },
      { id: 'window', x: 406, y: 216, r: 30, label: 'a lit window went dark' },
      { id: 'crate', x: 381, y: 250, r: 32, label: 'the top crate vanished' },
      { id: 'cloud', x: 205, y: 96, r: 42, label: 'a small cloud drifted away' },
    ],
  },
  {
    name: 'Alpine Village', draw: alpine,
    diffs: [
      { id: 'hat', x: 452, y: 310, r: 30, label: "the snowman's hat turned red" },
      { id: 'button', x: 452, y: 364, r: 28, label: 'the snowman lost a button' },
      { id: 'smoke', x: 256, y: 196, r: 42, label: 'the chimney stopped smoking' },
      { id: 'pine', x: 508, y: 286, r: 44, label: 'a pine tree is gone' },
      { id: 'sled', x: 118, y: 390, r: 44, label: 'the sled slid sideways' },
      { id: 'peak', x: 392, y: 52, r: 30, label: 'a star appeared over the peak' },
      { id: 'sun', x: 84, y: 66, r: 42, label: 'the sun shrank' },
    ],
  },
  {
    name: 'Night Market', draw: market,
    diffs: [
      { id: 'lantern', x: 397, y: 147, r: 34, label: 'a lantern went out' },
      { id: 'awning', x: 104, y: 228, r: 40, label: 'one awning stripe changed colour' },
      { id: 'fruit', x: 126, y: 310, r: 38, label: 'the apples became limes' },
      { id: 'sign', x: 197, y: 253, r: 40, label: 'the tea sign points the other way' },
      { id: 'cat', x: 512, y: 332, r: 40, label: 'the cat slipped away' },
      { id: 'star', x: 432, y: 64, r: 34, label: 'a star is missing' },
      { id: 'moon', x: 496, y: 58, r: 38, label: 'the crescent became a full moon' },
    ],
  },
  {
    name: 'The Greenhouse', draw: greenhouse,
    diffs: [
      { id: 'flower', x: 84, y: 196, r: 42, label: 'the pink blooms turned cream' },
      { id: 'pot', x: 488, y: 212, r: 42, label: 'a potted plant vanished' },
      { id: 'can', x: 278, y: 342, r: 46, label: 'the watering can moved and blushed' },
      { id: 'butterfly', x: 300, y: 150, r: 40, label: 'the butterfly changed colour' },
      { id: 'bee', x: 176, y: 172, r: 32, label: 'the bee flew off' },
      { id: 'leaf', x: 44, y: 304, r: 44, label: 'the monstera grew a leaf' },
      { id: 'pane', x: 280, y: 98, r: 60, label: 'a glasshouse bar is missing' },
    ],
  },
  {
    name: 'Desert Observatory', draw: observatory,
    diffs: [
      { id: 'dome', x: 394, y: 214, r: 52, label: 'the dome was repainted purple' },
      { id: 'shooting', x: 458, y: 62, r: 46, label: 'a shooting star crossed' },
      { id: 'owl', x: 140, y: 262, r: 36, label: 'the owl left its post' },
      { id: 'tent', x: 232, y: 338, r: 48, label: 'the tent changed colour' },
      { id: 'flower', x: 92, y: 276, r: 34, label: 'the cactus bloomed' },
      { id: 'cactus', x: 196, y: 362, r: 36, label: 'a small cactus is gone' },
      { id: 'window', x: 433, y: 293, r: 36, label: 'a window went dark and wide' },
    ],
  },
  {
    name: 'Coral Cove', draw: cove,
    diffs: [
      { id: 'turtle', x: 356, y: 144, r: 54, label: "the turtle's shell lost its pattern" },
      { id: 'fish', x: 452, y: 96, r: 40, label: 'a fish changed colour' },
      { id: 'school', x: 206, y: 128, r: 36, label: 'a fish left the school' },
      { id: 'chest', x: 238, y: 352, r: 48, label: 'the treasure chest opened' },
      { id: 'starfish', x: 150, y: 398, r: 32, label: 'the starfish turned teal' },
      { id: 'weed', x: 196, y: 348, r: 44, label: 'a tuft of seaweed vanished' },
      { id: 'pearl', x: 520, y: 380, r: 38, label: 'an oyster opened with a pearl' },
    ],
  },
];

// Every place hides exactly seven lies: scenes that list more candidates
// rotate which seven are live, keyed by the round seed, so replays differ.
export function pickDiffs(scene, seed) {
  const all = scene.diffs;
  if (all.length <= 7) return all.slice();
  const start = ((seed % all.length) + all.length) % all.length;
  const picked = [];
  for (let i = 0; i < 7; i++) picked.push(all[(start + i) % all.length]);
  return picked;
}
