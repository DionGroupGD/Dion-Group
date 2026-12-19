// Altavon Reel: logo opening -> offers fan out -> post the load -> carrier quotes on the phone -> choose -> driver link and map.
// Every screen is shown whole; a magnifier shows the part being used.
const AL = '#B9F51A';
window.DURATION = 26;
window.MUSIC = { root: 50, end: 22.3 };
opening({ logo: `<img src="a/altavon-light.svg" style="height:150px">`, glow: 'rgba(185,245,26,.30)' });
paper('#f6f6f4');
header(ALT_MARK(44, '#fff'), 'Altavon', 22.35);
const OFF = 'a/client-offers-monitor.jpg';
const silentType = (sh, i, box, txt, css, t0, cps) => typed(sh, box, txt, css, t0, 30, cps, '#fff', i === 0);

// ---- 0. hook: three real offers fan out ----
caption(.05, 2.75, 'Road freight · one load', 'One load.<br><mark>Many prices.</mark>', { mark: AL });
const CARDS = [ // inner crop of each offer card, border style, stage centre x, y, rotation, time
  [[60, 559, 411, 852], '3px solid #111', 300, 1000, -8, .3],
  [[807, 558, 1159, 852], '2px solid #e3e3e3', 780, 1000, 8, .7],
  [[433, 558, 785, 852], '2px solid #e3e3e3', 540, 940, 0, 1.1],
];
CARDS.forEach(([b, border, x, y, rot, t0]) => {
  const w = b[2] - b[0], h = b[3] - b[1], k = 1.24;
  node({ left: (x - w * k / 2) + 'px', top: (y - h * k / 2) + 'px', width: w * k + 'px', height: h * k + 'px', borderRadius: '28px', border, background: `#fff url(${OFF}) ${-b[0] * k}px ${-b[1] * k}px / ${2400 * k}px auto no-repeat`, boxShadow: '0 40px 90px rgba(20,20,20,.20), 0 10px 24px rgba(20,20,20,.10)', boxSizing: 'content-box' }, '', t0, 3.0, (t, e) => {
    const q = u(t, t0, t0 + .5, 'back'), out = u(t, 2.55, 2.95, 'in');
    e.style.opacity = Math.min(u(t, t0, t0 + .15), 1 - out);
    e.style.transform = `translateY(${(1 - q) * 160 - out * 120}px) rotate(${rot * q}deg) scale(${.7 + .3 * q})`;
  });
  sfx(t0 + .1, 'ding', .8);
});
whoosh(2.6);

// ---- 1. post the load once ----
const sNew = screenLens({ src: 'a/client-new-laptop.jpg', iw: 2160, ih: 1346, t0: 2.85, t1: 7.65, color: AL,
  lens: [[0, [435, 585, 900]], [5.45, [435, 585, 900]], [5.85, [1225, 585, 900], 'io5'], [6.6, [1225, 585, 900]], [7.0, [1870, 800, 900], 'io5'], [7.65, [1870, 800, 880], 'lin']] });
caption(3.0, 7.45, '01 · Request', 'Post the load <mark>once.</mark>', { mark: AL });
cursor(sNew.lens, [[4.2, 640, 520], [4.65, 330, 586], [5.45, 330, 600], [5.95, 1120, 586], [6.65, 1140, 600], [7.1, 1870, 804]], [4.72, 6.0, 7.22], 4.2, 7.6, { color: AL });
const CITY = { font: '400 27px I,sans-serif', color: '#111', paddingLeft: '26px', boxSizing: 'border-box' };
sNew.both((s, i) => {
  silentType(s, i, [102, 555, 768, 617], 'Λάρισα', CITY, 4.8, 11);
  silentType(s, i, [893, 555, 1557, 617], 'Μόναχο', CITY, 6.08, 11);
  item(s, [1634, 772, 2106, 837], { borderRadius: '33px', background: 'rgba(0,0,0,.14)' }, 7.22, 7.4);
});
whoosh(7.35);

// ---- 2. carriers quote from their phone ----
const pCar = phoneShow({ src: 'a/carrier-quote-phone.jpg', iw: 1100, ih: 2060, t0: 7.4, t1: 11.45 });
caption(7.5, 11.3, '02 · Offers', 'Carriers quote<br>from <mark>their phone.</mark>', { mark: AL });
ring(pCar.lens, [290, 786, 552, 856], 8.6, 9.7, { color: AL, spot: .3, label: 'SEALED · NOBODY SEES THE OTHERS', minY: 470 });
tap(pCar.lens, 300, 1383, 10.5, AL);
pCar.both((s, i) => silentType(s, i, [40, 1313, 1060, 1452], '1290', { font: '400 62px M,monospace', color: '#16131d', paddingLeft: '32px', boxSizing: 'border-box' }, 10.6, 9));
whoosh(11.2);

