// Axon TMS Reel: logo opening -> wallboard -> driver check-in -> gate -> warehouse -> documents and the slot timeline.
// Every screen is shown whole; a magnifier shows the part being used.
const AX = '#7b5cf0';
const AXG = 'linear-gradient(90deg,#ffc9b8,#e2c8f3,#c9bdfb,#b8e6d6)';
window.DURATION = 28.4;
window.MUSIC = { root: 57, end: 24.75 };
opening({ logo: `<div style="display:flex;align-items:center;gap:30px;font:600 118px/1 C,sans-serif;letter-spacing:-.045em;color:#16131d"><img src="a/axon-ink.png" style="height:112px">Axon TMS</div>`, glow: 'rgba(160,130,255,.30)' });
aurora();
header(`<img src="a/axon-white.png" style="height:34px">`, 'Axon TMS', 24.75);
const CAPO = { markBg: AXG };

// ---- 0. hook: which truck is loading? the wallboard knows ----
const sWall = screenLens({ src: 'a/wallboard.webp', iw: 1728, ih: 1180, t0: 0, t1: 5.55, color: AX, bg: '#f3e9f0',
  lens: [[0, [880, 728, 900]], [2.75, [880, 728, 900]], [3.35, [740, 345, 1000], 'io5'], [5.55, [740, 345, 980], 'lin']] });
caption(.05, 2.75, '', 'Which truck is<br><mark>loading right now?</mark>', CAPO);
ring(sWall.lens, [748, 616, 1014, 839], 1.2, 2.7, { color: AX, label: 'AX-2410 · LOADING · LANE 06' });
caption(2.8, 5.4, 'Axon TMS · yard management', 'One screen.<br><mark>Every desk aligned.</mark>', CAPO);
ring(sWall.lens, [612, 240, 859, 449], 3.5, 5.2, { color: AX, spot: .3, label: 'LIVE · GATE, DOCK, DOCUMENTS' });
whoosh(5.25);

// ---- 1. the driver checks in from a QR code ----
const pCk = phoneShow({ src: 'a/checkin.webp', iw: 760, ih: 1644, t0: 5.4, t1: 10.25, sbBg: '#ffd2b4', fill: '#fbeef4' });
caption(5.5, 10.1, '01 · Driver', 'Checks in from a QR code.<br><mark>No app, no login.</mark>', Object.assign({ size: 76 }, CAPO));
const TXT = { font: '400 24px I,sans-serif', color: '#1f2433', paddingLeft: '31px', boxSizing: 'border-box', borderRadius: '30px' };
tap(pCk.ph, 330, 918, 6.55, AX); typed(pCk.ph, [112, 884, 648, 953], 'Crown Distribution', TXT, 6.65, 11, 24);
tap(pCk.ph, 330, 1071, 7.6, AX); typed(pCk.ph, [112, 1036, 648, 1106], 'AX-2412', TXT, 7.7, 11, 16);
tap(pCk.ph, 330, 1223, 8.35, AX); typed(pCk.ph, [112, 1188, 648, 1257], 'K. Leon', TXT, 8.45, 11, 16);
node({ left: '130px', top: '820px', width: '820px', height: '808px', borderRadius: '34px', background: 'url(a/checkin-email.webp) -48px -30px / 916px auto no-repeat #fff', boxShadow: '0 50px 110px rgba(40,28,60,.32), 0 0 0 1px rgba(22,19,29,.06)' }, '', 9.2, 10.2, (t, e) => {
  const q = u(t, 9.2, 9.7, 'back'); e.style.opacity = Math.min(u(t, 9.2, 9.35), 1 - u(t, 9.95, 10.2)); e.style.transform = `translateY(${(1 - q) * 120}px) scale(${.85 + .15 * q})`;
});
sfx(9.25, 'ding', .9);
whoosh(10.0);

// ---- 2. gate: plate and container checked against the plan ----
const sGate = screenLens({ src: 'a/gate.webp', iw: 1728, ih: 1080, t0: 10.1, t1: 13.5, color: AX, bg: '#f3e9f0',
  lens: [[0, [1068, 590, 1000]]] });
caption(10.2, 13.35, '02 · Gate', 'A wrong plate is flagged<br><mark>before the truck moves.</mark>', Object.assign({ size: 74 }, CAPO));
ring(sGate.lens, [872, 519, 1263, 657], 11.0, 13.1, { color: AX, spot: .35, label: 'MISMATCH · CHECKED AGAINST THE PLAN' });
whoosh(13.2);

// ---- 3. warehouse: start loading, live timer ----
const sWh = screenLens({ src: 'a/warehouse.webp', iw: 1728, ih: 1080, t0: 13.3, t1: 17.65, color: AX, bg: '#f3e9f0',
  lens: [[0, [1250, 960, 1000]]] });
