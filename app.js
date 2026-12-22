(() => {
'use strict';
const D = window.INVITE, $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const f1 = n => +(+n).toFixed(1);

$('gdefs').innerHTML = `
<linearGradient id="G" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a6420"/><stop offset=".35" stop-color="#d4ac5c"/><stop offset=".5" stop-color="#f6e2a8"/><stop offset=".65" stop-color="#c99a3e"/><stop offset="1" stop-color="#7a5418"/></linearGradient>
<linearGradient id="GH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a77b2c"/><stop offset=".5" stop-color="#f3dc9a"/><stop offset="1" stop-color="#a77b2c"/></linearGradient>
<linearGradient id="MR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a1530"/><stop offset=".5" stop-color="#9a2f52"/><stop offset="1" stop-color="#5a1530"/></linearGradient>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2cfd2"/><stop offset=".35" stop-color="#f6dfe0"/><stop offset=".62" stop-color="#ece3ef"/><stop offset=".8" stop-color="#f9ece6"/><stop offset="1" stop-color="#fdf3ea"/></linearGradient>
<radialGradient id="sun"><stop offset="0" stop-color="#fffaf0" stop-opacity=".95"/><stop offset=".4" stop-color="#fff2e2" stop-opacity=".5"/><stop offset="1" stop-color="#fff2e2" stop-opacity="0"/></radialGradient>
<linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fdf3ee" stop-opacity=".95"/></linearGradient>
<linearGradient id="marble" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9dccf"/><stop offset=".45" stop-color="#fffaf4"/><stop offset="1" stop-color="#e2d2c4"/></linearGradient>
<linearGradient id="marbleV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf4"/><stop offset="1" stop-color="#eadcd0"/></linearGradient>
<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1e4dc"/><stop offset="1" stop-color="#fbf3ec"/></linearGradient>
<linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ccfd3"/><stop offset=".5" stop-color="#b8dfe0"/><stop offset="1" stop-color="#7fb8c2"/></linearGradient>
<linearGradient id="pBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f7fd0"/><stop offset=".55" stop-color="#1550a8"/><stop offset="1" stop-color="#0c2f6e"/></linearGradient>
<linearGradient id="pTrain" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a7a5a"/><stop offset=".5" stop-color="#5f9a62"/><stop offset="1" stop-color="#8aa85a"/></linearGradient>
<radialGradient id="eyeO"><stop offset="0" stop-color="#1a2f7a"/><stop offset=".35" stop-color="#2a63b8"/><stop offset=".55" stop-color="#9a6a2a"/><stop offset=".75" stop-color="#3f8f5a"/><stop offset="1" stop-color="#c8b55a"/></radialGradient>
<radialGradient id="roseG" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#fbe3e6"/><stop offset=".6" stop-color="#f2b8c3"/><stop offset="1" stop-color="#e08ea2"/></radialGradient>
<radialGradient id="roseP" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#fff2ea"/><stop offset=".6" stop-color="#f6d2c0"/><stop offset="1" stop-color="#e9ad98"/></radialGradient>
<radialGradient id="lotusG" cx="50%" cy="80%" r="80%"><stop offset="0" stop-color="#fff4f6"/><stop offset=".6" stop-color="#f4b6c8"/><stop offset="1" stop-color="#d9789a"/></radialGradient>
<radialGradient id="halo"><stop offset="0" stop-color="#fff3d0" stop-opacity=".8"/><stop offset=".4" stop-color="#ffe0a8" stop-opacity=".25"/><stop offset="1" stop-color="#ffe0a8" stop-opacity="0"/></radialGradient>
<radialGradient id="fireG" cx="50%" cy="80%" r="70%"><stop offset="0" stop-color="#fff6c8"/><stop offset=".4" stop-color="#ffb43a"/><stop offset="1" stop-color="#d2401c"/></radialGradient>
<filter id="b2"><feGaussianBlur stdDeviation="2"/></filter>
<filter id="b6"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="b14" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="soft" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#7a4a4a" flood-opacity=".18"/></filter>`;

/* ---------- arch helper ---------- */
function cuspArch(x0, x1, ys, ya, lobes = 7) {
  const cx = (x0 + x1) / 2, pts = [];
  for (let i = 0; i <= lobes; i++) { const u = i / lobes, a = Math.PI * (1 - u); pts.push([cx + Math.cos(a) * (x1 - x0) / 2, ys - Math.sin(a) * (ys - ya)]) }
  let d = `M${f1(x0)} ${f1(ys)}`;
  for (let i = 1; i < pts.length; i++) { const [x, y] = pts[i], ch = Math.hypot(x - pts[i - 1][0], y - pts[i - 1][1]); d += ` A${f1(ch * .58)} ${f1(ch * .58)} 0 0 1 ${f1(x)} ${f1(y)}` }
  return { d, pts };
}
function rosette(cx, cy, r, n, fill = 'url(#G)', core = '#a3182f') {
  let p = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${fill}" stroke-width="2"/>`;
  for (let i = 0; i < n; i++) p += `<ellipse cx="${cx}" cy="${f1(cy - r * .55)}" rx="${f1(r * .12)}" ry="${f1(r * .36)}" transform="rotate(${f1(i * 360 / n)} ${cx} ${cy})" fill="${fill}" opacity=".9"/>`;
  return p + `<circle cx="${cx}" cy="${cy}" r="${f1(r * .24)}" fill="${fill}"/><circle cx="${cx}" cy="${cy}" r="${f1(r * .1)}" fill="${core}"/>`;
}

/* ---------- flora ---------- */
const LEAF = ['#7f9c6e', '#93ad7f', '#a8bf92', '#6e8c62'];
function leaf(x, y, a, s, c) { return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${f1(s)})"><path d="M0 0 Q12 -9 26 0 Q12 9 0 0Z" fill="${c}"/><path d="M1 0 L23 0" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/></g>` }
function rose(x, y, r, pal = 'url(#roseG)', dark = '#c96f86') {
  let s = `<g transform="translate(${f1(x)} ${f1(y)})">`;
  for (let i = 0; i < 6; i++) s += `<ellipse cx="0" cy="${f1(-r * .55)}" rx="${f1(r * .55)}" ry="${f1(r * .5)}" transform="rotate(${i * 60 + 15})" fill="${pal}"/>`;
  s += `<circle r="${f1(r * .72)}" fill="${pal}"/><path d="M${f1(-r * .15)} 0 a${f1(r * .16)} ${f1(r * .16)} 0 1 1 ${f1(r * .32)} 0 a${f1(r * .3)} ${f1(r * .3)} 0 1 1 ${f1(-r * .6)} 0 a${f1(r * .46)} ${f1(r * .46)} 0 1 1 ${f1(r * .9)} ${f1(r * .1)}" fill="none" stroke="${dark}" stroke-width="${f1(Math.max(.8, r * .07))}" stroke-linecap="round" opacity=".75"/>`;
  return s + `</g>`;
}
function wisteria(x, y, len, seed, o = 0) {
  const R = rng(seed); let s = `<g class="swing" style="--o:${f1(o)}s"><path d="M${x} ${y} q${f1(R() * 10 - 5)} ${len * .5} ${f1(R() * 8 - 4)} ${len}" stroke="#8aa070" stroke-width="1.2" fill="none"/>`;
  const n = Math.round(len / 7);
  for (let i = 0; i < n; i++) {
    const u = i / n, w = (1 - u) * 13 + 3, cy = y + u * len;
    for (let k = 0; k < 3; k++) s += `<circle cx="${f1(x + (R() - .5) * w * 2)}" cy="${f1(cy + R() * 5)}" r="${f1(2.2 + (1 - u) * 2.6 * R() + 1)}" fill="${['#c9b2dd', '#b59bd0', '#e0d2ec', '#a98cc6'][Math.floor(R() * 4)]}"/>`;
  }
  return s + `</g>`;
}
function bush(x, y, w, seed, roseFill = 'url(#roseG)') { // rose bush cluster
  const R = rng(seed); let s = '';
  for (let i = 0; i < 26; i++) { const a = R() * Math.PI, rr = R() * w; s += leaf(x + Math.cos(a) * rr - w * .1, y - Math.sin(a) * rr * .8, R() * 360, .8 + R() * .9, LEAF[i % 4]) }
  for (let i = 0; i < 9; i++) { const a = .2 + R() * 2.7, rr = R() * w * .8; s += rose(x + Math.cos(a) * rr, y - Math.sin(a) * rr * .7, 9 + R() * 11, R() < .35 ? 'url(#roseP)' : roseFill) }
  for (let i = 0; i < 8; i++) s += `<circle cx="${f1(x + (R() - .5) * w * 2)}" cy="${f1(y - R() * w * .8)}" r="${f1(2 + R() * 2)}" fill="#fff" opacity=".9"/>`;
  return s;
}
function lotus(x, y, s) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><ellipse cx="14" cy="6" rx="34" ry="9" fill="#7fa36a"/><ellipse cx="14" cy="5" rx="30" ry="7" fill="#9bbd83"/>
  <path d="M0 0 C-22 -6 -26 -22 -18 -30 C-8 -20 -4 -10 0 0Z" fill="url(#lotusG)"/><path d="M0 0 C22 -6 26 -22 18 -30 C8 -20 4 -10 0 0Z" fill="url(#lotusG)"/>
  <path d="M0 0 C-12 -12 -10 -32 0 -42 C10 -32 12 -12 0 0Z" fill="url(#lotusG)"/><path d="M0 0 C-16 -8 -18 -26 -8 -36 C-4 -22 -2 -12 0 0Z" fill="#f7c9d6"/><path d="M0 0 C16 -8 18 -26 8 -36 C4 -22 2 -12 0 0Z" fill="#f7c9d6"/></g>`;
}

/* ---------- peacock (facing right, feet at 0,0) ---------- */
function peacock(seed) {
  const R = rng(seed); let s = '<g class="tail">';
  // flowing train down-left
  for (let i = 0; i < 11; i++) {
    const a = -.35 + i * .1, L = 330 + R() * 70, ex = -40 - Math.cos(a) * L, ey = -96 + Math.sin(a + .55) * L * .55;
    const mx = (ex - 40) / 2, my = (ey - 96) / 2 - 30;
    s += `<path d="M-36 -104 Q${f1(mx)} ${f1(my - 10)} ${f1(ex)} ${f1(ey)}" stroke="url(#pTrain)" stroke-width="${f1(16 - i * .6)}" stroke-linecap="round" fill="none" opacity=".92"/>`;
    s += `<path d="M-36 -104 Q${f1(mx)} ${f1(my - 10)} ${f1(ex)} ${f1(ey)}" stroke="#d8d28a" stroke-width="1" stroke-dasharray="2 7" fill="none" opacity=".7"/>`;
    for (const u of [.55, .78, 1]) {
      const t = u, px = (1 - t) * (1 - t) * -36 + 2 * (1 - t) * t * mx + t * t * ex, py = (1 - t) * (1 - t) * -104 + 2 * (1 - t) * t * (my - 10) + t * t * ey, sc = .55 + u * .55;
      s += `<ellipse cx="${f1(px)}" cy="${f1(py)}" rx="${f1(11 * sc)}" ry="${f1(8 * sc)}" fill="url(#eyeO)"/><ellipse cx="${f1(px)}" cy="${f1(py)}" rx="${f1(4 * sc)}" ry="${f1(3.2 * sc)}" fill="#0f1f5a"/>`;
    }
  }
  s += '</g>';
  // legs
  s += `<path d="M-6 -70 L-10 -2 M10 -70 L14 -2" stroke="#9a8a7a" stroke-width="4" stroke-linecap="round"/><path d="M-22 0 L0 0 M2 0 L26 0" stroke="#9a8a7a" stroke-width="3" stroke-linecap="round"/>`;
  // body + wing
  s += `<ellipse cx="-6" cy="-104" rx="54" ry="34" transform="rotate(-16 -6 -104)" fill="url(#pBlue)"/>`;
  s += `<path d="M-46 -116 C-20 -132 20 -126 30 -106 C12 -96 -24 -92 -52 -100Z" fill="#c9a77a"/><path d="M-40 -110 C-16 -118 10 -116 22 -106" stroke="#8a6a4a" stroke-width="1.2" fill="none"/><path d="M-42 -103 C-18 -108 6 -106 18 -100" stroke="#8a6a4a" stroke-width="1.2" fill="none"/>`;
  // neck + head (bobs)
  s += `<g class="headb" style="--o:${f1(R() * 3)}s"><path d="M10 -118 C34 -150 18 -196 32 -236 L50 -232 C42 -196 62 -150 34 -104Z" fill="url(#pBlue)"/>
  <circle cx="42" cy="-240" r="13" fill="#1f62c0"/><path d="M53 -244 L70 -238 L53 -234Z" fill="#c8b8a0"/><path d="M38 -246 C44 -250 50 -248 52 -243 C46 -244 42 -243 38 -246Z" fill="#fff"/><circle cx="46" cy="-243" r="2" fill="#111"/>
  ${[-14, -6, 2, 10, 18].map((d, k) => `<line x1="40" y1="-252" x2="${f1(36 + d * .9)}" y2="${f1(-282 + Math.abs(d) * .4)}" stroke="#1f62c0" stroke-width="1.3"/><circle cx="${f1(36 + d * .9)}" cy="${f1(-284 + Math.abs(d) * .4)}" r="3.4" fill="#2a8fd0"/>`).join('')}</g>`;
  return s;
}

/* ---------- fountain (base at 0,0) ---------- */
function fountain() {
  let s = `<ellipse cx="0" cy="0" rx="120" ry="22" fill="#e4d4c6"/>`;
  s += `<path d="M-46 0 C-40 -40 -26 -70 -22 -110 L22 -110 C26 -70 40 -40 46 0Z" fill="url(#marble)"/>`;
  s += `<ellipse cx="0" cy="-112" rx="150" ry="26" fill="#e8dacd"/><path d="M-150 -112 Q-140 -82 0 -78 Q140 -82 150 -112Z" fill="url(#marble)"/><ellipse cx="0" cy="-114" rx="138" ry="20" fill="#b7dde0"/>`;
  s += `<path d="M-20 -118 C-16 -150 -12 -175 -10 -200 L10 -200 C12 -175 16 -150 20 -118Z" fill="url(#marble)"/>`;
  s += `<ellipse cx="0" cy="-202" rx="78" ry="15" fill="#e8dacd"/><path d="M-78 -202 Q-70 -184 0 -182 Q70 -184 78 -202Z" fill="url(#marble)"/><ellipse cx="0" cy="-204" rx="70" ry="11" fill="#b7dde0"/>`;
  s += `<path d="M-8 -206 L-6 -250 L6 -250 L8 -206Z" fill="url(#marble)"/><ellipse cx="0" cy="-252" rx="18" ry="6" fill="#efe3d8"/><path d="M-6 -256 Q0 -276 6 -256Z" fill="#efe3d8"/>`;
  // water jets & sheets
  let w = '';
  for (const sx of [-1, 1]) {
    w += `<path class="flow" style="--o:${sx * .2}s" d="M0 -270 C${sx * 30} -320 ${sx * 60} -260 ${sx * 72} -206" stroke="#e8f6f7" stroke-width="3" fill="none" opacity=".95"/>`;
    w += `<path class="flow" style="--o:${sx * .4}s" d="M0 -270 C${sx * 18} -300 ${sx * 38} -260 ${sx * 44} -208" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>`;
    w += `<path class="flow" style="--o:.3s" d="M${sx * 76} -200 C${sx * 92} -180 ${sx * 120} -150 ${sx * 140} -116" stroke="#e6f5f6" stroke-width="4" fill="none" opacity=".85"/>`;
    w += `<path class="flow" style="--o:.1s" d="M${sx * 146} -110 C${sx * 160} -80 ${sx * 168} -40 ${sx * 172} -6" stroke="#e6f5f6" stroke-width="5" fill="none" opacity=".75"/>`;
  }
  w += `<path class="flow" d="M0 -258 L0 -300" stroke="#fff" stroke-width="3" opacity=".9"/>`;
  for (let i = 0; i < 8; i++) w += `<circle class="drop" style="--o:${f1(i * .17)}s" cx="${f1(-120 + i * 34)}" cy="-100" r="2" fill="#fff"/>`;
  return s + w;
}

/* ---------- balustrade ---------- */
function balustrade(x0, x1, y) {
  let s = `<rect x="${x0}" y="${y + 98}" width="${x1 - x0}" height="20" fill="url(#marbleV)"/>`;
  for (let x = x0 + 8; x < x1; x += 30) s += `<path d="M${x} ${y + 26} q-7 10 -3 22 q-8 14 -3 30 q-5 10 -2 20 l16 0 q3 -10 -2 -20 q5 -16 -3 -30 q4 -12 -3 -22Z" fill="url(#marble)"/>`;
  for (let x = x0; x < x1; x += 300) s += `<rect x="${x - 4}" y="${y + 6}" width="34" height="112" fill="url(#marble)"/><rect x="${x - 10}" y="${y}" width="46" height="12" fill="#f4ebe2"/>`;
  s += `<rect x="${x0}" y="${y + 6}" width="${x1 - x0}" height="22" fill="url(#marbleV)"/><rect x="${x0}" y="${y + 26}" width="${x1 - x0}" height="3" fill="#d9c6b6"/>`;
  return s;
}

/* ---------- butterflies ---------- */
function butterfly(x, y, c, o) {
  return `<g class="bfly" style="--o:${o}s"><g transform="translate(${x} ${y})"><path class="wing" d="M0 0 C-14 -16 -24 -6 -18 4 C-22 12 -10 16 0 4Z" fill="${c}"/><path class="wing r" d="M0 0 C14 -16 24 -6 18 4 C22 12 10 16 0 4Z" fill="${c}"/><line x1="0" y1="-4" x2="0" y2="8" stroke="#5a3a4a" stroke-width="1.6"/></g></g>`;
}

/* ---------- full balcony scene; width W units, height 1600 ---------- */
function balconyScene(W, opt = {}) {
  const H = 1600, cx = W / 2, R = rng(opt.seed || 3), ph = Math.min(340, W * .43), fs = Math.min(1, W / 880), pk = Math.min(270, W * .28);
  let s = `<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="${cx}" cy="820" r="560" fill="url(#sun)"/>`;
  // clouds
  for (let i = 0; i < Math.ceil(W / 260); i++) { const x = R() * W, y = 180 + R() * 520, w = 120 + R() * 160; s += `<g class="cloud" style="--o:${f1(-R() * 60)}s" filter="url(#b14)" opacity=".85"><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(w)}" ry="${f1(w * .22)}" fill="#fff"/><ellipse cx="${f1(x + w * .35)}" cy="${f1(y - w * .12)}" rx="${f1(w * .55)}" ry="${f1(w * .2)}" fill="#fff"/></g>` }
  // gold glints
  for (let i = 0; i < Math.ceil(W / 60); i++) { const x = f1(R() * W), y = f1(140 + R() * 760), sc = f1(.4 + R() * .7); s += `<path class="twk" style="--o:${f1(R() * 4)}s" transform="translate(${x} ${y}) scale(${sc})" d="M0 -12 L2.4 -2.4 L12 0 L2.4 2.4 L0 12 L-2.4 2.4 L-12 0 L-2.4 -2.4Z" fill="#fff6d8"/>` }
  // birds
  for (let i = 0; i < 4; i++) { const x = cx - 200 + R() * 420, y = 560 + R() * 160; s += `<path d="M${f1(x - 9)} ${f1(y)} q5 -6 9 0 q4 -6 9 0" stroke="#9a7480" stroke-width="1.6" fill="none"/>` }
  // mountains (3 layers)
  [[760, 200, '#e8c9d4', 11], [840, 160, '#dbb5c8', 12], [910, 120, '#cfa6bf', 13]].forEach(([base, amp, col, sd]) => {
    const Rm = rng(sd); let d = `M0 ${base + 120}`; let x = -60;
    while (x < W + 120) { const nx = x + 120 + Rm() * 160, py = base - Rm() * amp; d += ` Q${f1(x + (nx - x) * .5)} ${f1(py - amp * .35)} ${f1(nx)} ${f1(base + 40 - Rm() * 50)}`; x = nx }
    s += `<path d="${d} L${W} 1100 L0 1100Z" fill="${col}"/>`;
  });
  s += `<rect x="0" y="820" width="${W}" height="260" fill="url(#mist)"/>`;
  // garden trees behind balustrade
  for (const side of [-1, 1]) for (let i = 0; i < Math.ceil(W / 90); i++) {
    const x = side < 0 ? cx - 330 - R() * (cx + 50) : cx + 330 + R() * (cx + 50), y = 930 + R() * 120, r = 40 + R() * 60;
    s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${['#b3c9a3', '#9fb98f', '#c4d6b5', '#8faa82'][i % 4]}" filter="url(#b6)" opacity=".92"/>`;
  }
  for (const x of [cx - 460, cx - 380, cx + 390, cx + 470, cx - 900, cx + 900]) s += `<ellipse cx="${f1(x)}" cy="930" rx="26" ry="120" fill="#86a47c" opacity=".85" filter="url(#b2)"/>`;
  // balustrade + terrace floor
  s += balustrade(0, W, 1010);
  s += `<rect x="0" y="1128" width="${W}" height="${H - 1128}" fill="url(#floor)"/>`;
  for (let i = -14; i <= 14; i++) s += `<line x1="${f1(cx + i * 30)}" y1="1128" x2="${f1(cx + i * 240)}" y2="${H}" stroke="#e2cfc2" stroke-width="1.2"/>`;
  for (const y of [1180, 1250, 1340, 1460]) s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#e8d8cc" stroke-width="1.2"/>`;
  // pool (scaled up a little on wide screens)
  const g = clamp(W / 1500, 1, 1.45);
  s += `<g transform="translate(${cx} 1450) scale(${f1(g)}) translate(${-cx} -1450)">`;
  const pool = (h, y0, y1, yb) => `M${f1(cx - h)} ${y0 + 48} Q${f1(cx - h)} ${y0} ${f1(cx - h + 70)} ${y0} L${f1(cx + h - 70)} ${y0} Q${f1(cx + h)} ${y0} ${f1(cx + h)} ${y0 + 48} Q${f1(cx + h)} ${y1} ${cx} ${yb} Q${f1(cx - h)} ${y1} ${f1(cx - h)} ${y0 + 48}Z`;
  s += `<path d="${pool(ph, 1238, 1440, 1450)}" fill="#efe3d8"/><path d="${pool(ph - 18, 1252, 1428, 1436)}" fill="url(#water)"/>`;
  for (let i = 0; i < 5; i++) s += `<ellipse class="ripple" style="--o:${f1(i * .8)}s" cx="${f1(cx - ph * .6 + i * ph * .3)}" cy="${f1(1330 + (i % 2) * 40)}" rx="40" ry="8" fill="none" stroke="#fff" stroke-width="1.5"/>`;
  s += `<path d="M${f1(cx - ph * .7)} 1270 L${f1(cx + ph * .7)} 1270" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`;
  s += `<g transform="translate(${cx} 1336) scale(${f1(fs)})">${fountain()}</g>`;
  s += lotus(cx - ph * .68, 1372, .9) + lotus(cx + ph * .62, 1392, .8) + lotus(cx - ph * .35, 1414, .65) + lotus(cx + ph * .35, 1420, .6) + lotus(cx + ph * .8, 1330, .55);
  s += `</g>`;
  // peacocks
  s += `<g transform="translate(${f1(cx - pk * g)} 1510) scale(${f1(g)})">${peacock(5)}</g><g transform="translate(${f1(cx + pk * g)} 1510) scale(${f1(-g)} ${f1(g)})">${peacock(9)}</g>`;
  // butterflies
  s += butterfly(cx - 160, 760, '#f3a9c0', 0) + butterfly(cx + 140, 690, '#c9b2dd', -5) + butterfly(cx + 40, 900, '#f6c48a', -9);
  // foreground arch frame
  const pw = Math.min(90, W * .1), ys = opt.archY || 520, a = cuspArch(pw, W - pw, ys, 60, W > 1400 ? 11 : 7);
  s += `<path d="${a.d} L${W} ${ys} L${W} 0 L0 0 L0 ${ys}Z" fill="url(#marbleV)" filter="url(#soft)"/>`;
  s += `<path d="${a.d}" fill="none" stroke="url(#G)" stroke-width="5"/><path d="${cuspArch(pw + 14, W - pw - 14, ys + 6, 76, W > 1400 ? 11 : 7).d}" fill="none" stroke="#e2cfbf" stroke-width="2"/>`;
  for (const [x0] of [[0], [W - pw]]) s += `<rect x="${f1(x0)}" y="${ys}" width="${f1(pw)}" height="${H - ys}" fill="url(#marble)" filter="url(#soft)"/><rect x="${f1(x0 + pw * .18)}" y="${ys + 40}" width="${f1(pw * .64)}" height="${H - ys - 80}" fill="none" stroke="#e2cfbf" stroke-width="2"/><rect x="${f1(x0 - 4)}" y="${ys - 6}" width="${f1(pw + 8)}" height="18" fill="url(#GH)"/>`;
  // vines, roses, wisteria along the arch
  const P = a.pts, Rv = rng(opt.seed2 || 21);
  for (let i = 0; i < P.length - 1; i++) {
    const [x0, y0] = P[i], [x1, y1] = P[i + 1];
    for (let k = 0; k < 6; k++) { const u = Rv(), x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + 8; s += leaf(x, y, Rv() * 360, .7 + Rv() * .7, LEAF[k % 4]) }
  }
  const wN = Math.max(6, Math.round(W / 70));
  for (let i = 0; i < wN; i++) { const u = (i + .5) / wN; const ang = Math.PI * (1 - u); const x = cx + Math.cos(ang) * (W / 2 - pw), y = ys - Math.sin(ang) * (ys - 60) + 14; if (Rv() < .8) s += wisteria(f1(x), f1(y), 70 + Rv() * (u > .2 && u < .8 ? 70 : 170), i * 7 + 3, Rv() * 4) }
  for (let i = 0; i < P.length; i++) { const [x, y] = P[i]; if (i % 2 === 0 || i === P.length - 1) s += rose(x, y + 4, 14 + Rv() * 8, Rv() < .5 ? 'url(#roseP)' : 'url(#roseG)') }
  s += bush(pw * .6, ys + 10, 90, 31) + bush(W - pw * .6, ys + 10, 90, 37);
  s += bush(20, H - 20, 200, 41) + bush(W - 20, H - 20, 200, 47);
  return s;
}
function NK(fill) { return `<g fill="${fill}"><path d="M134 40 C104 40 84 52 80 72 C76 92 92 104 106 98 C118 93 116 78 106 78 C100 78 97 84 100 88" fill="none" stroke="${fill}" stroke-width="3.2" stroke-linecap="round"/><path d="M134 38 C110 37 90 44 82 60 C96 48 114 44 134 44 Z"/><rect x="148" y="42" width="5" height="198"/><rect x="128" y="236" width="46" height="4"/><rect x="128" y="38" width="42" height="5"/><path d="M150 40 L182 40 L268 240 L236 240 Z"/><rect x="262" y="40" width="5" height="200"/><rect x="246" y="38" width="38" height="5"/><path d="M263 150 L266 155 L344 44 L339 40 Z"/><rect x="324" y="38" width="38" height="5"/><path d="M270 132 C292 160 304 208 332 238 C352 260 384 272 412 254 C390 266 362 258 344 236 C322 210 306 168 288 128 Z"/></g>` }
function ganesha(x = 540, y = 262, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-26 -66 L-18 -84 L-9 -70 L0 -92 L9 -70 L18 -84 L26 -66Z" fill="url(#MR)"/><rect x="-28" y="-68" width="56" height="9" rx="3" fill="url(#MR)"/><circle cx="0" cy="-92" r="4" fill="#c23a3a"/>
  <path d="M-24 -54 C-64 -66 -92 -30 -82 4 C-74 30 -42 34 -26 12 C-34 4 -36 -16 -24 -30Z" fill="#fff6f2" stroke="url(#MR)" stroke-width="4"/>
  <path d="M24 -54 C64 -66 92 -30 82 4 C74 30 42 34 26 12 C34 4 36 -16 24 -30Z" fill="#fff6f2" stroke="url(#MR)" stroke-width="4"/>
  <path d="M-58 -24 C-62 -6 -54 8 -40 12 M58 -24 C62 -6 54 8 40 12" stroke="#c98aa0" stroke-width="3" fill="none"/>
  <path d="M-26 -58 Q0 -66 26 -58 L22 -10 Q14 6 10 22 L-10 22 Q-14 6 -22 -10Z" fill="url(#MR)"/>
  <path d="M0 -10 C-6 14 -12 34 0 50 C10 62 28 58 26 44 C24 34 12 36 14 46" fill="none" stroke="url(#MR)" stroke-width="13" stroke-linecap="round"/>
  <path d="M-10 -36 Q0 -30 10 -36" stroke="#9a6a2a" stroke-width="2.5" fill="none"/><circle cx="0" cy="-46" r="4.5" fill="#c23a3a"/>
  <path d="M-58 76 Q-28 58 0 70 Q28 58 58 76" fill="none" stroke="url(#MR)" stroke-width="4"/><path d="M-36 82 Q0 70 36 82" fill="none" stroke="url(#MR)" stroke-width="2.5"/></g>`;
}

/* ---------- mandap + couple (gold silhouettes) ---------- */
function groom() {
  return `<g fill="url(#MR)">
  <path d="M-16 -150 L0 -150 L-18 -8 L-32 -8Z"/><path d="M4 -150 L20 -150 L28 -8 L14 -8Z"/>
  <path d="M-34 -10 L-14 -10 L-12 0 L-40 0 Q-52 -3 -46 -12 Q-42 -8 -34 -10Z"/><path d="M12 -10 L32 -10 L34 0 L8 0Z"/>
  <path d="M-22 -338 Q0 -346 24 -334 C34 -296 36 -246 38 -210 C46 -170 58 -138 64 -112 Q0 -100 -62 -112 C-54 -140 -44 -172 -38 -210 C-38 -250 -38 -296 -22 -338Z"/>
  <rect x="-8" y="-358" width="15" height="24"/>
  <path d="M10 -398 C26 -394 30 -372 22 -358 L6 -351 C-6 -349 -14 -351 -18 -356 L-20 -362 L-23 -365 L-21 -369 L-27 -376 L-20 -384 L-21 -392 C-16 -400 0 -404 10 -398Z"/>
  <path d="M-24 -389 C-27 -410 -10 -421 8 -419 C29 -417 35 -400 29 -384 L24 -382 C20 -393 0 -397 -22 -385Z"/>
  <path d="M24 -392 C42 -380 46 -350 42 -318 L35 -320 C37 -350 33 -372 20 -386Z"/>
  <path d="M-6 -416 C-12 -440 -2 -458 12 -464 C4 -450 2 -436 3 -416Z"/>
  <path d="M-24 -330 L-12 -326 L-26 -264 L-22 -240 L-34 -233 L-40 -264Z"/><circle cx="-30" cy="-236" r="7"/>
  <path d="M14 -332 C40 -300 47 -250 45 -198 L36 -196 C36 -250 30 -296 8 -326Z"/></g>
  <circle cx="-4" cy="-413" r="4" fill="#b3203a"/>
  <path d="M-19 -334 C-30 -298 -20 -268 -2 -268 C11 -273 15 -300 15 -330" fill="none" stroke="#f2811d" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 6"/>
  <path d="M-38 -312 L-44 -150" fill="none" stroke="#e8c26a" stroke-width="2" stroke-dasharray="2 10"/><path d="M-60 -122 Q0 -110 62 -122" fill="none" stroke="#e8c26a" stroke-width="2.5"/><path d="M-56 -134 Q0 -122 58 -134" fill="none" stroke="#e8c26a" stroke-width="1.2" stroke-dasharray="2 5"/><path d="M-38 -212 Q0 -204 38 -212" fill="none" stroke="#e8c26a" stroke-width="2"/>`;
}
function bride() {
  return `<g fill="url(#MR)">
  <path d="M-30 -212 C-52 -150 -82 -70 -106 -4 Q0 8 106 -4 C84 -70 54 -150 30 -212Z"/>
  <path d="M-20 -292 Q0 -300 20 -290 L28 -210 L-28 -210Z"/>
  <rect x="-7" y="-314" width="13" height="22"/>
  <path d="M9 -352 C24 -348 27 -328 20 -316 L5 -310 C-5 -308 -12 -310 -15 -314 L-17 -319 L-20 -322 L-18 -326 L-23 -332 L-17 -339 L-18 -346 C-14 -353 0 -356 9 -352Z"/>
  <path d="M-23 -345 C-22 -364 -6 -374 10 -372 C31 -368 41 -342 43 -300 C47 -250 63 -200 78 -146 L60 -142 C46 -194 31 -240 23 -296 C21 -322 13 -342 -5 -352 C-14 -354 -20 -350 -23 -345Z"/>
  <path d="M-16 -288 L-6 -284 L-22 -238 L-38 -228 L-42 -236 L-30 -248Z"/><circle cx="-38" cy="-232" r="6"/></g>
  <path d="M-96 -22 Q0 -10 96 -22" fill="none" stroke="#e8c26a" stroke-width="3"/><path d="M-90 -36 Q0 -24 90 -36" fill="none" stroke="#e8c26a" stroke-width="1.5" stroke-dasharray="3 5"/>
  <path d="M-62 -110 Q0 -100 62 -110" fill="none" stroke="#e8c26a" stroke-width="1.5" stroke-dasharray="2 6"/>
  <circle cx="-18" cy="-349" r="3" fill="#b3203a"/><circle cx="-24" cy="-326" r="6" fill="none" stroke="#fff0c2" stroke-width="1.5"/><circle cx="7" cy="-318" r="3.5" fill="#fff0c2"/>`;
}
function unionArt() {
  let s = `<circle cx="500" cy="690" r="330" fill="url(#halo)"/>`;
  // platform
  s += `<rect x="140" y="780" width="720" height="22" fill="#f1e1d4" stroke="url(#G)" stroke-width="2"/><rect x="110" y="802" width="780" height="26" fill="#e9d4c3" stroke="url(#G)" stroke-width="2"/>`;
  // canopy
  const roof = `M150 332 Q160 240 320 218 Q420 198 470 130 Q500 104 530 130 Q580 198 680 218 Q840 240 850 332Z`;
  s += `<g class="draw"><path pathLength="1" d="${roof}" fill="#f3d3da" stroke="url(#G)" stroke-width="4"/>`;
  for (const x of [190, 810]) s += `<rect pathLength="1" x="${x - 13}" y="332" width="26" height="448" fill="#fbf3ec" stroke="url(#G)" stroke-width="3"/>`;
  s += `</g>`;
  for (const x of [190, 810]) { for (let y = 380; y < 780; y += 70) s += `<rect x="${x - 17}" y="${y}" width="34" height="10" rx="3" fill="url(#G)"/>`; s += `<rect x="${x - 24}" y="322" width="48" height="18" fill="url(#G)"/><rect x="${x - 22}" y="766" width="44" height="16" fill="url(#G)"/>` }
  for (let x = 150; x < 850; x += 25) s += `<path d="M${x} 332 a12.5 12.5 0 0 0 25 0" fill="url(#G)"/>`;
  s += `<path d="M300 222 Q500 260 700 222" fill="none" stroke="#d9b25c" stroke-width="2" opacity=".7"/>${rosette(500, 250, 34, 10)}`;
  s += `<g transform="translate(500 104)"><path d="M-16 0 Q-22 -22 0 -26 Q22 -22 16 0Z" fill="url(#G)"/><path d="M-8 -26 Q0 -44 8 -26" fill="#3f7a3a"/><circle cy="-46" r="6" fill="#c0392b"/></g>`;
  // marigold swags & bells
  for (let i = 0; i < 4; i++) {
    const a = 210 + i * 147, b = a + 147;
    let beads = '';
    for (let k = 0; k <= 16; k++) { const u = k / 16, x = a + (b - a) * u, y = 344 + 46 * 4 * u * (1 - u); beads += `<circle cx="${f1(x)}" cy="${f1(y)}" r="5.5" fill="${k % 2 ? '#ffc23a' : '#f2811d'}"/>` }
    s += `<g class="swing" style="--o:${i * .5}s">${beads}</g>`;
  }
  for (const bx of [210, 357, 504, 651, 798]) s += `<g class="swing" style="--o:${bx / 200}s"><line x1="${bx}" y1="340" x2="${bx}" y2="420" stroke="#c99a3e" stroke-width="2"/>${[0, 1, 2, 3].map(j => `<circle cx="${bx}" cy="${352 + j * 16}" r="5" fill="${j % 2 ? '#fff0c2' : '#f2811d'}"/>`).join('')}<path d="M${bx - 11} 444 Q${bx - 11} 422 ${bx} 420 Q${bx + 11} 422 ${bx + 11} 444Z" fill="url(#G)"/></g>`;
  // gathbandhan sash (behind fire)
  s += `<path d="M396 602 Q505 700 614 563" fill="none" stroke="#c0392b" stroke-width="7"/><path d="M396 602 Q505 700 614 563" fill="none" stroke="#ffd27a" stroke-width="1.5" stroke-dasharray="4 5"/>`;
  s += `<g transform="translate(360 780) scale(.9)">${groom()}</g><g transform="translate(650 780) scale(.95)">${bride()}</g>`;
  // havan kund + fire
  s += `<path d="M440 780 L560 780 L548 738 L452 738Z" fill="#fbf3ec" stroke="url(#G)" stroke-width="3"/><rect x="446" y="730" width="108" height="10" fill="url(#G)"/>`;
  s += `<g transform="translate(500 734)"><circle cy="-30" r="90" fill="url(#halo)"/>
  <g class="flick" style="--o:.1s"><path d="M0 -96 C26 -60 34 -26 0 0 C-34 -26 -26 -60 0 -96Z" fill="url(#fireG)"/></g>
  <g class="flick" style="--o:.35s"><path transform="translate(-24 0) scale(.6)" d="M0 -96 C26 -60 34 -26 0 0 C-34 -26 -26 -60 0 -96Z" fill="url(#fireG)"/></g>
  <g class="flick" style="--o:.6s"><path transform="translate(24 0) scale(.62)" d="M0 -96 C26 -60 34 -26 0 0 C-34 -26 -26 -60 0 -96Z" fill="url(#fireG)"/></g>
  <path transform="translate(0 -2) scale(.42)" d="M0 -96 C26 -60 34 -26 0 0 C-34 -26 -26 -60 0 -96Z" fill="#fff8dc"/></g>`;
  // sparks
  const R = rng(9); for (let i = 0; i < 10; i++) s += `<circle class="note" style="--o:${f1(R() * 3)}s" cx="${f1(480 + R() * 40)}" cy="${f1(660 + R() * 30)}" r="${f1(1.5 + R() * 2)}" fill="#ffd27a"/>`;
  return s;
}


/* ---------- event icons (gold line art that draws itself) ---------- */
const P = (d, extra = '') => `<path pathLength="1" d="${d}" ${extra}/>`;
const C = (cx, cy, r, extra = '') => `<circle pathLength="1" cx="${cx}" cy="${cy}" r="${r}" ${extra}/>`;
const ICON = {
  pinwheel: () => { // carnival – ferris wheel
    let w = C(0, -10, 40) + C(0, -10, 30) + C(0, -10, 7);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, x = f1(Math.cos(a) * 40), y = f1(-10 + Math.sin(a) * 40); w += P(`M0 -10 L${x} ${y}`) + `<rect x="${x - 5}" y="${y}" width="10" height="9" rx="2" fill="#f2811d" stroke="none"/>` }
    return `<g class="spin" style="animation-duration:18s">${w}</g>` + P('M-30 52 L0 -10 L30 52') + P('M-42 52 L42 52') + `<path d="M0 -60 l0 -12 l14 5 l-14 5" fill="#c0392b" stroke="none"/>` + P('M0 -50 L0 -60');
  },
  dhol: () => `<g class="swing" style="transform-origin:50% 50%">` + P('M-34 -26 L34 -26 M-34 26 L34 26') + `<ellipse pathLength="1" cx="-34" cy="0" rx="10" ry="26"/><ellipse pathLength="1" cx="34" cy="0" rx="10" ry="26"/>` + P('M-30 -24 L-18 24 L-6 -24 L6 24 L18 -24 L30 24', 'stroke-width="1.6"') + `</g>` + P('M-52 -44 L-30 -20') + P('M52 -44 L30 -20') + [[-48, -50, 0], [44, -40, 1.2]].map(([x, y, o]) => `<g class="note" style="--o:${o}s" transform="translate(${x} ${y})"><ellipse rx="5" ry="3.6" fill="#7a1f3d" stroke="none" transform="rotate(-20)"/><path d="M4 -1 L4 -20 q8 3 7 12" stroke-width="2"/></g>`).join(''),
  thali: () => `<ellipse pathLength="1" cx="0" cy="40" rx="52" ry="12"/>` + P('M-52 40 Q0 64 52 40') + P('M-18 30 Q-30 6 -14 -10 L14 -10 Q30 6 18 30Z') + P('M-12 -10 Q-16 -18 -10 -22 L10 -22 Q16 -18 12 -10') + C(0, -34, 12) + P('M-10 -26 Q-30 -40 -38 -28 M10 -26 Q30 -40 38 -28 M0 -46 Q-4 -60 6 -66', 'stroke="#7fb36a"') + C(0, 10, 6) + [-36, 36].map((x, k) => `<path pathLength="1" d="M${x - 8} 34 Q${x} 42 ${x + 8} 34Z"/><g transform="translate(${x} 32) scale(.32)"><g class="flick" style="--o:${k * .3}s"><path d="M0 -46 C15 -24 13 -7 0 0 C-13 -7 -15 -24 0 -46Z" fill="url(#fireG)" stroke="none"/></g></g>`).join(''),
  havan: () => P('M-44 50 L-44 -8 M44 50 L44 -8') + P('M-54 -8 Q-50 -40 -20 -44 Q-4 -50 0 -66 Q4 -50 20 -44 Q50 -40 54 -8Z') + P('M-56 50 L56 50') + P('M-20 50 L-16 34 L16 34 L20 50') + `<g transform="translate(0 34) scale(.62)"><g class="flick"><path d="M0 -60 C18 -36 22 -16 0 0 C-22 -16 -18 -36 0 -60Z" fill="url(#fireG)" stroke="none"/></g></g>` + P('M-44 -8 Q-22 8 0 -8 Q22 8 44 -8', 'stroke="#f2811d" stroke-dasharray="0.02 0.03"'),
  lantern: () => `<g class="swing">` + P('M0 -70 L0 -44') + P('M-14 -44 L14 -44 L8 -34 L-8 -34Z') + P('M-48 -16 Q0 10 48 -16') + P('M-34 10 Q0 30 34 10') + P('M-8 -34 L-48 -16 M8 -34 L48 -16 M-6 -30 L-34 10 M6 -30 L34 10 M0 -34 L0 34') + [[-48, -16], [48, -16], [-34, 10], [34, 10], [0, 34], [-16, 0], [16, 0]].map(([x, y], k) => `<path d="M${x} ${y} l0 6" /><circle cx="${x}" cy="${y + 10}" r="2.5" fill="#fff0c2" stroke="none"/><g transform="translate(${x} ${y - 2}) scale(.22)"><g class="flick" style="--o:${f1(k * .17)}s"><path d="M0 -46 C15 -24 13 -7 0 0 C-13 -7 -15 -24 0 -46Z" fill="url(#fireG)" stroke="none"/></g></g>`).join('') + `</g>`
};
function iconSvg(e) {
  return `<svg class="ico draw" viewBox="-70 -80 140 150" fill="none" stroke="#7a1f3d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="0" cy="-5" r="68" fill="url(#halo)" stroke="none" opacity=".6"/>${(ICON[e.icon] || ICON.havan)()}</svg>`;
}
function ornament() {
  return `<svg viewBox="0 0 300 30" aria-hidden="true"><line x1="0" y1="15" x2="118" y2="15" stroke="url(#GH)" stroke-width="1.5"/><line x1="182" y1="15" x2="300" y2="15" stroke="url(#GH)" stroke-width="1.5"/>
  <g fill="url(#G)" transform="translate(150 15)"><path d="M0 -13 C6 -6 6 0 0 6 C-6 0 -6 -6 0 -13Z"/><path d="M-4 4 C-16 4 -24 -2 -28 -8 C-18 -8 -9 -4 -4 4Z"/><path d="M4 4 C16 4 24 -2 28 -8 C18 -8 9 -4 4 4Z"/><circle cx="-22" cy="5" r="2.2"/><circle cx="22" cy="5" r="2.2"/><circle cx="-112" cy="0" r="2.5"/><circle cx="112" cy="0" r="2.5"/></g></svg>`;
}


/* ---------- florals for corners + the curtain seal ---------- */
function cornerSvg(seed) {
  const R = rng(seed); let s = `<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M10 190 L10 10 L190 10" fill="none" stroke="url(#G)" stroke-width="1.6"/><path d="M20 150 L20 20 L150 20" fill="none" stroke="url(#G)" stroke-width=".8"/>`;
  s += `<path d="M6 120 C30 80 60 50 120 6" fill="none" stroke="#8aa070" stroke-width="1.5"/>`;
  for (let i = 0; i < 16; i++) { const u = i / 16, x = 6 + 114 * u + (R() - .5) * 16, y = 120 - 114 * u - Math.sin(u * 3.14) * 22 + (R() - .5) * 16; s += leaf(x, y, R() * 360, .7 + R() * .5, LEAF[i % 4]) }
  s += rose(44, 40, 20, 'url(#roseG)') + rose(78, 24, 13, 'url(#roseP)') + rose(24, 76, 12, 'url(#roseP)') + rose(110, 12, 9, 'url(#roseG)') + rose(12, 110, 8, 'url(#roseG)');
  for (let i = 0; i < 7; i++) s += `<circle cx="${f1(30 + R() * 90)}" cy="${f1(30 + R() * 60)}" r="${f1(1.5 + R() * 1.6)}" fill="${R() < .5 ? '#c9b2dd' : '#fff'}"/>`;
  return s + `<circle cx="190" cy="10" r="3" fill="url(#G)"/><circle cx="10" cy="190" r="3" fill="url(#G)"/></svg>`;
}
function sealSvg() {
  let s = `<circle r="92" fill="url(#halo)"/><circle r="76" fill="#fff8f3" stroke="url(#G)" stroke-width="4"/><circle r="68" fill="none" stroke="#d9b25c" stroke-width="1" stroke-dasharray="2 4"/>`;
  const R = rng(77);
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; s += leaf(Math.cos(a) * 80, Math.sin(a) * 80, a * 180 / Math.PI + 90 + (R() - .5) * 40, .6, LEAF[i % 4]) }
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + .2; s += rose(Math.cos(a) * 80, Math.sin(a) * 80, 9 + (i % 2) * 3, i % 2 ? 'url(#roseP)' : 'url(#roseG)') }
  return s + `<g transform="scale(.34) translate(-246 -152)">${NK('url(#MR)')}</g>`;
}

function floraTop(k) {
  const R = rng(50 + k); let s = `<path d="M20 70 Q150 20 280 70" fill="none" stroke="#8aa070" stroke-width="1.4"/>`;
  for (let i = 0; i < 22; i++) { const u = i / 21, x = 20 + 260 * u, y = 70 - Math.sin(u * Math.PI) * 33 + (R() - .5) * 8; s += leaf(x, y, R() * 360, .6 + R() * .4, LEAF[i % 4]) }
  [[150, 36, 17, 'url(#roseG)'], [118, 42, 12, 'url(#roseP)'], [182, 42, 12, 'url(#roseP)'], [88, 52, 9, 'url(#roseG)'], [212, 52, 9, 'url(#roseG)'], [56, 62, 7, 'url(#roseP)'], [244, 62, 7, 'url(#roseP)']].forEach(([x, y, r, c]) => s += rose(x, y, r, c));
  for (let i = 0; i < 6; i++) s += `<circle cx="${f1(60 + R() * 180)}" cy="${f1(30 + R() * 40)}" r="${f1(1.6 + R() * 1.4)}" fill="${R() < .5 ? '#c9b2dd' : '#fff'}"/>`;
  return s;
}
function wedsSeal() {
  let s = `<circle r="56" fill="url(#halo)"/><circle r="40" fill="#fff8f3" stroke="url(#G)" stroke-width="3"/><circle r="34" fill="none" stroke="#d9b25c" stroke-width=".8" stroke-dasharray="2 3"/>`;
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 - Math.PI / 2; s += rose(Math.cos(a) * 44, Math.sin(a) * 44, 6.5, i % 2 ? 'url(#roseP)' : 'url(#roseG)') }
  return s + `<text y="14" text-anchor="middle" style="font:400 44px 'Great Vibes',cursive" fill="url(#G)">&amp;</text>`;
}
function buildGarland() {
  const svg = $('garland'), W = Math.max(320, Math.round(innerWidth)), R = rng(88); let s = '';
  const sw = W < 600 ? 130 : 190, n = Math.ceil(W / sw);
  for (let i = 0; i < n; i++) {
    const a = i * W / n, b = (i + 1) * W / n, m = (a + b) / 2;
    s += `<path d="M${f1(a)} 6 Q${f1(m)} 50 ${f1(b)} 6" fill="none" stroke="#8aa070" stroke-width="1.4"/>`;
    for (let k = 0; k < 14; k++) { const u = k / 13, x = a + (b - a) * u, y = 6 + 44 * 4 * u * (1 - u) / 2 * 1.0; s += leaf(x, y + (R() - .5) * 6, R() * 360, .55 + R() * .35, LEAF[k % 4]) }
    s += rose(m, 30, 9, 'url(#roseG)') + rose(m - (b - a) * .22, 24, 6.5, 'url(#roseP)') + rose(m + (b - a) * .22, 24, 6.5, 'url(#roseP)');
    s += `<g class="swing" style="--o:${f1(i * .4)}s"><line x1="${f1(a)}" y1="6" x2="${f1(a)}" y2="44" stroke="#b8893a" stroke-width="1"/>${rose(a, 48, 6, 'url(#roseG)')}<circle cx="${f1(a)}" cy="60" r="2.4" fill="url(#G)"/></g>`;
  }
  svg.setAttribute('viewBox', `0 0 ${W} 70`); svg.innerHTML = s;
}

