// Axon TMS Reel: one truck through gate, warehouse, documents and release.
const AX = '#7b5cf0';
const AXG = 'linear-gradient(90deg,#ffc9b8,#e2c8f3,#c9bdfb,#b8e6d6)';
window.DURATION = 28.4;
aurora();
header(`<img src="a/axon-white.png" style="height:34px">`, 'Axon TMS', 24.75);
const CAPO = { markBg: AXG };

// ---- 0. hook: which truck is loading? the wallboard knows ----
const MAC = [110, 900, 860, 860 * 822 / 1266];
const wb = new Shot({ src: 'a/wallboard.webp', iw: 1728, ih: 1180, t0: 0, t1: 5.55, frame: 'mac', bg: '#f3e9f0',
  rect: [[0, MAC.map((v, i) => i === 1 ? v + 80 : v)], [.5, MAC, 'out5'], [.75, MAC], [1.45, WR, 'io5'], [5.2, WR], [5.55, inset(WR, -18)]],
  frameAlpha: [[0, 1], [.8, 1], [1.3, 0]], alpha: [[0, 0], [.25, 1], [5.2, 1], [5.55, 0]],
  cam: [[0, [864, 590, 1728]], [.75, [864, 590, 1728]], [1.55, [880, 740, 880], 'io5'], [2.75, [880, 730, 880], 'lin'], [3.45, [740, 420, 1150], 'io5'], [5.55, [740, 420, 1100], 'lin']] });
caption(.05, 2.75, '', 'Which truck is<br><mark>loading right now?</mark>', CAPO);
ring(wb, [748, 616, 1014, 839], 1.6, 2.75, { color: AX, label: 'AX-2410 · LOADING · LANE 06' });
caption(2.8, 5.4, 'Axon TMS · yard management', 'One screen.<br><mark>Every desk aligned.</mark>', CAPO);
ring(wb, [612, 240, 859, 449], 3.6, 5.2, { color: AX, spot: .3, label: 'LIVE · GATE, DOCK, DOCUMENTS' });
whoosh(5.25);

// ---- 1. the driver checks in from a QR code ----
const ck = new Phone({ src: 'a/checkin.webp', iw: 760, ih: 1644, t0: 5.4, t1: 10.25, parent: maskLayer(500, 110), sbBg: '#ffd2b4', fill: '#fbeef4' });
const C0 = [540, 1215, 1300], CZ = ck.focus(380, 1071, 540, 1030, 1750);
ck.o.pos = [[5.4, [540, 1700, 1300]], [5.95, C0, 'out5'], [6.3, C0], [6.85, CZ, 'io5'], [8.9, CZ], [9.4, C0, 'io5'], [9.95, C0], [10.25, [540, 1500, 1300], 'in']];
ck.o.alpha = [[5.4, 0], [5.7, 1], [9.95, 1], [10.25, 0]];
caption(5.5, 10.1, '01 · Driver', 'Checks in from a QR code.<br><mark>No app, no login.</mark>', Object.assign({ size: 76 }, CAPO));
const TXT = { font: '400 24px I,sans-serif', color: '#1f2433', paddingLeft: '31px', boxSizing: 'border-box', borderRadius: '30px' };
tap(ck, 330, 918, 6.95, AX); typed(ck, [112, 884, 648, 953], 'Crown Distribution', TXT, 7.05, 11, 24);
tap(ck, 330, 1071, 7.95, AX); typed(ck, [112, 1036, 648, 1106], 'AX-2412', TXT, 8.05, 11, 16);
tap(ck, 330, 1223, 8.6, AX); typed(ck, [112, 1188, 648, 1257], 'K. Leon', TXT, 8.7, 11, 16);
node({ left: '130px', top: '820px', width: '820px', height: '808px', borderRadius: '34px', background: 'url(a/checkin-email.webp) -48px -30px / 916px auto no-repeat #fff', boxShadow: '0 50px 110px rgba(40,28,60,.32), 0 0 0 1px rgba(22,19,29,.06)' }, '', 9.25, 10.2, (t, e) => {
  const q = u(t, 9.25, 9.75, 'back'); e.style.opacity = Math.min(u(t, 9.25, 9.4), 1 - u(t, 9.95, 10.2)); e.style.transform = `translateY(${(1 - q) * 120}px) scale(${.85 + .15 * q})`;
});
sfx(9.3, 'ding', .9);
whoosh(10.0);