caption(13.4, 17.45, '03 · Warehouse', 'Called to the dock.<br><mark>Loading on a live timer.</mark>', Object.assign({ size: 78 }, CAPO));
cursor(sWh.lens, [[14.4, 1000, 860], [15.05, 1442, 961]], [15.2], 14.4, 17.0, { color: AX });
sWh.both(s => {
  // button becomes "Finish Loading", status chip becomes LOADING, the loading cell starts counting
  item(s, [1355, 934, 1530, 989], { borderRadius: '24px', background: 'linear-gradient(90deg,#0e8fbf,#2563eb)', color: '#fff', font: '600 19.5px/1 I,sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 22px rgba(37,99,235,.35)' }, 15.32, 18, (t, e) => { e.style.opacity = u(t, 15.32, 15.45); }, 'Finish Loading');
  item(s, [1355, 934, 1530, 989], { borderRadius: '24px', background: 'rgba(0,0,0,.18)' }, 15.2, 15.36);
  item(s, [130, 949, 224, 979], { background: '#fffdfc' }, 15.45, 18);
  piece(s, 'a/wallboard.webp', [768, 637, 855, 663], 133, 951, 15.45, 18, (t, e) => { const q = u(t, 15.45, 15.8, 'back'); e.style.transform = `scale(${.6 + .4 * q})`; e.style.opacity = u(t, 15.45, 15.55); });
  item(s, [1100, 943, 1232, 985], { background: '#fffdfc', color: '#111', font: '600 23px/1 I,sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', fontVariantNumeric: 'tabular-nums' }, 15.45, 18, (t, e) => {
    const m = Math.min(46, Math.floor(u(t, 15.5, 17.3, 'lin') * 46)); e.textContent = `00:${String(m).padStart(2, '0')}`;
  });
});
ring(sWh.lens, [1095, 938, 1237, 990], 15.6, 17.2, { color: AX, spot: .22, label: 'LIVE LOADING TIMER' });
sfx(15.45, 'pop', .8);
whoosh(17.35);

// ---- 4. documents, then the whole slot: every state timestamped, then release ----
const sSlot = screenLens({ src: 'a/axon-fullslot.webp', iw: 1728, ih: 1600, ctx: [0, 90, 1728, 1250], t0: 17.45, t1: 24.95, color: AX, bg: '#f3e9f0', exit: 'none',
  lens: [[0, [600, 1125, 900]], [20.35, [600, 1125, 900]], [20.9, [864, 400, 1640], 'io5'], [23.3, [864, 400, 1640]], [23.7, [1400, 290, 900], 'io5'], [24.95, [1400, 292, 880], 'lin']] });
caption(17.55, 20.75, '04 · Documents', 'Docs cleared.<br><mark>CMR issued.</mark>', CAPO);
ring(sSlot.lens, [374, 1089, 619, 1162], 18.8, 20.3, { color: AX, spot: .3, label: 'CMR · STAMPED & SIGNED' });
caption(20.8, 24.75, '05 · Release', 'One record.<br><mark>Every step timestamped.</mark>', CAPO);
const NX = [238, 488, 738, 988, 1238, 1490], TL0 = 21.25, STEP = .3;
sSlot.both(s => {
  item(s, [100, 352, 1630, 458], { background: 'linear-gradient(90deg,rgb(254,247,242) 0%,rgb(254,246,242) 11%,rgb(253,245,241) 22%,rgb(254,245,242) 33%,rgb(253,245,244) 44%,rgb(253,245,248) 56%,rgb(251,246,250) 67%,rgb(251,246,252) 78%,rgb(250,247,252) 100%)' }, 17.45, 26);
  piece(s, 'a/axon-fullslot.webp', [100, 352, 1630, 458], 100, 352, 17.45, 26, (t, e) => {
    let x = 100; NX.forEach((nx, i) => { const t0 = TL0 + i * STEP; if (t >= t0) x = lerp(i ? NX[i - 1] + 75 : 100, nx + 75, u(t, t0, t0 + .22, 'out')); });
    if (t > TL0 + NX.length * STEP + .2) x = 1630;
    e.style.clipPath = `inset(0 ${Math.max(0, 1630 - x)}px 0 0)`;
  });
  NX.forEach((nx, i) => {
    const t0 = TL0 + i * STEP + .15;
    item(s, [nx - 34, 382 - 34, nx + 34, 382 + 34], { borderRadius: '50%', border: '5px solid #1fbf8f', boxSizing: 'border-box' }, t0, t0 + .5, (t, e) => { const q = u(t, t0, t0 + .5, 'out'); e.style.transform = `scale(${.6 + .9 * q})`; e.style.opacity = 1 - q; });
  });
  item(s, [1390, 243, 1606, 292], { borderRadius: '26px', background: 'rgba(0,0,0,.18)' }, 24.38, 24.55);
});
NX.forEach((nx, i) => sfx(TL0 + i * STEP + .15, 'pop', .55));
ring(sSlot.lens, [96, 346, 1634, 462], 22.6, 23.3, { color: AX, spot: .2, label: 'NOT ARRIVED → EXITED · 6 STATES' });
cursor(sSlot.lens, [[23.75, 1150, 380], [24.2, 1498, 267]], [24.38], 23.75, 24.9, { color: AX });

// ---- 5. end card ----
endCard({ t0: 24.75, accent: AXG,
  logo: `<div style="display:flex;align-items:center;gap:22px;font:560 54px/1 C;letter-spacing:-.03em;color:#fff"><img src="a/axon-white.png" style="height:64px">Axon TMS</div>`,
  headline: 'One truck.<br><mark>Every desk aligned.</mark>',
  sub: 'Gate, dock, documents and release<br>in one record per load.', ctaTop: '1150px', urlTop: '1292px',
  cta: 'Book a demo →', url: 'dion-group.com/tms/axon' });
