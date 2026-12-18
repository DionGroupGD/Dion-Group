// Altavon Reel: offers arrive -> post the load -> carriers quote on the phone -> choose -> track.
const AL = '#B9F51A';
window.DURATION = 25.4;
aurora();
header(ALT_MARK(44, '#fff'), 'Altavon', 21.75);
const OFF = 'a/client-offers-monitor.jpg';

// ---- 0. hook: three real offers fan out ----
caption(.05, 2.75, 'Road freight · one load', 'One load.<br><mark>Many prices.</mark>', { mark: AL });
const CARDS = [ // inner crop of each offer card, border style, stage centre x, y, rotation, time
  [[60, 559, 411, 852], '3px solid #111', 300, 1020, -8, .55],
  [[807, 558, 1159, 852], '2px solid #e3e3e3', 780, 1020, 8, .95],
  [[433, 558, 785, 852], '2px solid #e3e3e3', 540, 960, 0, 1.35],
];
CARDS.forEach(([b, border, x, y, rot, t0]) => {
  const w = b[2] - b[0], h = b[3] - b[1], k = 1.24;
  const c = node({ left: (x - w * k / 2) + 'px', top: (y - h * k / 2) + 'px', width: w * k + 'px', height: h * k + 'px', borderRadius: '28px', border, background: `#fff url(${OFF}) ${-b[0] * k}px ${-b[1] * k}px / ${2400 * k}px auto no-repeat`, boxShadow: '0 40px 90px rgba(40,28,60,.25), 0 10px 24px rgba(40,28,60,.12)', boxSizing: 'content-box' }, '', t0, 3.0, (t, e) => {
    const q = u(t, t0, t0 + .5, 'back'), out = u(t, 2.55, 2.95, 'in');
    e.style.opacity = Math.min(u(t, t0, t0 + .15), 1 - out);
    e.style.transform = `translateY(${(1 - q) * 160 - out * 120}px) rotate(${rot * q}deg) scale(${.7 + .3 * q})`;
  });
  sfx(t0 + .1, 'ding', .8);
});
whoosh(2.6);

// ---- 1. post the load once ----
const MAC = [110, 860, 860, 860 * 822 / 1266];
const nl = new Shot({ src: 'a/client-new-laptop.jpg', iw: 2160, ih: 1346, t0: 2.85, t1: 7.65, frame: 'mac',
  rect: [[2.85, MAC.map((v, i) => i === 1 ? v + 90 : v)], [3.35, MAC, 'out5'], [3.55, MAC], [4.2, WR, 'io5']],
  frameAlpha: [[2.85, 1], [3.6, 1], [4.1, 0]], alpha: [[2.85, 0], [3.15, 1], [7.35, 1], [7.65, 0]],
  cam: [[2.85, [1080, 673, 2160]], [3.55, [1080, 673, 2160]], [4.3, [470, 620, 1000], 'io5'], [5.45, [470, 630, 1000], 'lin'], [5.85, [1230, 630, 1000], 'io5'], [6.6, [1240, 640, 1000], 'lin'], [7.05, [1700, 720, 1150], 'io5'], [7.65, [1720, 730, 1120], 'lin']] });
caption(3.0, 7.45, '01 · Request', 'Post the load <mark>once.</mark>', { mark: AL });
const CUR1 = cursor(nl, [[4.25, 700, 900], [4.65, 330, 586], [5.6, 360, 600], [5.95, 1120, 586], [6.75, 1140, 610], [7.1, 1870, 804]], [4.72, 6.0, 7.22], 4.25, 7.6, { color: AL });
typed(nl, [102, 555, 768, 617], 'Λάρισα', { font: '400 27px I,sans-serif', color: '#111', paddingLeft: '26px', boxSizing: 'border-box' }, 4.8, 8, 11);
typed(nl, [893, 555, 1557, 617], 'Μόναχο', { font: '400 27px I,sans-serif', color: '#111', paddingLeft: '26px', boxSizing: 'border-box' }, 6.08, 8, 11);
item(nl, [1634, 772, 2106, 837], { borderRadius: '33px', background: 'rgba(0,0,0,.14)' }, 7.22, 7.4);
whoosh(7.35);

// ---- 2. carriers quote from their phone ----
const ph = new Phone({ src: 'a/carrier-quote-phone.jpg', iw: 1100, ih: 2060, t0: 7.4, t1: 11.45, parent: maskLayer(500, 110) });
const P0 = [540, 1215, 1300];
const PZ1 = ph.focus(420, 820, 540, 1000, 2050), PZ2 = ph.focus(560, 1383, 540, 1060, 2050);
ph.o.pos = [[7.4, [540, 1700, 1300]], [7.95, P0, 'out5'], [8.45, P0], [9.15, PZ1, 'io5'], [9.75, PZ1], [10.35, PZ2, 'io5'], [11.1, PZ2], [11.45, [PZ2[0], PZ2[1] + 500, PZ2[2]], 'in']];
ph.o.alpha = [[7.4, 0], [7.7, 1], [11.15, 1], [11.45, 0]];
caption(7.5, 11.3, '02 · Offers', 'Carriers quote<br>from <mark>their phone.</mark>', { mark: AL });
ring(ph, [290, 786, 552, 856], 9.2, 10.15, { color: AL, spot: 0 });
tap(ph, 300, 1383, 10.5, AL);
typed(ph, [40, 1313, 1060, 1452], '1290', { font: '400 62px M,monospace', color: '#16131d', paddingLeft: '32px', boxSizing: 'border-box' }, 10.6, 12, 9);
whoosh(11.2);

