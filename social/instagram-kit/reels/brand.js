// Shared header, chips and end card for the three product Reels.
const HDR = document.getElementById('hdr');
const WR = [36, 560, 1008, 930];               // the app window on the stage
const inset = (r, d) => [r[0] + d, r[1] + d * 1.2, r[2] - 2 * d, r[3] - 2 * d];
const QA_MARK = (w, short = '#fff', tall = '#D4FF3A') => `<svg width="${w}" height="${w * 21 / 22}" viewBox="0 0 22 21"><rect x="0" y="8.6" width="3.6" height="12.4" rx=".7" fill="${short}"/><rect x="6" y="8.6" width="3.6" height="12.4" rx=".7" fill="${short}"/><rect x="12" y="0" width="3.6" height="21" rx=".7" fill="${tall}"/><rect x="18" y="0" width="3.6" height="21" rx=".7" fill="${tall}"/></svg>`;
const ALT_MARK = (w, ink = '#000') => `<svg width="${w}" height="${w * 176 / 323}" viewBox="0 0 323 176"><path fill="${ink}" d="M 202 0 L 118 0 L 0 175 L 81 175 L 162.5 48 L 193 94 L 168 107 L 275 107 Z"/><path fill="#B9F51A" d="M 155 120 L 285 120 L 323 176 L 239 176 L 213 138 L 141 138 Z"/></svg>`;

function header(markHtml, name, t1, o = {}) {
  const h = el('div', HDR, { position: 'absolute', left: '48px', top: '150px', height: '68px', padding: '0 30px 0 22px', borderRadius: '34px', background: o.bg || '#16131d', color: o.ink || '#fff', display: 'flex', alignItems: 'center', gap: '16px', font: '560 30px/1 C,sans-serif', letterSpacing: '-.02em', boxShadow: '0 10px 30px rgba(22,19,29,.18)' });
  h.innerHTML = markHtml + `<span>${name}</span>`;
  const tag = el('div', HDR, { position: 'absolute', right: '52px', top: '173px', font: '500 20px/1 M,monospace', letterSpacing: '.14em', color: '#5c5357', display: 'flex', alignItems: 'center', gap: '12px' });
  tag.innerHTML = `<span style="width:12px;height:12px;border-radius:50%;background:#3fbf98;display:inline-block"></span>REAL APP · DEMO DATA`;
  const dot = tag.firstChild;
  h.style.transformOrigin = 'left center';
  UPS.push(t => {
    const op = window.SHIFTV > 0;   // after a logo opening the pill lands from the big logo
    const a = Math.min(op ? u(t, -.12, .12, 'out') : u(t, 0, .4, 'out'), 1 - u(t, t1 - .3, t1));
    [h, tag].forEach(e => { e.style.opacity = a; });
    h.style.transform = op ? `scale(${lerp(1.35, 1, u(t, -.12, .3, 'out5'))})` : `translateY(${(1 - u(t, 0, .5, 'out5')) * -30}px)`;
    dot.style.opacity = .55 + .45 * Math.abs(Math.sin(t * 3));
  });
}

