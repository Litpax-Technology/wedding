(() => {
'use strict';
const D = window.INVITE, $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const f1 = n => +n.toFixed(1);

/* ---------- shared gradients (one hidden-but-rendered defs block) ---------- */
$('gdefs').innerHTML = `
<linearGradient id="G" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a6420"/><stop offset=".35" stop-color="#e2bd6a"/><stop offset=".5" stop-color="#fff0c2"/><stop offset=".65" stop-color="#d9ad55"/><stop offset="1" stop-color="#7a5418"/></linearGradient>
<linearGradient id="GV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dc9a"/><stop offset=".5" stop-color="#c99a3e"/><stop offset="1" stop-color="#8a6420"/></linearGradient>
<linearGradient id="GH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6420"/><stop offset=".5" stop-color="#f3dc9a"/><stop offset="1" stop-color="#8a6420"/></linearGradient>
<radialGradient id="stud" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#fff4cf"/><stop offset=".5" stop-color="#d9ad55"/><stop offset="1" stop-color="#6a4812"/></radialGradient>
<linearGradient id="wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2e0812"/><stop offset=".5" stop-color="#5a1728"/><stop offset="1" stop-color="#2e0812"/></linearGradient>
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b1328"/><stop offset="1" stop-color="#1a0712"/></linearGradient>
<linearGradient id="pill" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#22060f"/><stop offset=".45" stop-color="#5a1a2c"/><stop offset="1" stop-color="#22060f"/></linearGradient>
<linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06040f"/><stop offset=".45" stop-color="#140a26"/><stop offset=".72" stop-color="#3a1638"/><stop offset=".86" stop-color="#7a2e3c"/><stop offset="1" stop-color="#c0643e"/></linearGradient>
<radialGradient id="halo"><stop offset="0" stop-color="#ffe6a8" stop-opacity=".55"/><stop offset=".35" stop-color="#ffcf7a" stop-opacity=".18"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
<radialGradient id="fireG" cx="50%" cy="80%" r="70%"><stop offset="0" stop-color="#fff6c8"/><stop offset=".4" stop-color="#ffb43a"/><stop offset="1" stop-color="#d2401c"/></radialGradient>
<radialGradient id="win"><stop offset="0" stop-color="#fff0b8"/><stop offset=".6" stop-color="#ffbe55"/><stop offset="1" stop-color="#e08a2a"/></radialGradient>
<linearGradient id="fortG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1b36"/><stop offset="1" stop-color="#1c0c1e"/></linearGradient>
<linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1230"/><stop offset="1" stop-color="#07050f"/></linearGradient>
<pattern id="jal" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#12030a"/><path d="M12 1 L23 12 L12 23 L1 12Z" fill="none" stroke="#c99a3e" stroke-width="1.4"/><circle cx="12" cy="12" r="3" fill="none" stroke="#c99a3e" stroke-width="1"/></pattern>
<pattern id="jal2" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M17 2 C24 9 24 9 32 17 C24 25 24 25 17 32 C10 25 10 25 2 17 C10 9 10 9 17 2Z" fill="none" stroke="#d9b25c" stroke-width="1.6"/><circle cx="17" cy="17" r="4" fill="none" stroke="#d9b25c" stroke-width="1.2"/><circle cx="0" cy="0" r="3" fill="#d9b25c"/><circle cx="34" cy="0" r="3" fill="#d9b25c"/><circle cx="0" cy="34" r="3" fill="#d9b25c"/><circle cx="34" cy="34" r="3" fill="#d9b25c"/></pattern>
<filter id="glw" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="blur3"><feGaussianBlur stdDeviation="3"/></filter>`;

/* ---------- small shared art ---------- */
const flame = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-20" r="46" fill="url(#halo)"/><g class="flick" style="--o:${o}s"><path d="M0 -46 C15 -24 13 -7 0 0 C-13 -7 -15 -24 0 -46Z" fill="url(#fireG)"/><path transform="translate(0 -3) scale(.5)" d="M0 -46 C15 -24 13 -7 0 0 C-13 -7 -15 -24 0 -46Z" fill="#fff8dc"/></g></g>`;
const star4 = (x, y, s, o) => `<path class="tw" style="--o:${o}s" transform="translate(${x} ${y}) scale(${s})" d="M0 -12 L2.6 -2.6 L12 0 L2.6 2.6 L0 12 L-2.6 2.6 L-12 0 L-2.6 -2.6Z" fill="#fff2c8"/>`;
function stars(seed, x0, x1, y0, y1, n) {
  const R = rng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const x = f1(x0 + R() * (x1 - x0)), y = f1(y0 + Math.pow(R(), 1.4) * (y1 - y0)), r = f1(.6 + R() * 1.8);
    s += R() < .08 ? star4(x, y, f1(.5 + R() * .5), f1(R() * 3)) : `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff6dc" opacity="${f1(.4 + R() * .6)}" ${R() < .45 ? `class="tw" style="--o:${f1(R() * 3)}s"` : ''}/>`;
  }
  return s;
}
function moon(x, y, r) {
  return `<circle cx="${x}" cy="${y}" r="${r * 4}" fill="url(#halo)"/><mask id="mm"><rect x="${x - r * 2}" y="${y - r * 2}" width="${r * 4}" height="${r * 4}" fill="#fff"/><circle cx="${x + r * .45}" cy="${y - r * .25}" r="${r * .9}" fill="#000"/></mask><circle cx="${x}" cy="${y}" r="${r}" fill="#fff1cc" mask="url(#mm)"/>`;
}
function rosette(cx, cy, r, n, fill = 'url(#G)') {
  let p = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${fill}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r * .86}" fill="none" stroke="${fill}" stroke-width="1" stroke-dasharray="3 5"/>`;
  for (let i = 0; i < n; i++) p += `<ellipse cx="${cx}" cy="${f1(cy - r * .55)}" rx="${f1(r * .12)}" ry="${f1(r * .36)}" transform="rotate(${f1(i * 360 / n)} ${cx} ${cy})" fill="${fill}" opacity=".9"/>`;
  for (let i = 0; i < n; i++) p += `<circle cx="${cx}" cy="${f1(cy - r * .93)}" r="${f1(r * .05)}" transform="rotate(${f1((i + .5) * 360 / n)} ${cx} ${cy})" fill="${fill}"/>`;
  return p + `<circle cx="${cx}" cy="${cy}" r="${f1(r * .26)}" fill="${fill}"/><circle cx="${cx}" cy="${cy}" r="${f1(r * .1)}" fill="#a3182f"/>`;
}
// multifoil (cusped) Mughal/Rajput arch: from (x0,ys) to (x1,ys), apex at (cx, ya)
function cuspArch(x0, x1, ys, ya, lobes = 7) {
  const cx = (x0 + x1) / 2, pts = [];
  for (let i = 0; i <= lobes; i++) { const u = i / lobes, a = Math.PI * (1 - u), px = cx + Math.cos(a) * (x1 - x0) / 2; let py = ys - Math.sin(a) * (ys - ya); pts.push([px, py]) }
  let d = `M${x0} ${ys}`;
  for (let i = 1; i < pts.length; i++) { const [x, y] = pts[i], ch = Math.hypot(x - pts[i - 1][0], y - pts[i - 1][1]); d += ` A${f1(ch * .58)} ${f1(ch * .58)} 0 0 1 ${f1(x)} ${f1(y)}` }
  return d;
}
// onion dome chhatri
function chhatri(x, y, w, fill = 'url(#fortG)', trim = '#d9b25c', lit = true) {
  const h = w * 1.05, ph = w * .55;
  return `<g>
  <path d="M${x - w * .5} ${y - ph} Q${x - w * .62} ${y - ph - h * .55} ${x} ${y - ph - h} Q${x + w * .62} ${y - ph - h * .55} ${x + w * .5} ${y - ph}Z" fill="${fill}"/>
  <path d="M${x} ${y - ph - h} l0 ${-w * .3}" stroke="${trim}" stroke-width="${f1(w * .05)}"/><circle cx="${x}" cy="${f1(y - ph - h - w * .32)}" r="${f1(w * .06)}" fill="${trim}"/>
  <rect x="${x - w * .58}" y="${y - ph - w * .06}" width="${w * 1.16}" height="${f1(w * .08)}" fill="${trim}" opacity=".85"/>
  ${lit ? `<rect x="${x - w * .42}" y="${y - ph + w * .04}" width="${w * .84}" height="${ph - w * .06}" fill="url(#win)" opacity=".85"/>` : ''}
  <rect x="${x - w * .5}" y="${y - ph}" width="${f1(w * .1)}" height="${ph}" fill="${fill}"/><rect x="${x + w * .4}" y="${y - ph}" width="${f1(w * .1)}" height="${ph}" fill="${fill}"/><rect x="${x - w * .05}" y="${y - ph}" width="${f1(w * .1)}" height="${ph}" fill="${fill}"/>
  <rect x="${x - w * .6}" y="${y - w * .05}" width="${w * 1.2}" height="${f1(w * .1)}" fill="${fill}"/></g>`;
}
const crenel = (x0, x1, y, h, fill) => { let s = ''; for (let x = x0; x < x1 - 4; x += h * 2.2) s += `<path d="M${f1(x)} ${y} l0 ${-h * .6} q${h * .55} ${-h * .7} ${h * 1.1} 0 l0 ${h * .6}Z" fill="${fill}"/>`; return s };

/* ---------- palace door leaf ---------- */
function doorLeaf() {
  let s = `<rect width="300" height="800" fill="url(#wood)"/>`;
  for (let i = 0; i < 9; i++) s += `<line x1="${30 + i * 30}" y1="0" x2="${32 + i * 30}" y2="800" stroke="#000" stroke-opacity=".12" stroke-width="1"/>`;
  s += `<rect x="7" y="7" width="286" height="786" fill="none" stroke="url(#GV)" stroke-width="7"/><rect x="20" y="20" width="260" height="760" fill="none" stroke="#d9b25c" stroke-opacity=".55" stroke-width="1.5"/>`;
  s += `<path d="M40 300 L40 140 C40 80 90 46 150 40 C210 46 260 80 260 140 L260 300Z" fill="url(#jal)" stroke="url(#G)" stroke-width="4"/>
  <path d="M60 290 L60 146 C60 96 100 66 150 60 C200 66 240 96 240 146 L240 290" fill="none" stroke="#d9b25c" stroke-opacity=".5" stroke-width="1.5"/>`;
  s += `<rect x="40" y="330" width="220" height="230" rx="6" fill="#2a0712" stroke="url(#G)" stroke-width="3"/>${rosette(150, 445, 86, 16)}`;
  s += `<rect x="40" y="592" width="220" height="168" rx="6" fill="#2a0712" stroke="url(#G)" stroke-width="3"/><path d="M150 610 L232 676 L150 742 L68 676Z" fill="none" stroke="url(#G)" stroke-width="3"/><path d="M150 636 L200 676 L150 716 L100 676Z" fill="url(#G)" opacity=".85"/><circle cx="150" cy="676" r="9" fill="#a3182f"/>`;
  for (const y of [315, 576, 778]) for (let x = 40; x <= 260; x += 27.5) s += `<circle cx="${x}" cy="${y}" r="6.5" fill="url(#stud)"/>`;
  for (const x of [26, 274]) for (let y = 40; y <= 760; y += 40) s += `<circle cx="${x}" cy="${y}" r="4.5" fill="url(#stud)"/>`;
  s += `<g><circle cx="272" cy="455" r="15" fill="url(#stud)"/><circle cx="272" cy="455" r="6" fill="#6a4812"/><g class="swing" style="--o:.4s"><circle cx="272" cy="482" r="21" fill="none" stroke="url(#G)" stroke-width="5.5"/></g></g>`;
  return s;
}

/* ---------- gate scene ---------- */
function gateBack() {
  let s = `<rect x="-1000" y="-200" width="3080" height="900" fill="url(#nsky)" opacity=".0"/>`;
  s += stars(7, -1700, 2780, 0, 620, 260) + moon(905, 165, 40);
  // side wings
  for (const side of [-1, 1]) {
    const x0 = side < 0 ? -1800 : 960, x1 = side < 0 ? 120 : 2880;
    s += `<rect x="${x0}" y="770" width="${x1 - x0}" height="1150" fill="url(#wall)"/>${crenel(x0, x1, 770, 30, '#3b1328')}`;
    for (let k = 0; k < 12; k++) {
      const wx = side < 0 ? 40 - k * 150 : 1040 + k * 150;
      s += `<path d="${cuspArch(wx - 34, wx + 34, 960, 900, 5)} L${wx + 34} 1060 L${wx - 34} 1060Z" fill="url(#win)" opacity="${k % 3 === 1 ? .35 : .8}" class="tw" style="--o:${k * .7}s;animation-duration:${4 + k}s"/>
      <path d="${cuspArch(wx - 44, wx + 44, 960, 892, 5)}" fill="none" stroke="#d9b25c" stroke-opacity=".45" stroke-width="3"/><rect x="${wx - 50}" y="1060" width="100" height="10" fill="#d9b25c" opacity=".45"/>`;
    }
  }
  // central gate tower
  s += `<rect x="110" y="480" width="860" height="1440" fill="url(#wall)"/>${crenel(110, 970, 480, 34, '#3b1328')}`;
  s += `<rect x="110" y="474" width="860" height="8" fill="#d9b25c" opacity=".55"/>`;
  s += chhatri(150, 480, 92, '#3b1328') + chhatri(930, 480, 92, '#3b1328');
  // stone courses
  for (let y = 560; y < 1600; y += 52) s += `<line x1="110" y1="${y}" x2="970" y2="${y}" stroke="#000" stroke-opacity=".14"/>`;
  return s;
}
function toran(x0, x1, y) {
  let s = `<path d="M${x0} ${y} Q${(x0 + x1) / 2} ${y + 26} ${x1} ${y}" fill="none" stroke="#d9b25c" stroke-width="3"/>`;
  const n = 15;
  for (let i = 0; i <= n; i++) {
    const u = i / n, x = x0 + (x1 - x0) * u, yy = y + 26 * 4 * u * (1 - u) / 2 * 2;
    s += i % 2 ? `<g class="swing" style="--o:${f1(i * .23)}s"><path d="M${f1(x)} ${f1(yy)} q-11 26 0 62 q11 -36 0 -62Z" fill="#3f7a3a"/><path d="M${f1(x)} ${f1(yy + 4)} l0 52" stroke="#6aa25a" stroke-width="1.2"/></g>`
      : `<g class="swing" style="--o:${f1(i * .19)}s"><line x1="${f1(x)}" y1="${f1(yy)}" x2="${f1(x)}" y2="${f1(yy + 64)}" stroke="#c99a3e" stroke-width="1.5"/>${[0, 1, 2].map(j => `<circle cx="${f1(x)}" cy="${f1(yy + 12 + j * 20)}" r="${9 - j}" fill="${j % 2 ? '#ffc23a' : '#f2811d'}"/>`).join('')}</g>`;
  }
  return s;
}
function lantern(x, y, len, o) {
  return `<g class="swing" style="--o:${o}s"><line x1="${x}" y1="${y}" x2="${x}" y2="${y + len}" stroke="#c99a3e" stroke-width="2"/>
  <g transform="translate(${x} ${y + len})"><circle cy="46" r="70" fill="url(#halo)"/><path d="M-10 0 L10 0 L16 14 L-16 14Z" fill="url(#G)"/><path d="M-24 14 Q-30 46 -18 78 L18 78 Q30 46 24 14Z" fill="url(#win)" opacity=".95"/><path d="M-24 14 Q-30 46 -18 78 L18 78 Q30 46 24 14Z" fill="url(#jal2)" opacity=".7"/><path d="M-24 14 Q-30 46 -18 78 L18 78 Q30 46 24 14Z" fill="none" stroke="url(#G)" stroke-width="3"/><path d="M-20 78 L20 78 L10 92 L-10 92Z" fill="url(#G)"/><line x1="0" y1="92" x2="0" y2="112" stroke="#c99a3e" stroke-width="2"/><circle cy="116" r="5" fill="#a3182f"/></g></g>`;
}
function deepstambh(x, y) { // tall brass lamp stand with tiers of flames
  let s = `<g><ellipse cx="${x}" cy="${y}" rx="52" ry="12" fill="#000" opacity=".35"/><path d="M${x - 40} ${y} L${x + 40} ${y} L${x + 22} ${y - 26} L${x - 22} ${y - 26}Z" fill="url(#G)"/><rect x="${x - 7}" y="${y - 300}" width="14" height="276" fill="url(#GH)"/>`;
  [[y - 300, 46], [y - 230, 60], [y - 160, 74]].forEach(([ty, w], k) => {
    s += `<path d="M${x - w} ${ty} Q${x} ${ty + 26} ${x + w} ${ty} Z" fill="url(#G)"/>`;
    for (let i = -2; i <= 2; i++) s += flame(f1(x + i * w * .42), f1(ty - 2 + Math.abs(i) * 2), .42, f1(k * .3 + i * .17));
  });
  s += flame(x, y - 318, .55, .2);
  return s + '</g>';
}
function gateFront() {
  let s = '';
  // tympanum jaali above the doors + its inner glow
  s += `<path d="${cuspArch(250, 830, 822, 570, 9)} Z" fill="url(#jal)"/><path id="tymGlow" d="${cuspArch(250, 830, 822, 570, 9)} Z" fill="#ffcf7a" opacity="0" style="mix-blend-mode:screen"/>`;
  s += `<path d="${cuspArch(250, 830, 822, 570, 9)}" fill="none" stroke="url(#G)" stroke-width="5"/>`;
  s += `<rect x="248" y="812" width="584" height="14" fill="url(#GH)"/>`;
  s += rosette(540, 700, 64, 12);
  // outer arch frame
  for (const [a, b] of [[178, 250], [830, 902]]) {
    s += `<rect x="${a}" y="822" width="${b - a}" height="778" fill="url(#pill)"/><rect x="${a}" y="822" width="${b - a}" height="778" fill="none" stroke="url(#GV)" stroke-width="3"/>`;
    for (let k = 1; k < 4; k++) s += `<line x1="${a + k * (b - a) / 4}" y1="850" x2="${a + k * (b - a) / 4}" y2="1560" stroke="#d9b25c" stroke-opacity=".5" stroke-width="1.5"/>`;
    s += `<rect x="${a - 10}" y="812" width="${b - a + 20}" height="26" fill="url(#G)"/><rect x="${a - 12}" y="1572" width="${b - a + 24}" height="30" fill="url(#G)"/>`;
    s += rosette((a + b) / 2, 1200, 22, 8);
  }
  s += `<path d="${cuspArch(178, 902, 822, 500, 9)}" fill="none" stroke="url(#G)" stroke-width="12"/><path d="${cuspArch(160, 920, 822, 478, 9)}" fill="none" stroke="#d9b25c" stroke-opacity=".5" stroke-width="2"/>`;
  // apex finial + bells
  s += `<g transform="translate(540 486)"><path d="M0 -60 C18 -40 18 -18 0 0 C-18 -18 -18 -40 0 -60Z" fill="url(#G)"/><circle cy="-26" r="7" fill="#a3182f"/></g>`;
  for (const bx of [330, 750]) s += `<g class="swing" style="--o:${bx / 300}s"><line x1="${bx}" y1="${bx < 540 ? 620 : 620}" x2="${bx}" y2="700" stroke="#c99a3e" stroke-width="2"/><path d="M${bx - 14} 726 Q${bx - 14} 700 ${bx} 698 Q${bx + 14} 700 ${bx + 14} 726Z" fill="url(#G)"/><circle cx="${bx}" cy="730" r="4" fill="#8a6420"/></g>`;
  s += toran(250, 830, 828);
  s += lantern(86, 720, 150, .2) + lantern(994, 720, 150, 1.1);
  // steps
  s += `<path d="M-1800 1600 L2880 1600 L2880 1920 L-1800 1920Z" fill="#1a0711"/>`;
  [[160, 920, 1600, 40], [100, 980, 1640, 46], [-1800, 2880, 1686, 234]].forEach(([a, b, y, h], k) => { s += `<rect x="${a}" y="${y}" width="${b - a}" height="${h}" fill="${['#3a1224', '#2d0d1c', '#210914'][k]}"/><rect x="${a}" y="${y}" width="${b - a}" height="3" fill="#d9b25c" opacity=".55"/>` });
  // rangoli
  s += `<g transform="translate(540 1810) scale(1 .34)" opacity=".95">${rosette(0, 0, 150, 16, '#e2a53a')}<circle r="170" fill="none" stroke="#c0392b" stroke-width="6"/><circle r="186" fill="none" stroke="#e2a53a" stroke-width="3" stroke-dasharray="8 10"/></g>`;
  const R = rng(3);
  for (let i = 0; i < 30; i++) s += `<ellipse cx="${f1(-200 + R() * 1480)}" cy="${f1(1700 + R() * 200)}" rx="${f1(5 + R() * 4)}" ry="${f1(3 + R() * 2)}" fill="${['#f2811d', '#ffc23a', '#c0392b', '#f06292'][i % 4]}" opacity=".85" style="transform-box:fill-box;transform-origin:center;rotate:${f1(R() * 180)}deg"/>`;
  s += deepstambh(110, 1640) + deepstambh(970, 1640);
  // headline
  s += `<text x="540" y="148" text-anchor="middle" class="gtext" style="--d:.3s;font:600 34px 'Noto Serif Devanagari',serif;fill:#d9b25c">॥ श्री गणेशाय नमः ॥</text>
  <text x="540" y="218" text-anchor="middle" class="gtext" style="--d:.7s;font:700 25px Cinzel,serif;letter-spacing:9px;fill:#f3dc9a">THE WEDDING CELEBRATION OF</text>
  <text x="540" y="338" text-anchor="middle" class="gtext" filter="url(#glw)" style="--d:1.1s;font:400 118px 'Great Vibes',cursive;fill:url(#G)">${esc(D.bride)} <tspan style="font-size:84px">&amp;</tspan> ${esc(D.groom)}</text>
  <text x="540" y="408" text-anchor="middle" class="gtext" style="--d:1.6s;font:700 27px Cinzel,serif;letter-spacing:6px;fill:#f6ead0">${esc(D.dates.toUpperCase())}</text>`;
  return s;
}
function NK(fill) { return `<g fill="${fill}"><path d="M134 40 C104 40 84 52 80 72 C76 92 92 104 106 98 C118 93 116 78 106 78 C100 78 97 84 100 88" fill="none" stroke="${fill}" stroke-width="3.2" stroke-linecap="round"/><path d="M134 38 C110 37 90 44 82 60 C96 48 114 44 134 44 Z"/><rect x="148" y="42" width="5" height="198"/><rect x="128" y="236" width="46" height="4"/><rect x="128" y="38" width="42" height="5"/><path d="M150 40 L182 40 L268 240 L236 240 Z"/><rect x="262" y="40" width="5" height="200"/><rect x="246" y="38" width="38" height="5"/><path d="M263 150 L266 155 L344 44 L339 40 Z"/><rect x="324" y="38" width="38" height="5"/><path d="M270 132 C292 160 304 208 332 238 C352 260 384 272 412 254 C390 266 362 258 344 236 C322 210 306 168 288 128 Z"/></g>` }
function ganesha(x = 540, y = 262, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-26 -66 L-18 -84 L-9 -70 L0 -92 L9 -70 L18 -84 L26 -66Z" fill="url(#G)"/><rect x="-28" y="-68" width="56" height="9" rx="3" fill="url(#G)"/><circle cx="0" cy="-92" r="4" fill="#c23a3a"/>
  <path d="M-24 -54 C-64 -66 -92 -30 -82 4 C-74 30 -42 34 -26 12 C-34 4 -36 -16 -24 -30Z" fill="#f6e8cc" stroke="url(#G)" stroke-width="4"/>
  <path d="M24 -54 C64 -66 92 -30 82 4 C74 30 42 34 26 12 C34 4 36 -16 24 -30Z" fill="#f6e8cc" stroke="url(#G)" stroke-width="4"/>
  <path d="M-58 -24 C-62 -6 -54 8 -40 12 M58 -24 C62 -6 54 8 40 12" stroke="#e6cf9c" stroke-width="3" fill="none"/>
  <path d="M-26 -58 Q0 -66 26 -58 L22 -10 Q14 6 10 22 L-10 22 Q-14 6 -22 -10Z" fill="url(#G)"/>
  <path d="M0 -10 C-6 14 -12 34 0 50 C10 62 28 58 26 44 C24 34 12 36 14 46" fill="none" stroke="url(#G)" stroke-width="13" stroke-linecap="round"/>
  <path d="M-10 -36 Q0 -30 10 -36" stroke="#9a6a2a" stroke-width="2.5" fill="none"/><circle cx="0" cy="-46" r="4.5" fill="#c23a3a"/>
  <path d="M-58 76 Q-28 58 0 70 Q28 58 58 76" fill="none" stroke="url(#G)" stroke-width="4"/><path d="M-36 82 Q0 70 36 82" fill="none" stroke="url(#G)" stroke-width="2.5"/></g>`;
}

/* ---------- night fort (Neemrana-style terraced palace) ---------- */
function fort(seed, cx, base, sc = 1, reflect = false) {
  const R = rng(seed), tiers = [[860, 118], [660, 104], [470, 94], [272, 82]];
  let s = `<g transform="translate(${cx} ${base}) scale(${sc})">`, y = 0, win = '', glow = '', lights = '';
  tiers.forEach(([w, h], k) => {
    const top = y - h, x0 = -w / 2;
    s += `<rect x="${x0}" y="${top}" width="${w}" height="${h}" fill="url(#fortG)"/><rect x="${x0}" y="${top}" width="${w * .18}" height="${h}" fill="#000" opacity=".18"/>${crenel(x0, -x0, top, 16, '#3a1b36')}`;
    // bastions at the ends
    for (const bx of [x0 - 10, -x0 + 10]) s += `<rect x="${bx - 26}" y="${top - 22}" width="52" height="${h + 22}" rx="6" fill="#2a1430"/>${chhatri(bx, top - 22, 44 - k * 3, '#2a1430', '#c99a3e', R() < .7)}`;
    const n = Math.floor((w - 80) / 46);
    for (let i = 0; i < n; i++) {
      const wx = x0 + 40 + (i + .5) * (w - 80) / n, wy = top + h * .32, lit = R() < .78;
      const d = `${cuspArch(f1(wx - 11), f1(wx + 11), f1(wy + 10), f1(wy - 2), 3)} L${f1(wx + 11)} ${f1(wy + 34)} L${f1(wx - 11)} ${f1(wy + 34)}Z`;
      if (lit) { glow += `<path d="${d}" fill="#ffb84a"/>`; win += `<path d="${d}" fill="url(#win)" ${R() < .3 ? `class="tw" style="--o:${f1(R() * 4)}s;animation-duration:${f1(3 + R() * 4)}s"` : ''}/>` }
      else win += `<path d="${d}" fill="#140812"/>`;
    }
    for (let lx = x0 + 6; lx < -x0; lx += 17) lights += `<circle cx="${f1(lx)}" cy="${f1(top - 3)}" r="2.3" fill="#ffe7a0" ${R() < .5 ? `class="tw" style="--o:${f1(R() * 3)}s;animation-duration:2s"` : ''}/>`;
    y = top;
  });
  s += chhatri(0, y, 96, '#2a1430', '#d9b25c') + chhatri(-90, y, 56, '#2a1430', '#c99a3e') + chhatri(90, y, 56, '#2a1430', '#c99a3e');
  s += `<g filter="url(#blur8)" opacity=".75">${glow}</g>${win}${reflect ? '' : lights}</g>`;
  return s;
}
// full night landscape; width spans -600..1680, height H, water from wy
function nightScene(H, wy, opt = {}) {
  let s = `<rect x="-600" y="0" width="2280" height="${H}" fill="url(#nsky)"/>`;
  s += stars(opt.seed || 11, -600, 1680, 0, wy - 420, 220) + moon(opt.mx || 880, opt.my || 190, 42);
  s += `<path d="M-600 ${wy - 260} Q-300 ${wy - 360} 0 ${wy - 250} Q260 ${wy - 330} 540 ${wy - 300} Q860 ${wy - 360} 1100 ${wy - 250} Q1400 ${wy - 340} 1680 ${wy - 270} L1680 ${wy} L-600 ${wy}Z" fill="#231231"/>`;
  s += `<path d="M-600 ${wy - 120} Q-200 ${wy - 200} 120 ${wy - 110} Q540 ${wy - 200} 960 ${wy - 110} Q1300 ${wy - 190} 1680 ${wy - 120} L1680 ${wy} L-600 ${wy}Z" fill="#170b1f"/>`;
  const f = fort(opt.fseed || 5, 540, wy, opt.fs || 1);
  s += f;
  s += `<rect x="-600" y="${wy}" width="2280" height="${H - wy}" fill="url(#water)"/>`;
  s += `<clipPath id="wclip${wy}"><rect x="-600" y="${wy}" width="2280" height="${H - wy}"/></clipPath><g clip-path="url(#wclip${wy})"><g transform="translate(0 ${wy * 2}) scale(1 -1)" opacity=".32" filter="url(#blur3)">${fort(opt.fseed || 5, 540, wy, opt.fs || 1, true)}</g></g>`;
  const R = rng(4);
  for (let i = 0; i < 22; i++) { const x = f1(-300 + R() * 1680), yy = f1(wy + 10 + R() * (H - wy - 20)); s += `<line class="ripple" style="--o:${f1(R() * 4)}s" x1="${x}" y1="${yy}" x2="${f1(x + 30 + R() * 60)}" y2="${yy}" stroke="#ffcf7a" stroke-opacity="${f1(.12 + R() * .25)}" stroke-width="2"/>` }
  s += `<rect x="-600" y="${wy - 2}" width="2280" height="3" fill="#ffcf7a" opacity=".18"/>`;
  return s;
}

/* ---------- mandap + couple (gold silhouettes) ---------- */
function groom() {
  return `<g fill="url(#G)">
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
  <path d="M-38 -312 L-44 -150" fill="none" stroke="#5a1424" stroke-width="2" stroke-dasharray="2 10"/><path d="M-60 -122 Q0 -110 62 -122" fill="none" stroke="#5a1424" stroke-width="2.5"/><path d="M-56 -134 Q0 -122 58 -134" fill="none" stroke="#5a1424" stroke-width="1.2" stroke-dasharray="2 5"/><path d="M-38 -212 Q0 -204 38 -212" fill="none" stroke="#5a1424" stroke-width="2"/>`;
}
function bride() {
  return `<g fill="url(#G)">
  <path d="M-30 -212 C-52 -150 -82 -70 -106 -4 Q0 8 106 -4 C84 -70 54 -150 30 -212Z"/>
  <path d="M-20 -292 Q0 -300 20 -290 L28 -210 L-28 -210Z"/>
  <rect x="-7" y="-314" width="13" height="22"/>
  <path d="M9 -352 C24 -348 27 -328 20 -316 L5 -310 C-5 -308 -12 -310 -15 -314 L-17 -319 L-20 -322 L-18 -326 L-23 -332 L-17 -339 L-18 -346 C-14 -353 0 -356 9 -352Z"/>
  <path d="M-23 -345 C-22 -364 -6 -374 10 -372 C31 -368 41 -342 43 -300 C47 -250 63 -200 78 -146 L60 -142 C46 -194 31 -240 23 -296 C21 -322 13 -342 -5 -352 C-14 -354 -20 -350 -23 -345Z"/>
  <path d="M-16 -288 L-6 -284 L-22 -238 L-38 -228 L-42 -236 L-30 -248Z"/><circle cx="-38" cy="-232" r="6"/></g>
  <path d="M-96 -22 Q0 -10 96 -22" fill="none" stroke="#5a1424" stroke-width="3"/><path d="M-90 -36 Q0 -24 90 -36" fill="none" stroke="#5a1424" stroke-width="1.5" stroke-dasharray="3 5"/>
  <path d="M-62 -110 Q0 -100 62 -110" fill="none" stroke="#5a1424" stroke-width="1.5" stroke-dasharray="2 6"/>
  <circle cx="-18" cy="-349" r="3" fill="#b3203a"/><circle cx="-24" cy="-326" r="6" fill="none" stroke="#fff0c2" stroke-width="1.5"/><circle cx="7" cy="-318" r="3.5" fill="#fff0c2"/>`;
}
function unionArt() {
  let s = `<circle cx="500" cy="690" r="330" fill="url(#halo)"/>`;
  // platform
  s += `<rect x="140" y="780" width="720" height="22" fill="#3a0d1f" stroke="url(#G)" stroke-width="2"/><rect x="110" y="802" width="780" height="26" fill="#2a0915" stroke="url(#G)" stroke-width="2"/>`;
  // canopy
  const roof = `M150 332 Q160 240 320 218 Q420 198 470 130 Q500 104 530 130 Q580 198 680 218 Q840 240 850 332Z`;
  s += `<g class="draw"><path pathLength="1" d="${roof}" fill="#3a0b1c" stroke="url(#G)" stroke-width="4"/>`;
  for (const x of [190, 810]) s += `<rect pathLength="1" x="${x - 13}" y="332" width="26" height="448" fill="#2a0712" stroke="url(#G)" stroke-width="3"/>`;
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
  s += `<path d="M440 780 L560 780 L548 738 L452 738Z" fill="#2a0712" stroke="url(#G)" stroke-width="3"/><rect x="446" y="730" width="108" height="10" fill="url(#G)"/>`;
  s += `<g transform="translate(500 734)"><circle cy="-30" r="90" fill="url(#halo)"/>
  <g class="flick" style="--o:.1s"><path d="M0 -96 C26 -60 34 -26 0 0 C-34 -26 -26 -60 0 -96Z" fill="url(#fireG)"/></g>
  <g class="flick" style="--o:.35s"><path transform="translate(-24 0) scale(.6)" d="M0 -96 C26 -60 34 -26 0 0 C-34 -26 -26 -60 0 -96Z" fill="url(#fireG)"/></g>
  <g class="flick" style="--o:.6s"><path transform="translate(24 0) scale(.62)" d="M0 -96 C26 -60 34 -26 0 0 C-34 -26 -26 -60 0 -96Z" fill="url(#fireG)"/></g>
  <path transform="translate(0 -2) scale(.42)" d="M0 -96 C26 -60 34 -26 0 0 C-34 -26 -26 -60 0 -96Z" fill="#fff8dc"/></g>`;
  // sparks
  const R = rng(9); for (let i = 0; i < 10; i++) s += `<circle class="note" style="--o:${f1(R() * 3)}s" cx="${f1(480 + R() * 40)}" cy="${f1(660 + R() * 30)}" r="${f1(1.5 + R() * 2)}" fill="#ffd27a"/>`;
  return s;
}

/* ---------- royal elephant (gold, facing right) ---------- */
function elephant() {
  let s = `<g fill="url(#G)">
  <path d="M-150 -176 C-168 -146 -168 -116 -160 -92 L-154 -92 C-158 -120 -156 -148 -142 -172Z"/><path d="M-166 -98 l12 0 l2 18 l-16 0Z" fill="#8a6420"/>
  <rect x="-132" y="-130" width="40" height="126" rx="10"/><rect x="-84" y="-130" width="40" height="126" rx="10"/>
  <rect x="40" y="-130" width="40" height="126" rx="10"/><rect x="88" y="-140" width="40" height="136" rx="10"/>
  <ellipse cx="-22" cy="-172" rx="138" ry="90"/>
  <circle cx="108" cy="-202" r="66"/><circle cx="124" cy="-240" r="36"/>
  <path d="M146 -250 C180 -258 192 -292 184 -334 C181 -350 196 -358 206 -342 C224 -300 214 -232 160 -196Z" class="trunk"/>
  </g>
  <path d="M150 -186 C170 -176 192 -176 206 -192 C192 -170 168 -165 145 -173Z" fill="#fff6dc"/>
  <path d="M80 -232 C40 -238 30 -170 56 -140 C76 -128 98 -150 98 -182Z" fill="url(#G)" stroke="#8a6420" stroke-width="2.5"/>
  <path d="M74 -214 C56 -206 52 -172 66 -154" fill="none" stroke="#8a6420" stroke-width="1.5"/>
  <circle cx="136" cy="-218" r="4.5" fill="#3a0b1c"/>
  <path d="M-124 -238 C-60 -266 40 -266 84 -246 L90 -138 L-130 -138Z" fill="#6a1426" stroke="url(#G)" stroke-width="3"/>
  <path d="M-112 -230 C-56 -252 34 -252 74 -236 L78 -150 L-118 -150Z" fill="none" stroke="#d9b25c" stroke-width="1.5" stroke-dasharray="3 5"/>
  ${rosette(-20, -194, 30, 10)}`;
  for (let x = -128; x < 90; x += 16) s += `<path d="M${x} -138 a8 8 0 0 0 16 0" fill="url(#G)"/><line x1="${x + 8}" y1="-130" x2="${x + 8}" y2="-118" stroke="#d9b25c" stroke-width="1.5"/><circle cx="${x + 8}" cy="-116" r="2.5" fill="#c0392b"/>`;
  s += `<path d="M108 -270 C132 -272 154 -262 164 -238 L154 -204 L128 -224Z" fill="#6a1426" stroke="url(#G)" stroke-width="2"/>`;
  for (const [x, y] of [[126, -260], [140, -248], [150, -232], [134, -236]]) s += `<circle cx="${x}" cy="${y}" r="3" fill="#fff0c2"/>`;
  for (const x of [-112, -64, 60, 108]) s += `<rect x="${x - 20}" y="-30" width="40" height="7" fill="#6a1426"/><rect x="${x - 20}" y="-20" width="40" height="3" fill="#6a1426"/>`;
  s += chhatri(-20, -258, 94, 'url(#G)', '#fff0c2', false).replace(/fill="url\(#G\)"/g, 'fill="url(#G)" stroke="#8a6420" stroke-width="1"');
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
  dhol: () => `<g class="swing" style="transform-origin:50% 50%">` + P('M-34 -26 L34 -26 M-34 26 L34 26') + `<ellipse pathLength="1" cx="-34" cy="0" rx="10" ry="26"/><ellipse pathLength="1" cx="34" cy="0" rx="10" ry="26"/>` + P('M-30 -24 L-18 24 L-6 -24 L6 24 L18 -24 L30 24', 'stroke-width="1.6"') + `</g>` + P('M-52 -44 L-30 -20') + P('M52 -44 L30 -20') + [[-48, -50, 0], [44, -40, 1.2]].map(([x, y, o]) => `<g class="note" style="--o:${o}s" transform="translate(${x} ${y})"><ellipse rx="5" ry="3.6" fill="#f3dc9a" stroke="none" transform="rotate(-20)"/><path d="M4 -1 L4 -20 q8 3 7 12" stroke-width="2"/></g>`).join(''),
  thali: () => `<ellipse pathLength="1" cx="0" cy="40" rx="52" ry="12"/>` + P('M-52 40 Q0 64 52 40') + P('M-18 30 Q-30 6 -14 -10 L14 -10 Q30 6 18 30Z') + P('M-12 -10 Q-16 -18 -10 -22 L10 -22 Q16 -18 12 -10') + C(0, -34, 12) + P('M-10 -26 Q-30 -40 -38 -28 M10 -26 Q30 -40 38 -28 M0 -46 Q-4 -60 6 -66', 'stroke="#7fb36a"') + C(0, 10, 6) + [-36, 36].map((x, k) => `<path pathLength="1" d="M${x - 8} 34 Q${x} 42 ${x + 8} 34Z"/><g transform="translate(${x} 32) scale(.32)"><g class="flick" style="--o:${k * .3}s"><path d="M0 -46 C15 -24 13 -7 0 0 C-13 -7 -15 -24 0 -46Z" fill="url(#fireG)" stroke="none"/></g></g>`).join(''),
  havan: () => P('M-44 50 L-44 -8 M44 50 L44 -8') + P('M-54 -8 Q-50 -40 -20 -44 Q-4 -50 0 -66 Q4 -50 20 -44 Q50 -40 54 -8Z') + P('M-56 50 L56 50') + P('M-20 50 L-16 34 L16 34 L20 50') + `<g transform="translate(0 34) scale(.62)"><g class="flick"><path d="M0 -60 C18 -36 22 -16 0 0 C-22 -16 -18 -36 0 -60Z" fill="url(#fireG)" stroke="none"/></g></g>` + P('M-44 -8 Q-22 8 0 -8 Q22 8 44 -8', 'stroke="#f2811d" stroke-dasharray="0.02 0.03"'),
  lantern: () => `<g class="swing">` + P('M0 -70 L0 -44') + P('M-14 -44 L14 -44 L8 -34 L-8 -34Z') + P('M-48 -16 Q0 10 48 -16') + P('M-34 10 Q0 30 34 10') + P('M-8 -34 L-48 -16 M8 -34 L48 -16 M-6 -30 L-34 10 M6 -30 L34 10 M0 -34 L0 34') + [[-48, -16], [48, -16], [-34, 10], [34, 10], [0, 34], [-16, 0], [16, 0]].map(([x, y], k) => `<path d="M${x} ${y} l0 6" /><circle cx="${x}" cy="${y + 10}" r="2.5" fill="#fff0c2" stroke="none"/><g transform="translate(${x} ${y - 2}) scale(.22)"><g class="flick" style="--o:${f1(k * .17)}s"><path d="M0 -46 C15 -24 13 -7 0 0 C-13 -7 -15 -24 0 -46Z" fill="url(#fireG)" stroke="none"/></g></g>`).join('') + `</g>`
};
function iconSvg(e) {
  return `<svg class="ico draw" viewBox="-70 -80 140 150" fill="none" stroke="url(#G)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="0" cy="-5" r="68" fill="url(#halo)" stroke="none" opacity=".6"/>${(ICON[e.icon] || ICON.havan)()}</svg>`;
}
function ornament() {
  return `<svg viewBox="0 0 300 30" aria-hidden="true"><line x1="0" y1="15" x2="118" y2="15" stroke="url(#GH)" stroke-width="1.5"/><line x1="182" y1="15" x2="300" y2="15" stroke="url(#GH)" stroke-width="1.5"/>
  <g fill="url(#G)" transform="translate(150 15)"><path d="M0 -13 C6 -6 6 0 0 6 C-6 0 -6 -6 0 -13Z"/><path d="M-4 4 C-16 4 -24 -2 -28 -8 C-18 -8 -9 -4 -4 4Z"/><path d="M4 4 C16 4 24 -2 28 -8 C18 -8 9 -4 4 4Z"/><circle cx="-22" cy="5" r="2.2"/><circle cx="22" cy="5" r="2.2"/><circle cx="-112" cy="0" r="2.5"/><circle cx="112" cy="0" r="2.5"/></g></svg>`;
}

function cornerSvg() {
  return `<svg viewBox="0 0 170 170" aria-hidden="true"><g fill="none" stroke="url(#G)" stroke-linecap="round">
  <path d="M8 162 L8 8 L162 8" stroke-width="2"/><path d="M18 128 L18 18 L128 18" stroke-width="1"/>
  <path d="M18 18 C52 18 64 40 54 56 C46 68 30 60 34 48 C37 40 47 42 46 50" stroke-width="1.6"/>
  <path d="M18 18 C18 52 40 64 56 54 C68 46 60 30 48 34 C40 37 42 47 50 46" stroke-width="1.6"/>
  <path d="M70 18 C84 30 98 30 112 18 M18 70 C30 84 30 98 18 112" stroke-width="1.2"/>
  <path d="M120 8 C130 18 142 18 152 8 M8 120 C18 130 18 142 8 152" stroke-width="1"/></g>
  <g fill="url(#G)"><path d="M30 30 C54 36 72 54 80 80 C62 68 44 58 30 30Z"/><circle cx="86" cy="86" r="4"/><circle cx="162" cy="8" r="3"/><circle cx="8" cy="162" r="3"/><circle cx="91" cy="24" r="2.5"/><circle cx="24" cy="91" r="2.5"/></g></svg>`;
}
function sealSvg() {
  let s = `<circle r="86" fill="url(#halo)"/><circle r="70" fill="#5a1324" stroke="url(#G)" stroke-width="5"/><circle r="62" fill="none" stroke="#d9b25c" stroke-width="1" stroke-dasharray="2 4"/>`;
  for (let i = 0; i < 24; i++) s += `<circle cx="0" cy="-76" r="3.2" transform="rotate(${i * 15})" fill="url(#G)"/>`;
  return s + `<g transform="scale(.36) translate(-246 -152)">${NK('url(#G)')}</g>`;
}

/* ---------- build the website ---------- */
function fitScene(svg, H, minW = 700, maxW = 2280, y0 = 0) {
  const r = svg.getBoundingClientRect(); if (!r.width || !r.height) return;
  const w = clamp(r.width / r.height * (H - y0), minW, maxW);
  svg.setAttribute('viewBox', `${f1(540 - w / 2)} ${y0} ${f1(w)} ${H - y0}`);
}
function closingScene() {
  let s = nightScene(1400, 1180, { fs: .55, fseed: 8, seed: 21, mx: 240, my: 170 });
  s += `<path d="M-600 1262 L1680 1262 L1680 1400 L-600 1400Z" fill="#22080f"/><rect x="-600" y="1250" width="2280" height="14" fill="url(#GH)"/>`;
  for (let x = -580; x < 1680; x += 36) s += `<path d="M${x} 1264 l8 0 q-6 20 0 40 l-8 0 q6 -20 0 -40Z" fill="#3a1224"/>`;
  s += `<rect x="-600" y="1304" width="2280" height="8" fill="#d9b25c" opacity=".55"/>`;
  s += `<g transform="translate(540 1352) scale(1 .3)" opacity=".9">${rosette(0, 0, 120, 16, '#e2a53a')}</g>`;
  s += `<circle cx="540" cy="1110" r="300" fill="url(#halo)"/>`;
  s += `<g transform="translate(330 1386) scale(.8)">${elephant()}</g><g transform="translate(750 1386) scale(-.8 .8)">${elephant()}</g>`;
  // marigold garland between the raised trunks
  let g = ''; for (let k = 0; k <= 14; k++) { const u = k / 14, x = 492 + 96 * u, y = 1062 + 70 * 4 * u * (1 - u); g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="6" fill="${k % 2 ? '#ffc23a' : '#f2811d'}"/>` }
  s += `<g class="swing">${g}</g>`;
  s += deepstambh(40, 1300).replace('<g>', '<g transform="translate(40 1300) scale(.7) translate(-40 -1300)">') + deepstambh(1040, 1300).replace('<g>', '<g transform="translate(1040 1300) scale(.7) translate(-1040 -1300)">');
  return s;
}
function gcal(e) {
  const [y, m, d] = e.iso.split('-').map(Number), [hh, mm] = e.start.split(':').map(Number);
  const s = new Date(Date.UTC(y, m - 1, d, hh, mm) - 330 * 60000), en = new Date(s.getTime() + e.hours * 3600000);
  const f = x => x.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const q = new URLSearchParams({ action: 'TEMPLATE', text: `${e.title} · ${D.bride} & ${D.groom}`, dates: `${f(s)}/${f(en)}`, location: `${D.venue}, ${D.city}`, details: `${e.sub} — ${D.bride} & ${D.groom}'s wedding celebrations` });
  return 'https://calendar.google.com/calendar/render?' + q.toString();
}
function buildSite() {
  $('heroArt').innerHTML = nightScene(1500, 1390);
  $('hB').textContent = D.bride; $('hG').textContent = D.groom;
  $('hDate').textContent = D.dates.toUpperCase(); $('hPlace').textContent = `${D.venue} · ${D.city.split(',')[0]}`;
  $('ganeshArt').innerHTML = ganesha();
  $('shlok').innerHTML = D.shlok.map(esc).join('<br>');
  $('bB').textContent = D.bride; $('bG').textContent = D.groom;
  $('bGrand').innerHTML = D.brideGrand.map(esc).join('<br>');
  $('monoArt').innerHTML = NK('url(#G)');
  document.querySelectorAll('.orn').forEach(o => o.innerHTML = ornament());
  $('unionArt').innerHTML = unionArt();
  $('cdDate').textContent = `${D.days} · ${D.dates}`;
  const days = []; D.events.forEach(e => { let g = days.find(x => x.iso === e.iso); if (!g) days.push(g = { iso: e.iso, day: e.day, list: [] }); g.list.push(e) });
  $('timeline').innerHTML = days.map((g, di) => {
    const [y, m, d] = g.iso.split('-').map(Number), month = new Date(y, m - 1, d).toLocaleString('en-GB', { month: 'long' });
    return `<div class="day rv"><h3>Day ${['One', 'Two', 'Three'][di] || di + 1}</h3><p>${esc(g.day)}, ${d} ${month} ${y}</p></div><div class="evs">` +
      g.list.map(e => `<article class="ev rv" style="--c:${esc(e.color)}">${iconSvg(e)}<h4 class="foil">${esc(e.title)}</h4><p class="sub">${esc(e.sub)}</p><p class="when">${esc(e.day)} · <b>${esc(e.time)}</b></p><p class="where">${esc(D.venue)}</p><a class="cal" href="${esc(gcal(e))}" target="_blank" rel="noopener">＋ Add to calendar</a></article>`).join('') + '</div>';
  }).join('');
  $('venueArt').innerHTML = nightScene(1500, 1390, { seed: 31, fseed: 12, mx: 760, my: 940 });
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
  $('closeArt').innerHTML = closingScene();
  $('cNames').innerHTML = `<span class="foil">${esc(D.bride)} &amp; ${esc(D.groom)}</span>`;
  $('cTag').textContent = D.hashtag.toUpperCase();
}
buildSite();
document.querySelectorAll('.sec,.hero').forEach(sec => { if (sec.id === 'rsvp') return; ['tl', 'tr', 'bl', 'br'].forEach(k => sec.insertAdjacentHTML('beforeend', `<i class="corner ${k}" aria-hidden="true">${cornerSvg()}</i>`)) });
function fitAll() {
  fitScene($('heroArt'), 1500); fitScene($('closeArt'), 1400);
  fitScene($('venueArt'), 1500, 700, 1300, 830);
}

/* ---------- canvases: fireworks + sky lanterns, gold dust ---------- */
const DPR = Math.min(2, devicePixelRatio || 1);
function sizeCanvas(c) { const r = c.getBoundingClientRect(); c.width = Math.max(1, r.width * DPR); c.height = Math.max(1, r.height * DPR); return r }
const PAL = [['#fff3c8', '#f3c85a'], ['#ffd1dc', '#f06292'], ['#fff', '#ffcf7a'], ['#d8f0ff', '#8ad0ff'], ['#fff3c8', '#ff8a3a']];
function Sky(c, lanterns) {
  const x = c.getContext('2d'), rk = [], pt = [], ln = []; let W = 0, H = 0, on = false, next = 0;
  const resize = () => { const r = sizeCanvas(c); W = r.width; H = r.height };
  if (lanterns) for (let i = 0; i < 9; i++) ln.push({ x: Math.random(), y: .5 + Math.random() * .6, s: .6 + Math.random() * .7, v: .00018 + Math.random() * .00018, ph: Math.random() * 6 });
  function launch() { rk.push({ x: W * (.15 + Math.random() * .7), y: H, ty: H * (.08 + Math.random() * .3), p: PAL[Math.floor(Math.random() * PAL.length)], v: H * .012 }) }
  function burst(r) {
    const n = 70, big = .9 + Math.random() * .6;
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, sp = (1.6 + Math.random() * 1.6) * big; pt.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, l: 1, c: Math.random() < .5 ? r.p[0] : r.p[1], h: [] }) }
  }
  let last = 0;
  function frame(t) {
    if (!on) return; requestAnimationFrame(frame);
    const dt = Math.min(50, t - (last || t)); last = t;
    x.setTransform(DPR, 0, 0, DPR, 0, 0); x.clearRect(0, 0, W, H); x.globalCompositeOperation = 'lighter';
    if (t > next) { launch(); next = t + 900 + Math.random() * 1600 }
    for (let i = rk.length - 1; i >= 0; i--) { const r = rk[i]; r.y -= r.v * dt / 16; x.fillStyle = 'rgba(255,220,150,.9)'; x.beginPath(); x.arc(r.x, r.y, 1.8, 0, 7); x.fill(); x.fillStyle = 'rgba(255,200,120,.25)'; x.fillRect(r.x - .6, r.y, 1.2, 26); if (r.y <= r.ty) { burst(r); rk.splice(i, 1) } }
    for (let i = pt.length - 1; i >= 0; i--) {
      const p = pt[i]; p.h.push(p.x, p.y); if (p.h.length > 10) p.h.splice(0, 2);
      p.vx *= .985; p.vy = p.vy * .985 + .035; p.x += p.vx * dt / 16; p.y += p.vy * dt / 16; p.l -= .0085 * dt / 16;
      if (p.l <= 0) { pt.splice(i, 1); continue }
      x.strokeStyle = p.c; x.globalAlpha = Math.max(0, p.l) * .9; x.lineWidth = 1.6; x.beginPath(); x.moveTo(p.h[0], p.h[1]); for (let k = 2; k < p.h.length; k += 2) x.lineTo(p.h[k], p.h[k + 1]); x.lineTo(p.x, p.y); x.stroke();
    }
    x.globalAlpha = 1;
    for (const l of ln) {
      l.y -= l.v * dt; if (l.y < -.1) { l.y = 1.1; l.x = Math.random() }
      const px = l.x * W + Math.sin(t / 2200 + l.ph) * 14, py = l.y * H, s = l.s * (W < 600 ? 8 : 11), fl = .85 + Math.sin(t / 140 + l.ph) * .15;
      const g = x.createRadialGradient(px, py, 0, px, py, s * 3.2); g.addColorStop(0, `rgba(255,190,90,${.55 * fl})`); g.addColorStop(1, 'rgba(255,150,60,0)');
      x.fillStyle = g; x.beginPath(); x.arc(px, py, s * 3.2, 0, 7); x.fill();
      x.fillStyle = `rgba(255,${200 + 40 * fl | 0},140,.95)`; x.beginPath(); x.moveTo(px - s * .55, py - s * .7); x.lineTo(px + s * .55, py - s * .7); x.lineTo(px + s * .4, py + s * .7); x.lineTo(px - s * .4, py + s * .7); x.closePath(); x.fill();
    }
    x.globalCompositeOperation = 'source-over';
  }
  resize(); addEventListener('resize', resize);
  return { start() { if (!on && !reduce) { on = true; last = 0; requestAnimationFrame(frame) } }, stop() { on = false } };
}
const sky1 = Sky($('fw'), true), sky2 = Sky($('fw2'), false);
const visIO = new IntersectionObserver(es => es.forEach(e => { const s = e.target.id === 'home' ? sky1 : sky2; if (e.isIntersecting && document.body.classList.contains('opened')) s.start(); else s.stop() }), { threshold: .05 });

const dust = (() => {
  const c = $('dust'), x = c.getContext('2d'); let W, H; const ps = [], bs = [];
  const resize = () => { const r = sizeCanvas(c); W = r.width; H = r.height };
  resize(); addEventListener('resize', resize);
  const pet = [], PC = ['#e8738c', '#f29bb0', '#f2811d', '#ffc23a', '#c0392b'];
  for (let i = 0; i < 16; i++) pet.push({ x: Math.random(), y: Math.random() - 1, s: 5 + Math.random() * 5, v: .00005 + Math.random() * .00006, r: Math.random() * 6, vr: (Math.random() - .5) * .004, ph: Math.random() * 6, c: PC[i % 5] });
  for (let i = 0; i < 18; i++) ps.push({ x: Math.random(), y: Math.random(), r: .8 + Math.random() * 1.8, v: .00004 + Math.random() * .00008, ph: Math.random() * 6 });
  let last = 0;
  function frame(t) {
    requestAnimationFrame(frame); const dt = Math.min(50, t - (last || t)); last = t;
    x.setTransform(DPR, 0, 0, DPR, 0, 0); x.clearRect(0, 0, W, H);
    for (const p of ps) { p.y -= p.v * dt; if (p.y < -.02) { p.y = 1.02; p.x = Math.random() } const a = .35 + Math.sin(t / 700 + p.ph) * .3; x.fillStyle = `rgba(243,210,140,${a})`; x.beginPath(); x.arc(p.x * W + Math.sin(t / 3000 + p.ph) * 10, p.y * H, p.r, 0, 7); x.fill() }
    if (document.body.classList.contains('opened')) for (const p of pet) {
      p.y += p.v * dt; p.r += p.vr * dt; if (p.y > 1.05) { p.y = -.05; p.x = Math.random() }
      const px = p.x * W + Math.sin(t / 1800 + p.ph) * 30, py = p.y * H, sq = Math.cos(t / 600 + p.ph);
      x.save(); x.translate(px, py); x.rotate(p.r); x.scale(1, .35 + .65 * Math.abs(sq)); x.globalAlpha = .78; x.fillStyle = p.c;
      x.beginPath(); x.moveTo(0, -p.s); x.bezierCurveTo(p.s * .9, -p.s * .5, p.s * .7, p.s * .7, 0, p.s); x.bezierCurveTo(-p.s * .7, p.s * .7, -p.s * .9, -p.s * .5, 0, -p.s); x.fill(); x.restore();
    }
    x.globalAlpha = 1;
    for (let i = bs.length - 1; i >= 0; i--) { const b = bs[i]; b.vy += .06; b.x += b.vx; b.y += b.vy; b.l -= .012; if (b.l <= 0) { bs.splice(i, 1); continue } x.globalAlpha = b.l; x.fillStyle = b.c; x.beginPath(); x.arc(b.x, b.y, b.r, 0, 7); x.fill(); x.globalAlpha = 1 }
  }
  if (!reduce) requestAnimationFrame(frame);
  return { burst(cx, cy, n = 90) { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, s = 2 + Math.random() * 7; bs.push({ x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 3, r: 1.2 + Math.random() * 2.4, l: 1, c: ['#fff0c2', '#e2bd6a', '#f3dc9a', '#ffcf7a', '#f06292'][i % 5] }) } } };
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

/* ---------- reveal + header ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
document.querySelectorAll('.rv').forEach(el => io.observe(el));
const hArt = $('heroArt'), hTxt = document.querySelector('.heroTxt');
let pTick = false;
addEventListener('scroll', () => {
  document.body.classList.toggle('scrolled', scrollY > innerHeight * .6);
  if (pTick || reduce) return; pTick = true;
  requestAnimationFrame(() => { pTick = false; const y = Math.min(scrollY, innerHeight * 1.2); hArt.style.transform = `translateY(${y * .32}px) scale(${1 + y / innerHeight * .06})`; hTxt.style.translate = `0 ${y * .5}px`; hTxt.style.opacity = 1 - y / (innerHeight * .75) });
}, { passive: true });

/* ---------- the palace-door intro ---------- */
const gate = $('gate'), stage = $('stage'), leaves = document.querySelectorAll('.leaf');
$('seal').firstElementChild.innerHTML = sealSvg();
$('gateBack').innerHTML = gateBack(); $('gateFront').innerHTML = gateFront();
leaves[0].firstElementChild.innerHTML = doorLeaf();
leaves[1].firstElementChild.innerHTML = `<g transform="translate(300 0) scale(-1 1)">${doorLeaf()}</g>`;
let base = { s: 1, dy: 0 }, opening = false, doorP = 0;
function setStage(z) { stage.style.transform = `translate(-50%,-50%) translate(0,${base.dy}px) scale(${base.s}) translate(0,${250 * (1 - z)}px) scale(${z})` }
function setDoors(p) {
  doorP = p;
  leaves[0].style.transform = `rotateY(${-p * 108}deg)`; leaves[1].style.transform = `rotateY(${p * 108}deg)`;
  leaves.forEach(l => l.style.setProperty('--sh', Math.min(1, p * 2.5)));
  $('inside').style.opacity = Math.min(1, p * 2.4);
  const tg = document.getElementById('tymGlow'); if (tg) tg.setAttribute('opacity', (p * .55).toFixed(3));
}
function fitGate() {
  const vw = innerWidth, vh = innerHeight; let s, dy = 0;
  if (vw / vh > .75) { s = vh / 1650; dy = 45 * s } else s = Math.max(vw / 1080, vh / 1920);
  base = { s, dy }; if (!opening) setStage(1);
}
const eio = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, eo = u => 1 - Math.pow(1 - u, 3);
function openSite() {
  document.body.classList.add('opened');
  scrollTo(0, 0); fitAll(); visIO.observe($('home')); visIO.observe($('closing'));
}
function openDoors() {
  if (opening) return; opening = true; gate.classList.add('go');
  try { navigator.vibrate && navigator.vibrate([18, 40, 26]) } catch (e) { }
  const p0 = doorP, T0 = performance.now(); let opened = false, burst = false;
  if (reduce) { gate.style.display = 'none'; openSite(); return }
  (function step(now) {
    const t = (now - T0) / 1000;
    setDoors(p0 + (1 - p0) * eio(clamp(t / 1.6)));
    const su = clamp(t / .55); $('seal').style.transform = `translate(-50%,-50%) scale(${1 + .35 * eo(su)}) rotate(${-25 * su}deg)`; $('seal').style.opacity = 1 - su;
    setStage(1 + 2.3 * eio(clamp((t - .85) / 2.1)));
    gate.style.opacity = 1 - clamp((t - 2.15) / 1.0);
    if (!burst && t > .55) { burst = true; dust.burst(innerWidth / 2, innerHeight * .55, 120) }
    if (!opened && t > 1.9) { opened = true; openSite() }
    if (t < 3.2) requestAnimationFrame(step);
    else { gate.style.display = 'none'; gate.setAttribute('aria-hidden', 'true') }
  })(T0);
}
let drag = null;
gate.addEventListener('pointerdown', e => { if (opening) return; drag = { x: e.clientX, t: performance.now(), p: doorP }; gate.setPointerCapture?.(e.pointerId) });
gate.addEventListener('pointermove', e => { if (!drag || opening) return; const dx = Math.abs(e.clientX - drag.x); setDoors(Math.min(.5, dx / (innerWidth * .9))) });
gate.addEventListener('pointerup', e => {
  if (!drag || opening) return; const moved = Math.abs(e.clientX - drag.x), quick = performance.now() - drag.t < 450; drag = null;
  if (moved < 10 || doorP > .14 || quick) openDoors();
  else { const p0 = doorP, T0 = performance.now(); (function back(n) { const u = clamp((n - T0) / 400); setDoors(p0 * (1 - eo(u))); if (u < 1 && !opening) requestAnimationFrame(back) })(T0) }
});
$('openBtn').addEventListener('click', e => { e.stopPropagation(); openDoors() });
addEventListener('keydown', e => { if (!opening && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openDoors() } });
addEventListener('resize', () => { fitGate(); if (document.body.classList.contains('opened')) fitAll() });
fitGate(); setDoors(0); fitAll();
window.__open = openDoors;
})();
