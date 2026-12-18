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
  UPS.push(t => {
    const a = Math.min(u(t, 0, .4, 'out'), 1 - u(t, t1 - .3, t1));
    [h, tag].forEach(e => { e.style.opacity = a; });
    h.style.transform = `translateY(${(1 - u(t, 0, .5, 'out5')) * -30}px)`;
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
  root.innerHTML = `<div style="position:absolute;inset:0;background:radial-gradient(62% 40% at 0% 0%,rgba(255,150,120,.27),transparent 80%),radial-gradient(58% 36% at 72% 0%,rgba(165,135,255,.30),transparent 80%),radial-gradient(64% 52% at 100% 100%,rgba(120,215,200,.20),transparent 80%)"></div>`;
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