// ---- 2. gate: plate and container checked against the plan ----
const gt = new Shot({ src: 'a/gate.webp', iw: 1728, ih: 1080, t0: 10.1, t1: 13.5,
  rect: [[10.1, inset(WR, 26)], [10.6, WR, 'out5'], [13.15, WR], [13.5, inset(WR, -18)]], alpha: [[10.1, 0], [10.4, 1], [13.15, 1], [13.5, 0]],
  cam: [[10.1, [700, 420, 1300]], [10.9, [700, 430, 1300], 'lin'], [11.5, [1068, 600, 900], 'io5'], [13.5, [1068, 590, 860], 'lin']] });
caption(10.2, 13.35, '02 · Gate', 'A wrong plate is flagged<br><mark>before the truck moves.</mark>', Object.assign({ size: 74 }, CAPO));
ring(gt, [872, 519, 1263, 657], 11.55, 13.1, { color: AX, spot: .35, label: 'MISMATCH · CHECKED AGAINST THE PLAN' });
whoosh(13.2);

// ---- 3. warehouse: start loading, live timer ----
const wh = new Shot({ src: 'a/warehouse.webp', iw: 1728, ih: 1080, t0: 13.3, t1: 17.65,
  rect: [[13.3, inset(WR, 26)], [13.8, WR, 'out5'], [17.3, WR], [17.65, inset(WR, -18)]], alpha: [[13.3, 0], [13.6, 1], [17.3, 1], [17.65, 0]],
  cam: [[13.3, [700, 500, 1350]], [14.0, [700, 520, 1350], 'lin'], [14.6, [1160, 920, 860], 'io5'], [17.65, [1150, 930, 820], 'lin']] });
caption(13.4, 17.45, '03 · Warehouse', 'Called to the dock.<br><mark>Loading on a live timer.</mark>', Object.assign({ size: 78 }, CAPO));
cursor(wh, [[14.45, 1000, 760], [15.05, 1442, 961]], [15.2], 14.45, 17.0, { color: AX });
// button becomes "Finish Loading", status chip becomes LOADING, the loading cell starts counting
item(wh, [1355, 934, 1530, 989], { borderRadius: '24px', background: 'linear-gradient(90deg,#0e8fbf,#2563eb)', color: '#fff', font: '600 19.5px/1 I,sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 22px rgba(37,99,235,.35)' }, 15.32, 18, (t, e) => { e.style.opacity = u(t, 15.32, 15.45); }, 'Finish Loading');
item(wh, [1355, 934, 1530, 989], { borderRadius: '24px', background: 'rgba(0,0,0,.18)' }, 15.2, 15.36);
item(wh, [130, 949, 224, 979], { background: '#fffdfc' }, 15.45, 18);
piece(wh, 'a/wallboard.webp', [768, 637, 855, 663], 133, 951, 15.45, 18, (t, e) => { const q = u(t, 15.45, 15.8, 'back'); e.style.transform = `scale(${.6 + .4 * q})`; e.style.opacity = u(t, 15.45, 15.55); });
const tim = item(wh, [1100, 943, 1232, 985], { background: '#fffdfc', color: '#111', font: '600 23px/1 I,sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', fontVariantNumeric: 'tabular-nums' }, 15.45, 18, (t, e) => {
  const m = Math.min(46, Math.floor(u(t, 15.5, 17.3, 'lin') * 46)); e.textContent = `00:${String(m).padStart(2, '0')}`;
});
ring(wh, [1095, 938, 1237, 990], 15.6, 17.2, { color: AX, spot: .22, label: 'LIVE LOADING TIMER' });
sfx(15.45, 'pop', .8);
whoosh(17.35);