// ---- 3. offers arrive, ranked; award ----
const sOff = screenLens({ src: OFF, iw: 2400, ih: 1300, t0: 11.25, t1: 17.65, color: AL,
  lens: [[0, [610, 790, 1150]], [13.6, [610, 790, 1150]], [14.05, [600, 455, 1150], 'io5'], [15.5, [600, 455, 1150]], [15.9, [2120, 520, 1000], 'io5'], [17.65, [2120, 520, 980], 'lin']] });
caption(11.35, 13.95, '03 · Choose', 'Offers arrive.<br><mark>You choose.</mark>', { mark: AL });
caption(14.0, 17.45, '03 · Choose', 'Not just the cheapest.<br><mark>The best fit.</mark>', { mark: AL });
const ARR = [[60, '1 offer', 11.95], [433, '2 offers', 12.55], [807, '3 offers', 13.15]];
sOff.both(s => {
  item(s, [50, 548, 1178, 1300], { background: '#fff' }, 11.25, 18);   // empty before the offers arrive
  const ban = item(s, [76, 426, 1900, 524], { background: '#0a0a0a', color: '#fff', font: '400 37px/1 I,sans-serif', letterSpacing: '-.02em', display: 'flex', alignItems: 'center' }, 11.25, 18);
  UPS.push(t => {
    if (t < 11.25 || t > 18) return;
    let n = -1; ARR.forEach((a, i) => { if (t >= a[2]) n = i; });
    ban.innerHTML = n < 0 ? 'Waiting for offers<span style="opacity:.6">…</span>' : `Received <span style="background:${AL};color:#111;padding:0 6px;margin:0 6px;border-radius:4px">${ARR[n][1]}</span> so far<span style="opacity:.6">…</span>`;
    ban.style.opacity = 1 - u(t, 13.6, 13.9);
  });
  ARR.forEach(([x, , t0]) => {
    const b = [x - 8, 550, x + 359, 1300];
    piece(s, OFF, b, b[0], b[1], t0, 18, (t, e) => { const q = u(t, t0, t0 + .5, 'back'); e.style.opacity = u(t, t0, t0 + .18); e.style.transform = `translateY(${(1 - q) * 70}px) scale(${.92 + .08 * q})`; });
  });
  item(s, [1932, 428, 2306, 492], { borderRadius: '32px', background: 'rgba(0,0,0,.15)' }, 16.9, 17.08);
});
ARR.forEach(([, , t0]) => sfx(t0 + .05, 'ding', .9));
ring(sOff.lens, [782, 428, 1114, 486], 14.2, 15.4, { color: AL, label: 'SUGGESTED · COVERS ALL YOU ASKED' });
ring(sOff.lens, [1920, 572, 2346, 690], 15.95, 16.75, { color: AL, spot: .3, label: 'THE REASON, IN WRITING' });
cursor(sOff.lens, [[15.95, 1700, 640], [16.75, 2119, 462]], [16.9], 15.95, 17.6, { color: AL });
whoosh(17.3);

// ---- 4a. the driver gets one link ----
const pDrv = phoneShow({ src: 'a/driver-phone.jpg', iw: 1100, ih: 2060, t0: 17.4, t1: 19.9 });
caption(17.5, 22.2, '04 · Track', 'The driver gets one link.<br><mark>You see the truck.</mark>', { mark: AL, size: 74 });
ring(pDrv.lens, [62, 1090, 1040, 1380], 18.1, 19.0, { color: AL, spot: .3 });
tap(pDrv.lens, 952, 1919, 19.4, AL);
pDrv.both(s => item(s, [880, 1878, 1024, 1960], { borderRadius: '40px', background: 'rgba(255,255,255,.25)' }, 19.4, 19.6));
whoosh(19.7);

// ---- 4b. the client sees the truck ----
const sRoad = screenLens({ src: 'a/client-road-laptop.jpg', iw: 2160, ih: 1346, t0: 19.75, t1: 22.45, color: AL, exit: 'none',
  lens: [[0, [560, 455, 1150]], [20.9, [560, 455, 1150]], [21.3, [886, 760, 900], 'io5'], [22.45, [886, 760, 880], 'lin']] });
ring(sRoad.lens, [790, 440, 958, 486], 20.2, 20.95, { color: AL, label: 'LIVE POSITION' });
sRoad.both(s => item(s, [886 - 60, 729 - 60, 886 + 60, 729 + 60], { borderRadius: '50%', border: `6px solid ${AL}`, boxSizing: 'border-box' }, 21.3, 23, (t, e) => {
  const q = ((t - 21.3) % 1) / 1; e.style.transform = `scale(${.2 + .9 * q})`; e.style.opacity = 1 - q;
}));

// ---- 5. end card ----
endCard({ t0: 22.3, accent: AL, plain: '#0e0e0f',
  logo: `<img src="a/altavon-white.svg" style="height:78px">`,
  headline: 'One load. Many prices.<br><mark>One decision.</mark>',
  sub: 'Free for 3 months · No card<br>You pay the carrier directly', ctaTop: '1150px', urlTop: '1292px',
  cta: 'Ask for the pilot →', url: 'dion-group.com/altavon' });