// small dark chips that pop in under the window: [[t, text], ...]
function chips(list, t1, y = 1395, o = {}) {
  const row = el('div', FX, { position: 'absolute', left: '0', top: y + 'px', width: '1080px', display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', padding: '0 40px', boxSizing: 'border-box' });
  const cs = list.map(([t, txt]) => {
    const c = el('div', row, { font: '540 25px/1 C,sans-serif', letterSpacing: '-.01em', color: '#fff', background: '#16131d', borderRadius: '30px', padding: '16px 21px', boxShadow: '0 12px 30px rgba(22,19,29,.28)', display: 'flex', alignItems: 'center', gap: '10px' });
    c.innerHTML = `<span style="color:${o.tick || '#D4FF3A'};font-weight:700">✓</span>${txt}`; sfx(t, 'pop', .7); return [t, c];
  });
  UPS.push(t => {
    if (!show(row, t >= list[0][0] && t < t1)) return;
    const out = u(t, t1 - .3, t1);
    cs.forEach(([t0, c]) => { const q = u(t, t0, t0 + .45, 'back'); c.style.opacity = Math.min(u(t, t0, t0 + .2), 1 - out); c.style.transform = `translateY(${(1 - q) * 40}px) scale(${.8 + .2 * q})`; });
  });
}

// end card: o = {t0, logo, headline, sub, cta, url, mark, accent}
function endCard(o) {
  const root = el('div', OVER, { position: 'absolute', left: 0, top: 0, width: '1080px', height: '1920px', overflow: 'hidden', background: '#16131d' });
  if (o.plain) root.style.background = o.plain;
  root.innerHTML = o.plain ? `<div style="position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.07) 1.6px,transparent 1.9px);background-size:30px 30px;background-position:15px 15px"></div>`
    : `<div style="position:absolute;inset:0;background:radial-gradient(62% 40% at 0% 0%,rgba(255,150,120,.27),transparent 80%),radial-gradient(58% 36% at 72% 0%,rgba(165,135,255,.30),transparent 80%),radial-gradient(64% 52% at 100% 100%,rgba(120,215,200,.20),transparent 80%)"></div>`;
  const parts = [];
  const add = (css, html, d) => { const e = el('div', root, Object.assign({ position: 'absolute', left: '0', width: '1080px', textAlign: 'center' }, css)); e.innerHTML = html; parts.push([e, d]); return e; };
  add({ top: '560px', display: 'flex', justifyContent: 'center' }, o.logo, .15);
  const hl = add({ top: (o.hlTop || 760) + 'px', font: `520 ${o.hlSize || 92}px/1.04 C,sans-serif`, letterSpacing: '-.04em', color: '#fff' }, o.headline, .3);
  hl.querySelectorAll('mark').forEach(m => Object.assign(m.style, { background: o.accent, color: '#16131d', padding: '0 .08em', borderRadius: '.06em' }));
  add({ top: o.subTop || '1000px', font: '440 36px/1.35 C,sans-serif', color: '#b9b2bd', letterSpacing: '-.01em' }, o.sub, .5);
  add({ top: o.ctaTop || '1120px', display: 'flex', justifyContent: 'center' }, `<div style="background:${o.accent};color:#16131d;font:600 38px/1 C,sans-serif;letter-spacing:-.02em;padding:30px 46px;border-radius:60px;box-shadow:0 18px 50px rgba(0,0,0,.35)">${o.cta}</div>`, .65);
  add({ top: o.urlTop || '1262px', font: '500 30px/1 M,monospace', color: '#e9e4ec', letterSpacing: '.02em' }, o.url, .8);
  add({ top: '1400px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '14px', font: '480 24px/1 C,sans-serif', color: '#938d9b' }, o.footer || `<img src="a/dg-light.png" style="height:22px">A Dion Group product`, .95);
  sfx(o.t0 + .05, 'whoosh', .8);
  UPS.push(t => {
    if (!show(root, t >= o.t0)) return;
    root.style.opacity = u(t, o.t0, o.t0 + .35, 'out');
    parts.forEach(([e, d]) => { const q = u(t, o.t0 + d, o.t0 + d + .6, 'out5'); e.style.opacity = u(t, o.t0 + d, o.t0 + d + .35); e.style.transform = `translateY(${(1 - q) * 50}px)`; });
  });
}
// window entering / leaving helpers for Shot keyframes
const enterRect = (t, r = WR) => [[t, inset(r, -0).map((v, i) => i === 1 ? v + 70 : v)], [t + .55, r, 'out5']];

// ---------- logo opening: the product logo, big and centred, then it flies into the header pill ----------
// o = {logo: html of the big ink logo, accent, shift (seconds before the content clock starts), tag}
function opening(o) {
  const sh = o.shift || 1.2; window.SHIFTV = sh;
  const L = el('div', HDR, { position: 'absolute', left: 0, top: 0, width: '1080px', height: '1920px' });
  const glow = el('div', L, { position: 'absolute', left: '90px', top: '560px', width: '900px', height: '700px', borderRadius: '50%', background: `radial-gradient(closest-side, ${o.glow || 'rgba(123,92,240,.22)'}, rgba(252,250,248,0))` });
  const logo = el('div', L, { position: 'absolute', left: 0, top: '850px', width: '1080px', display: 'flex', justifyContent: 'center', alignItems: 'center', transformOrigin: '540px 60px' });
  logo.innerHTML = o.logo;
  const tag = el('div', L, { position: 'absolute', left: 0, top: '1010px', width: '1080px', textAlign: 'center', font: '500 24px/1 M,monospace', letterSpacing: '.22em', color: '#6a6170' });
  tag.textContent = o.tag || 'A DION GROUP PRODUCT';
  sfx(-sh, 'sting', 1);
  PRE.push(t => {
    if (!show(L, t < sh + .1)) return;
    const a = u(t, 0, .45, 'out5'), m = u(t, sh - .42, sh - .02, 'io5');
    logo.style.opacity = Math.min(u(t, 0, .3), 1 - u(t, sh - .25, sh - .02));
    // fly towards the header pill (about 190, 184) while shrinking
    logo.style.transform = `translate(${-350 * m}px, ${-726 * m}px) scale(${lerp(.84, 1, a) * lerp(1, .3, m)})`;
    logo.style.filter = `blur(${(1 - a) * 6}px)`;
    tag.style.opacity = Math.min(u(t, .3, .6), 1 - u(t, sh - .5, sh - .3)); tag.style.transform = `translateY(${(1 - u(t, .3, .7, 'out5')) * 16}px)`;
    glow.style.opacity = Math.min(u(t, 0, .5), 1 - u(t, sh - .45, sh - .1)); glow.style.transform = `scale(${lerp(.7, 1.05, u(t, 0, sh))})`;
  });
}

// ---------- the whole screen on top, a magnifier below it ----------
// o = {src, iw, ih, ctx:[x0,y0,x1,y1], t0, t1, lens: camera keys for the magnifier, color, enter:'rise'|'right', exit:'fade'|'left'|'none'}
const TOP = 500;
function screenLens(o) {
  const ctx = o.ctx || [0, 0, o.iw, o.ih], cw = ctx[2] - ctx[0], chh = ctx[3] - ctx[1];
  const Hf = Math.round(1008 * chh / cw), FR = [36, TOP, 1008, Hf];
  const ly = TOP + Hf + 58, LR = [36, ly, 1008, Math.min(o.lensH || 360, 1532 - ly)];
  const keys = (R, d) => {
    const k = [];
    if (o.enter === 'right') k.push([o.t0 + d, [1116, R[1], R[2], R[3]]], [o.t0 + d + .45, R, 'io5']);
    else k.push([o.t0 + d, inset(R, 22)], [o.t0 + d + .5, R, 'out5']);
    if (o.exit === 'left') k.push([o.t1 - .45, R], [o.t1, [-1044, R[1], R[2], R[3]], 'io5']);
    else if (o.exit !== 'none') k.push([o.t1 - .35, R], [o.t1, inset(R, -16)]);
    return k;
  };
  const slide = o.enter === 'right';
  const fa = slide ? 1 : [[o.t0, 0], [o.t0 + .3, 1], [o.t1 - .35, 1], [o.t1, o.exit === 'none' ? 1 : 0]];
  const la = [[o.t0 + (slide ? 0 : .2), slide ? 1 : 0], [o.t0 + .5, 1], [o.t1 - .35, 1], [o.t1, (o.exit === 'fade' || !o.exit) ? 0 : 1]];
  const full = new Shot({ src: o.src, iw: o.iw, ih: o.ih, t0: o.t0, t1: o.t1, radius: 22, bg: o.bg || '#fff', rect: keys(FR, 0), alpha: fa, cam: [[0, [(ctx[0] + ctx[2]) / 2, (ctx[1] + ctx[3]) / 2, cw]]] });
  const lens = new Shot({ src: o.src, iw: o.iw, ih: o.ih, t0: o.t0 + (slide ? 0 : .2), t1: o.t1, radius: 24, bg: o.bg || '#fff', rect: keys(LR, slide ? 0 : .2), alpha: la, cam: o.lens, border: o.color });
  lensLink(full, lens, o.t0 + .4, o.t1, o.color);
  return { full, lens, FR, LR, both: f => [full, lens].forEach((s, i) => f(s, i)) };
}

// ---------- a whole phone on the left, a magnifier on the right ----------
function phoneLens(o) {
  const P = [290, 1012, 1000], LR = [568, 572, 476, 880];
  const ph = new Phone({ src: o.src, iw: o.iw, ih: o.ih, t0: o.t0, t1: o.t1, sbBg: o.sbBg || '#fff', fill: o.fill || '#fff',
    pos: [[o.t0, [P[0], P[1] + 560, P[2]]], [o.t0 + .55, P, 'out5'], [o.t1 - .35, P], [o.t1, [P[0], P[1] + 420, P[2]], 'in']],
    alpha: [[o.t0, 0], [o.t0 + .3, 1], [o.t1 - .3, 1], [o.t1, 0]], scroll: o.scroll || 0 });
  const lens = new Shot({ src: o.src, iw: o.iw, ih: o.ih, t0: o.t0 + .25, t1: o.t1, radius: 30, bg: o.fill || '#fff', border: o.color,
    rect: [[o.t0 + .25, [LR[0] + 40, LR[1], LR[2], LR[3]]], [o.t0 + .75, LR, 'out5']], alpha: [[o.t0 + .25, 0], [o.t0 + .55, 1], [o.t1 - .3, 1], [o.t1, 0]], cam: o.lens });
  lensLink(ph, lens, o.t0 + .5, o.t1, o.color, 'right');
  return { ph, lens, both: f => [ph, lens].forEach((s, i) => f(s, i)) };
}

// ---------- a whole phone, large and centred (phone text is big enough; a magnifier would cut it) ----------
function phoneShow(o) {
  const P = [540, 1088, 1150];
  const ph = new Phone({ src: o.src, iw: o.iw, ih: o.ih, t0: o.t0, t1: o.t1, sbBg: o.sbBg || '#fff', fill: o.fill || '#fff', scroll: o.scroll || 0,
    pos: [[o.t0, [P[0], P[1] + 620, P[2]]], [o.t0 + .55, P, 'out5'], [o.t1 - .35, P], [o.t1, [P[0], P[1] + 460, P[2]], 'in']],
    alpha: [[o.t0, 0], [o.t0 + .3, 1], [o.t1 - .3, 1], [o.t1, 0]] });
  return { ph, lens: ph, both: f => f(ph, 1) };
}