// ---- 3. offers arrive, ranked; award ----
const of = new Shot({ src: OFF, iw: 2400, ih: 1300, t0: 11.25, t1: 17.65,
  rect: [[11.25, inset(WR, 26)], [11.75, WR, 'out5'], [17.3, WR], [17.65, inset(WR, -18)]],
  alpha: [[11.25, 0], [11.55, 1], [17.3, 1], [17.65, 0]],
  cam: [[11.25, [610, 860, 1180]], [13.55, [610, 840, 1180], 'lin'], [14.2, [640, 560, 1250], 'io5'], [15.2, [660, 560, 1230], 'lin'], [15.8, [2080, 600, 1000], 'io5'], [17.65, [2090, 600, 980], 'lin']] });
caption(11.35, 13.95, '03 · Choose', 'Offers arrive.<br><mark>You choose.</mark>', { mark: AL });
caption(14.0, 17.45, '03 · Choose', 'Not just the cheapest.<br><mark>The best fit.</mark>', { mark: AL });
// before the offers arrive: empty cards area and a waiting banner
item(of, [50, 548, 1178, 1300], { background: '#fff' }, 11.25, 18);
const ban = item(of, [76, 426, 1900, 524], { background: '#0a0a0a', color: '#fff', font: '400 37px/1 I,sans-serif', letterSpacing: '-.02em', display: 'flex', alignItems: 'center', paddingLeft: '0' }, 11.25, 18);
const ARR = [[60, '1 offer', 11.95], [433, '2 offers', 12.55], [807, '3 offers', 13.15]];
UPS.push(t => {
  if (t < 11.25 || t > 18) return;
  let n = -1; ARR.forEach((a, i) => { if (t >= a[2]) n = i; });
  ban.innerHTML = n < 0 ? 'Waiting for offers<span style="opacity:.6">…</span>' : `Received <span style="background:${AL};color:#111;padding:0 6px;margin:0 6px;border-radius:4px">${ARR[n][1]}</span> so far<span style="opacity:.6">…</span>`;
  ban.style.opacity = 1 - u(t, 13.6, 13.9);
});
ARR.forEach(([x, , t0], i) => {
  const b = [x - 8, 550, x + 359, 1300];
  piece(of, OFF, b, b[0], b[1], t0, 18, (t, e) => { const q = u(t, t0, t0 + .5, 'back'); e.style.opacity = u(t, t0, t0 + .18); e.style.transform = `translateY(${(1 - q) * 70}px) scale(${.92 + .08 * q})`; });
  sfx(t0 + .05, 'ding', .9);
});
ring(of, [782, 428, 1114, 486], 14.25, 15.45, { color: AL, label: 'SUGGESTED · COVERS ALL YOU ASKED' });
ring(of, [1920, 572, 2346, 826], 15.95, 16.75, { color: AL, spot: .3, label: 'THE REASON, IN WRITING' });
cursor(of, [[15.95, 1700, 1000], [16.75, 2119, 462]], [16.9], 15.95, 17.6, { color: AL });
item(of, [1932, 428, 2306, 492], { borderRadius: '32px', background: 'rgba(0,0,0,.15)' }, 16.9, 17.08);
whoosh(17.3);

// ---- 4. the driver gets one link; the client sees the truck ----
const rd = new Shot({ src: 'a/client-road-laptop.jpg', iw: 2160, ih: 1346, t0: 17.4, t1: 21.85,
  rect: [[17.4, inset(WR, 26)], [17.9, WR, 'out5']], alpha: [[17.4, 0], [17.7, 1]],
  cam: [[17.4, [700, 600, 1250]], [18.3, [720, 620, 1250], 'lin'], [19.1, [880, 800, 1000], 'io5'], [21.85, [886, 780, 900], 'lin']] });
caption(17.5, 21.7, '04 · Track', 'The driver gets one link.<br><mark>You see the truck.</mark>', { mark: AL, size: 74 });
const dp = new Phone({ src: 'a/driver-phone.jpg', iw: 1100, ih: 2060, t0: 18.3, t1: 21.85, sbBg: '#fff',
  pos: [[18.3, [1500, 1350, 1000]], [18.85, [800, 1350, 1000], 'out5']], alpha: [[18.3, 0], [18.5, 1]],
  scroll: [[18.9, 0], [19.6, 760, 'io5']] });
tap(dp, 952, 1919, 20.0, AL);
item(dp, [880, 1878, 1024, 1960], { borderRadius: '40px', background: 'rgba(255,255,255,.25)' }, 20.0, 20.2);
// live position pulse on the map
item(rd, [886 - 60, 729 - 60, 886 + 60, 729 + 60], { borderRadius: '50%', border: `6px solid ${AL}`, boxSizing: 'border-box' }, 20.1, 22, (t, e) => {
  const q = ((t - 20.1) % 1) / 1; e.style.transform = `scale(${.2 + .9 * q})`; e.style.opacity = 1 - q;
});
ring(rd, [60, 662, 252, 760], 20.35, 21.6, { color: AL, spot: .25, label: 'LIVE, FROM THE DRIVER’S PHONE' });

// ---- 5. end card ----
endCard({ t0: 21.7, accent: AL,
  logo: `<img src="a/altavon-white.svg" style="height:78px">`,
  headline: 'One load. Many prices.<br><mark>One decision.</mark>',
  sub: 'Free for 3 months · No card<br>You pay the carrier directly', ctaTop: '1150px', urlTop: '1292px',
  cta: 'Ask for the pilot →', url: 'dion-group.com/altavon' });
