// Dion Group intro Reel: we build software, our own and yours -> three products working -> what we build -> start a project.
const DGG = 'linear-gradient(90deg,#f5bbbb 0%,#e6bbe5 30%,#c0b2f7 55%,#abd1d8 80%,#a2dfcb 100%)';
const QL = '#D4FF3A', AL = '#B9F51A', AX = '#7b5cf0';
const OFF = 'a/client-offers-monitor.jpg';
window.DURATION = 21;
window.MUSIC = { root: 53, end: 16.55 };
opening({ logo: `<div style="display:flex;align-items:center;gap:30px;font:600 118px/1 C,sans-serif;letter-spacing:-.045em;color:#16131d"><img src="a/dg-dark.png" style="height:96px">Dion Group</div>`, tag: 'SOFTWARE · AI · WEBSITES', glow: 'rgba(192,178,247,.40)' });
aurora();
header(`<img src="a/dg-light.png" style="height:24px">`, 'Dion Group', 16.65);
const CAPO = { markBg: DGG };
const right = [1116, 560, 1008, 930], left = [-1044, 560, 1008, 930];
// small dark product pill riding on a window's top-left corner
function winPill(shot, html, t0, t1) {  // pill on the whole-screen panel's lower-left corner
  node({ height: '58px', padding: '0 22px 0 16px', borderRadius: '29px', background: '#16131d', color: '#fff', display: 'flex', alignItems: 'center', gap: '12px', font: '560 26px/1 C,sans-serif', letterSpacing: '-.02em', boxShadow: '0 10px 26px rgba(22,19,29,.3)' },
    html, t0, t1, (t, e) => { const r = shot.rect(t); const q = u(t, t0 + .25, t0 + .6, 'back'); e.style.left = (r[0] + 22) + 'px'; e.style.top = (r[1] + r[3] - 80) + 'px'; e.style.opacity = Math.min(u(t, t0 + .25, t0 + .4), tr(t, shot.o.alpha)); e.style.transform = `scale(${.7 + .3 * q})`; }, FX);
}

// ---- 0. hook: three of our own apps land in a stack ----
caption(.05, 2.55, '', 'We build software.<br><mark>Our own, and yours.</mark>', CAPO);
const STACK = [
  ['a/wallboard.webp', 1728, 1180, '0 0', -7, 455, 900, .12, `<img src="a/axon-white.png" style="height:22px">Axon TMS`],
  ['a/qa-home.webp', 1728, 1080, '0 0', 5, 620, 1040, .38, `${QA_MARK(22)}Quote Agent`],
  [OFF, 2400, 1300, '0 0', -2, 520, 1185, .64, `${ALT_MARK(34, '#fff')}Altavon`],
];
STACK.forEach(([src, iw, ih, pos, rot, x, y, t0, pill]) => {
  const w = 700, h = Math.round(700 * ih / iw);
  const c = node({ left: (x - w / 2) + 'px', top: (y - h / 2) + 'px', width: w + 'px', height: h + 'px', borderRadius: '24px', overflow: 'hidden', background: `#fff url(${src}) ${pos} / ${w}px auto no-repeat`, boxShadow: '0 40px 90px rgba(40,28,60,.26), 0 10px 24px rgba(40,28,60,.12), 0 0 0 1px rgba(22,19,29,.08)' },
    `<div style="position:absolute;left:16px;bottom:16px;height:46px;padding:0 18px 0 12px;border-radius:23px;background:#16131d;color:#fff;display:flex;align-items:center;gap:10px;font:560 21px/1 C,sans-serif;letter-spacing:-.02em">${pill}</div>`, t0, 2.9, (t, e) => {
      const q = u(t, t0, t0 + .5, 'back'), out = u(t, 2.35, 2.85, 'in');
      e.style.opacity = Math.min(u(t, t0, t0 + .15), 1 - out);
      e.style.transform = `translate(${out * (x < 540 ? -380 : 380)}px, ${(1 - q) * 180}px) rotate(${rot * q}deg) scale(${.72 + .28 * q})`;
    });
  sfx(t0 + .08, 'pop', .8);
});
whoosh(2.4);

// ---- 1. Axon TMS ----
const sWb = screenLens({ src: 'a/wallboard.webp', iw: 1728, ih: 1180, t0: 2.5, t1: 6.2, color: AX, bg: '#f3e9f0', enter: 'right', exit: 'left',
  lens: [[0, [880, 728, 900]]] });
caption(2.6, 5.95, 'Our own · Truck yards · Live', 'Axon TMS.<br><mark>From gate to dock.</mark>', CAPO);
ring(sWb.lens, [748, 616, 1014, 839], 3.9, 5.6, { color: AX, label: 'AX-2410 · LOADING · LANE 06' });
winPill(sWb.full, `<img src="a/axon-white.png" style="height:26px">Axon TMS`, 2.5, 6.2);
whoosh(5.75);

// ---- 2. Quote Agent ----
const sQl = screenLens({ src: 'a/qa-line.webp', iw: 1728, ih: 1080, t0: 5.75, t1: 9.5, color: QL, enter: 'right', exit: 'left',
  lens: [[0, [545, 205, 900]], [7.3, [545, 205, 900]], [7.7, [555, 455, 900], 'io5']] });