/* ---------- build ---------- */
function gcal(e) {
  const [y, m, d] = e.iso.split('-').map(Number), [hh, mm] = e.start.split(':').map(Number);
  const s = new Date(Date.UTC(y, m - 1, d, hh, mm) - 330 * 60000), en = new Date(s.getTime() + e.hours * 3600000);
  const f = x => x.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const q = new URLSearchParams({ action: 'TEMPLATE', text: `${e.title} · ${D.bride} & ${D.groom}`, dates: `${f(s)}/${f(en)}`, location: `${D.venue}, ${D.city}`, details: `${e.sub} — ${D.bride} & ${D.groom}'s wedding celebrations` });
  return 'https://calendar.google.com/calendar/render?' + q.toString();
}
const sceneW = {};
function drawScene(id, seed) {
  const svg = $(id), r = svg.getBoundingClientRect(); if (!r.width || !r.height) return;
  const W = Math.round(clamp(r.width / r.height * 1600, 620, 3200) / 20) * 20;
  if (sceneW[id] === W) return; sceneW[id] = W;
  svg.setAttribute('viewBox', `0 0 ${W} 1600`);
  svg.innerHTML = balconyScene(W, { seed, seed2: seed + 9 });
}
function buildSite() {
  $('hB').textContent = D.bride; $('hG').textContent = D.groom;
  $('hDate').textContent = D.dates.toUpperCase(); $('hPlace').textContent = `${D.venue} · ${D.city.split(',')[0]}`;
  $('heroGanesh').innerHTML = $('ganeshArt').innerHTML = ganesha();
  $('cnames').innerHTML = `${esc(D.bride)} <span style="color:var(--gold)">&amp;</span> ${esc(D.groom)}`;
  $('cdate').textContent = D.dates.toUpperCase();
  $('seal').firstElementChild.innerHTML = sealSvg();
  $('shlok').innerHTML = D.shlok.map(esc).join('<br>');
  const sur = f => (f || '').split(' ').slice(1).join(' ').toUpperCase();
  $('bB').textContent = D.bride; $('bG').textContent = D.groom;
  $('bSur').textContent = sur(D.brideFull); $('gSur').textContent = sur(D.groomFull);
  $('bPar').innerHTML = (D.brideParents || []).map(esc).join('<br>'); $('gPar').innerHTML = (D.groomParents || []).map(esc).join('<br>');
  $('bGrand').innerHTML = (D.brideGrand || []).map(esc).join('<br>'); $('gGrand').innerHTML = (D.groomGrand || []).map(esc).join('<br>');
  document.querySelectorAll('.pflora').forEach((sv, k) => sv.innerHTML = floraTop(k));
  document.querySelector('.weds svg').innerHTML = wedsSeal();
  buildGarland();
  $('monoArt').innerHTML = NK('url(#MR)');
  document.querySelectorAll('.orn').forEach(o => o.innerHTML = ornament());
  $('unionArt').innerHTML = unionArt();
  $('cdDate').textContent = `${D.days} · ${D.dates}`;
  const days = []; D.events.forEach(e => { let g = days.find(x => x.iso === e.iso); if (!g) days.push(g = { iso: e.iso, day: e.day, list: [] }); g.list.push(e) });
  $('timeline').innerHTML = days.map((g, di) => {
    const [y, m, d] = g.iso.split('-').map(Number), month = new Date(y, m - 1, d).toLocaleString('en-GB', { month: 'long' });
    return `<div class="day rv"><h3>Day ${['One', 'Two', 'Three'][di] || di + 1}</h3><p>${esc(g.day)}, ${d} ${month} ${y}</p></div><div class="evs">` +
      g.list.map(e => `<article class="ev rv" style="--c:${esc(e.color)};--bg:${esc(e.bg)}">${iconSvg(e)}<h4>${esc(e.title)}</h4><p class="sub">${esc(e.sub)}</p><p class="when">${esc(e.day)} · <b>${esc(e.time)}</b></p><p class="where">${esc(D.venue)}</p><a class="cal" href="${esc(gcal(e))}" target="_blank" rel="noopener">＋ Add to calendar</a></article>`).join('') + '</div>';
  }).join('');
  $('venueArt').setAttribute('viewBox', '0 760 1200 800'); $('venueArt').innerHTML = balconyScene(1200, { seed: 17, seed2: 29, archY: 420 });
  $('vName').textContent = D.venue; $('vCity').textContent = D.city;
  $('vMap').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.mapsQuery || `${D.venue} ${D.city}`);
  if (D.rsvpPhone) {
    $('rsvp').hidden = false;
    $('rEvents').insertAdjacentHTML('beforeend', D.events.map((e, k) => `<label><input type="checkbox" id="rE${k}" checked> ${esc(e.title)} <small>(${esc(e.sub)})</small></label>`).join(''));
    const upd = () => {
      const ev = D.events.filter((e, k) => $('rE' + k).checked).map(e => e.title).join(', ') || '—';
      const msg = `RSVP for ${D.bride} & ${D.groom}'s wedding\nName: ${$('rName').value || '—'}\nGuests: ${$('rCount').value}\nAttending: ${ev}${$('rNote').value ? '\nNote: ' + $('rNote').value : ''}`;
      $('rSend').href = `https://wa.me/${String(D.rsvpPhone).replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
    };
    $('rsvpForm').addEventListener('input', upd); $('rsvpForm').addEventListener('submit', e => e.preventDefault()); upd();
  } else $('navRsvp').remove();
  $('cNames').textContent = `${D.bride} & ${D.groom}`;
  $('cTag').textContent = D.hashtag.toUpperCase();
  document.querySelectorAll('.sec').forEach((sec, k) => { if (sec.id === 'rsvp') return; ['tl', 'tr', 'bl', 'br'].forEach((c, j) => sec.insertAdjacentHTML('beforeend', `<i class="corner ${c}" aria-hidden="true">${cornerSvg(k * 4 + j + 1)}</i>`)) });
}
buildSite();
function fitAll() { drawScene('heroArt', 3); drawScene('closeArt', 13) }
fitAll();
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { fitAll(); buildGarland() }, 200) });

/* ---------- falling petals ---------- */
(() => {
  const c = $('petals'), x = c.getContext('2d'), DPR = Math.min(2, devicePixelRatio || 1); let W, H;
  const resize = () => { const r = c.getBoundingClientRect(); W = r.width; H = r.height; c.width = W * DPR; c.height = H * DPR };
  resize(); addEventListener('resize', resize);
  const PC = ['#f2a9bb', '#f6c3cf', '#e88aa3', '#fbd9cf', '#f7b98f', '#d7c2e6'], ps = [];
  for (let i = 0; i < 22; i++) ps.push({ x: Math.random(), y: Math.random() * 1.2 - .2, s: 5 + Math.random() * 6, v: .000045 + Math.random() * .00006, r: Math.random() * 6, vr: (Math.random() - .5) * .003, ph: Math.random() * 6, c: PC[i % PC.length] });
  let last = 0;
  function frame(t) {
    requestAnimationFrame(frame); const dt = Math.min(50, t - (last || t)); last = t;
    x.setTransform(DPR, 0, 0, DPR, 0, 0); x.clearRect(0, 0, W, H);
    for (const p of ps) {
      p.y += p.v * dt; p.r += p.vr * dt; if (p.y > 1.05) { p.y = -.05; p.x = Math.random() }
      const px = p.x * W + Math.sin(t / 1900 + p.ph) * 34, py = p.y * H, sq = Math.cos(t / 650 + p.ph);
      x.save(); x.translate(px, py); x.rotate(p.r); x.scale(1, .35 + .65 * Math.abs(sq)); x.globalAlpha = .85; x.fillStyle = p.c;
      x.beginPath(); x.moveTo(0, -p.s); x.bezierCurveTo(p.s * .9, -p.s * .5, p.s * .7, p.s * .7, 0, p.s); x.bezierCurveTo(-p.s * .7, p.s * .7, -p.s * .9, -p.s * .5, 0, -p.s); x.fill(); x.restore();
    }
  }
  if (!reduce) requestAnimationFrame(frame);
})();

/* ---------- countdown ---------- */
const target = new Date(D.countdownTo).getTime();
function setNum(id, v) { const el = $(id); if (el.textContent !== v) { el.textContent = v; el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip') } }
function tick() {
  let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
  const d = Math.floor(s / 86400); s -= d * 86400; const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); s -= m * 60;
  setNum('cdD', String(d)); setNum('cdH', String(h).padStart(2, '0')); setNum('cdM', String(m).padStart(2, '0')); setNum('cdS', String(s).padStart(2, '0'));
}
tick(); setInterval(tick, 1000);

/* ---------- reveal, header, parallax ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
document.querySelectorAll('.rv').forEach(el => io.observe(el));
const hArt = $('heroArt'), hTxt = document.querySelector('.heroTxt'); let pT = false;
addEventListener('scroll', () => {
  document.body.classList.toggle('scrolled', scrollY > innerHeight * .6);
  if (pT || reduce) return; pT = true;
  requestAnimationFrame(() => { pT = false; const y = Math.min(scrollY, innerHeight * 1.2); hArt.style.transform = `translateY(${y * .3}px) scale(${1 + y / innerHeight * .05})`; hTxt.style.translate = `0 ${y * .45}px`; hTxt.style.opacity = 1 - y / (innerHeight * .8) });
}, { passive: true });

/* ---------- curtains ---------- */
const curt = $('curtains'), panes = document.querySelectorAll('.cur');
let opened = false, drag = null;
function openCurtains() {
  if (opened) return; opened = true;
  panes.forEach(p => { p.style.transition = ''; p.style.transform = '' });
  try { navigator.vibrate && navigator.vibrate(20) } catch (e) { }
  document.body.classList.add('opened'); scrollTo(0, 0);
  curt.setAttribute('aria-hidden', 'true');
}
curt.addEventListener('pointerdown', e => { if (opened) return; drag = { x: e.clientX, t: performance.now() }; panes.forEach(p => p.style.transition = 'none'); curt.setPointerCapture?.(e.pointerId) });
curt.addEventListener('pointermove', e => { if (!drag) return; const p = Math.min(.5, Math.abs(e.clientX - drag.x) / (innerWidth * .8)); panes.forEach(el => el.style.transform = `scaleX(${1 - p * .55})`) });
curt.addEventListener('pointerup', e => {
  if (!drag) return; const moved = Math.abs(e.clientX - drag.x), quick = performance.now() - drag.t < 450; drag = null;
  if (moved < 10 || quick || moved > innerWidth * .08) openCurtains();
  else panes.forEach(p => { p.style.transition = 'transform .5s ease'; p.style.transform = '' });
});
$('openBtn').addEventListener('click', e => { e.stopPropagation(); openCurtains() });
addEventListener('keydown', e => { if (!opened && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openCurtains() } });
window.__open = openCurtains;
})();