// ---- 5. the full slot: every state timestamped, then release ----
const sl = new Shot({ src: 'a/axon-fullslot.webp', iw: 1728, ih: 1600, t0: 17.45, t1: 24.95,
  rect: [[17.45, inset(WR, 26)], [17.95, WR, 'out5']], alpha: [[17.45, 0], [17.75, 1]],
  cam: [[17.45, [760, 1110, 1250]], [18.3, [760, 1110, 1250], 'lin'], [18.9, [600, 1110, 980], 'io5'], [20.3, [610, 1110, 960], 'lin'], [21.0, [864, 330, 1660], 'io5'], [23.0, [864, 335, 1600], 'lin'], [23.55, [1300, 300, 1000], 'io5'], [24.95, [1320, 300, 960], 'lin']] });
caption(17.55, 20.75, '04 · Documents', 'Docs cleared.<br><mark>CMR issued.</mark>', CAPO);
ring(sl, [374, 1089, 619, 1162], 18.95, 20.35, { color: AX, spot: .3, label: 'CMR · STAMPED & SIGNED' });
caption(20.8, 24.75, '05 · Release', 'One record.<br><mark>Every step timestamped.</mark>', CAPO);
const NX = [238, 488, 738, 988, 1238, 1490];
item(sl, [100, 352, 1630, 458], { background: 'linear-gradient(90deg,rgb(254,247,242) 0%,rgb(254,246,242) 11%,rgb(253,245,241) 22%,rgb(254,245,242) 33%,rgb(253,245,244) 44%,rgb(253,245,248) 56%,rgb(251,246,250) 67%,rgb(251,246,252) 78%,rgb(250,247,252) 100%)' }, 17.45, 26);
const TL0 = 21.25, STEP = .3;
const tl = piece(sl, 'a/axon-fullslot.webp', [100, 352, 1630, 458], 100, 352, 17.45, 26, (t, e) => {
  let x = 100; NX.forEach((nx, i) => { const t0 = TL0 + i * STEP; if (t >= t0) x = lerp(i ? NX[i - 1] + 75 : 100, nx + 75, u(t, t0, t0 + .22, 'out')); });
  if (t > TL0 + NX.length * STEP + .2) x = 1630;
  e.style.clipPath = `inset(0 ${Math.max(0, 1630 - x)}px 0 0)`;
});
NX.forEach((nx, i) => {
  const t0 = TL0 + i * STEP + .15; sfx(t0, 'pop', .55);
  item(sl, [nx - 34, 382 - 34, nx + 34, 382 + 34], { borderRadius: '50%', border: '5px solid #1fbf8f', boxSizing: 'border-box' }, t0, t0 + .5, (t, e) => { const q = u(t, t0, t0 + .5, 'out'); e.style.transform = `scale(${.6 + .9 * q})`; e.style.opacity = 1 - q; });
});
ring(sl, [96, 346, 1634, 462], 23.2, 24.6, { color: AX, spot: .2, label: 'NOT ARRIVED → EXITED · 6 STATES' });
cursor(sl, [[23.6, 1200, 520], [24.2, 1498, 267]], [24.38], 23.6, 24.9, { color: AX });
item(sl, [1390, 243, 1606, 292], { borderRadius: '26px', background: 'rgba(0,0,0,.18)' }, 24.38, 24.55);

// ---- 6. end card ----
endCard({ t0: 24.75, accent: AXG,
  logo: `<div style="display:flex;align-items:center;gap:22px;font:560 54px/1 C;letter-spacing:-.03em;color:#fff"><img src="a/axon-white.png" style="height:64px">Axon TMS</div>`,
  headline: 'One truck.<br><mark>Every desk aligned.</mark>',
  sub: 'Gate, dock, documents and release<br>in one record per load.', ctaTop: '1150px', urlTop: '1292px',
  cta: 'Book a demo →', url: 'dion-group.com/tms/axon' });