caption(5.95, 9.25, 'Our own · Sales offers · Ready to use', 'Quote Agent.<br><mark>From request to quote.</mark>', CAPO);
ring(sQl.lens, [190, 168, 898, 240], 6.35, 7.25, { color: QL, label: 'THE CUSTOMER WROTE' });
ring(sQl.lens, [196, 386, 914, 522], 7.75, 8.95, { color: QL, label: 'BEST MATCH · YOUR CATALOGUE' });
winPill(sQl.full, `${QA_MARK(26)}Quote Agent`, 5.75, 9.5);
whoosh(9.05);

// ---- 3. Altavon ----
const sOf = screenLens({ src: OFF, iw: 2400, ih: 1300, t0: 9.05, t1: 12.85, color: AL, enter: 'right', exit: 'fade',
  lens: [[0, [610, 790, 1150]], [10.75, [610, 790, 1150]], [11.15, [600, 455, 1150], 'io5']] });
caption(9.25, 12.6, 'Our own · Road freight · Ready to use', 'Altavon.<br><mark>One load. Many prices.</mark>', CAPO);
const ARR = [[60, '1 offer', 9.7], [433, '2 offers', 10.0], [807, '3 offers', 10.3]];
sOf.both(s => {
  item(s, [50, 548, 1178, 1300], { background: '#fff' }, 9.05, 13);
  const ban = item(s, [76, 426, 1900, 524], { background: '#0a0a0a', color: '#fff', font: '400 37px/1 I,sans-serif', letterSpacing: '-.02em', display: 'flex', alignItems: 'center' }, 9.05, 13);
  UPS.push(t => {
    if (t < 9.05 || t > 13) return;
    let n = -1; ARR.forEach((a, i) => { if (t >= a[2]) n = i; });
    ban.innerHTML = n < 0 ? 'Waiting for offers<span style="opacity:.6">…</span>' : `Received <span style="background:${AL};color:#111;padding:0 6px;margin:0 6px;border-radius:4px">${ARR[n][1]}</span> so far<span style="opacity:.6">…</span>`;
    ban.style.opacity = 1 - u(t, 10.75, 11.0);
  });
  ARR.forEach(([x, , t0]) => {
    const b = [x - 8, 550, x + 359, 1300];
    piece(s, OFF, b, b[0], b[1], t0, 13, (t, e) => { const q = u(t, t0, t0 + .45, 'back'); e.style.opacity = u(t, t0, t0 + .15); e.style.transform = `translateY(${(1 - q) * 70}px) scale(${.92 + .08 * q})`; });
  });
});
ARR.forEach(([, , t0]) => sfx(t0 + .05, 'ding', .8));
ring(sOf.lens, [782, 428, 1114, 486], 11.25, 12.35, { color: AL, label: 'SUGGESTED · COVERS ALL YOU ASKED' });
winPill(sOf.full, `${ALT_MARK(38, '#fff')}Altavon`, 9.05, 12.85);
whoosh(12.45);

// ---- 4. and yours: what we build for clients ----
caption(12.65, 16.5, 'And yours · What we build', 'Software, websites and AI<br><mark>we build for you.</mark>', Object.assign({ size: 74 }, CAPO));
const SERV = [['AI agents & chatbots', '#c0b2f7'], ['Websites & online shops', '#ffb59e'], ['Apps & customer portals', '#a2dfcb'], ['Booking systems', '#f5bbbb'], ['Product configurators', '#abd1d8']];
SERV.forEach(([txt, col], i) => {
  const t0 = 12.9 + i * .22;
  node({ left: '64px', top: (590 + i * 150) + 'px', width: '952px', height: '124px', boxSizing: 'border-box', padding: '0 40px', borderRadius: '30px', background: 'rgba(255,255,255,.86)', boxShadow: '0 24px 60px rgba(40,28,60,.12), 0 0 0 1px rgba(22,19,29,.06)', display: 'flex', alignItems: 'center', gap: '28px', font: '520 50px/1 C,sans-serif', letterSpacing: '-.035em' },
    `<span style="flex:none;width:58px;height:58px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center;font:700 30px/1 C;color:#16131d">✓</span>${txt}`, t0, 16.5, (t, e) => {
      const q = u(t, t0, t0 + .5, 'out5'), out = u(t, 16.2, 16.5);
      e.style.opacity = Math.min(u(t, t0, t0 + .25), 1 - out); e.style.transform = `translateX(${(1 - q) * 120}px)`;
    });
  sfx(t0 + .05, 'pop', .55);
});

// ---- 5. end card ----
endCard({ t0: 16.55, accent: DGG, hlTop: 720, hlSize: 96,
  logo: `<div style="display:flex;align-items:center;gap:20px;font:560 54px/1 C;letter-spacing:-.03em;color:#fff"><img src="a/dg-light.png" style="height:46px">Dion Group</div>`,
  headline: 'What would you like<br><mark>to build?</mark>',
  sub: 'A short call, a clear proposal,<br>and a team that stays.', subTop: '985px', ctaTop: '1145px', urlTop: '1287px',
  cta: 'Start a project →', url: 'dion-group.com',
  footer: 'English · Deutsch · Ελληνικά' });
