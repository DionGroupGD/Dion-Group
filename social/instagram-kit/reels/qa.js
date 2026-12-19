// Quote Agent Reel: logo opening -> request -> matched lines -> one-click check -> draft quote.
// Every app screen is shown whole; a magnifier below it shows the part being used.
const LIME = '#D4FF3A';
window.DURATION = 26;
window.MUSIC = { root: 53, end: 21.55 };
opening({ logo: `<div style="display:flex;align-items:center;gap:34px;font:600 118px/1 C,sans-serif;letter-spacing:-.045em;color:#16131d">${QA_MARK(124, '#16131d', '#c6ef1f')}Quote Agent</div>`, glow: 'rgba(212,255,58,.30)' });
paper('#f4f4f1');
header(QA_MARK(30), 'Quote Agent', 21.6);

// ---- 0. hook: the customer's request arrives ----
caption(.05, 2.3, '', 'Still typing quotes<br><mark>by hand?</mark>', { mark: LIME });
caption(2.35, 4.65, '01 · Read', 'It reads <mark>the request.</mark>', { mark: LIME });
const LINES = [['40 × single switch flush white 10A', 'SW-1010'], ['60 × schuko socket flush white 16A', 'SO-1640'], ['500 m cable NYM 3x1.5', 'CA-3150'], ['24 × LED ceiling spot waterproof IP65', '4 options'], ['2 × flush board 3 rows', 'DB-3036']];
const card = node({ left: '44px', top: '590px', width: '992px', background: '#fff', borderRadius: '36px', boxShadow: '0 50px 110px rgba(40,28,60,.22), 0 10px 26px rgba(40,28,60,.12), 0 0 0 1px rgba(22,19,29,.07)', padding: '46px 50px 40px', boxSizing: 'border-box', transformOrigin: '50% 40%' },
  `<div style="display:flex;align-items:center;gap:12px;margin-bottom:30px">
     <span style="width:16px;height:16px;border-radius:50%;background:#ff5f57"></span><span style="width:16px;height:16px;border-radius:50%;background:#febc2e"></span><span style="width:16px;height:16px;border-radius:50%;background:#28c840"></span>
     <span style="margin-left:14px;font:600 36px/1 C;letter-spacing:-.02em">New request</span><span style="margin-left:auto;font:500 20px/1 M;color:#938d9b;letter-spacing:.1em">INBOX · 09:12</span></div>
   <div style="display:grid;grid-template-columns:150px 1fr;row-gap:16px;font:440 35px/1.25 C;letter-spacing:-.015em;margin-bottom:30px">
     <span style="font:500 20px/1.9 M;color:#938d9b;letter-spacing:.1em">FROM</span><span>Customer A, electrical contractor</span>
     <span style="font:500 20px/1.9 M;color:#938d9b;letter-spacing:.1em">SUBJECT</span><span>Prices for the hotel project, please</span></div>
   <div style="display:inline-flex;align-items:center;gap:14px;background:#f3f1ee;border-radius:16px;padding:12px 18px 12px 12px;margin-bottom:26px;font:480 31px/1 C">
     <span style="background:#1D6F42;color:#fff;font:700 17px/1 M;padding:9px 8px;border-radius:7px">XLS</span>request.xlsx</div>
   <div id="qlines" style="border-top:1px solid #ece8e4;padding-top:18px"></div>`, .12, 4.9, (t, e) => {
    const a = u(t, .12, .55, 'out5'), out = u(t, 4.15, 4.5, 'in');
    e.style.opacity = Math.min(u(t, .12, .4), 1 - u(t, 4.2, 4.5));
    e.style.transform = `translateY(${(1 - a) * 120 - out * 140}px) scale(${1 - out * .08})`;
  });
const ql = card.querySelector('#qlines');
LINES.forEach(([txt, code], i) => {
  const row = el('div', ql, { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', font: '450 30.5px/1.2 M,monospace', letterSpacing: '-.01em', color: '#2b2730' });
  row.innerHTML = `<span class="hl" style="padding:3px 6px;margin-left:-6px;border-radius:6px;background:linear-gradient(${LIME},${LIME}) no-repeat 0 0/0% 100%">${txt}</span><span class="cd" style="font:600 23px/1 M;letter-spacing:.03em;background:#16131d;color:${LIME};padding:9px 12px;border-radius:10px;white-space:nowrap">${code}</span>`;
  const hl = row.querySelector('.hl'), cd = row.querySelector('.cd'); const t0 = 2.6 + i * .3;
  sfx(t0 + .3, 'pop', .45);
  UPS.push(t => {
    hl.style.backgroundSize = `${100 * u(t, t0, t0 + .28, 'io')}% 100%`;
    const q = u(t, t0 + .25, t0 + .6, 'back'); cd.style.opacity = u(t, t0 + .25, t0 + .4); cd.style.transform = `translateX(${(1 - q) * 30}px) scale(${.7 + .3 * q})`;
  });
});
whoosh(4.25);

// ---- 1. the inbox of requests ----
const sHome = screenLens({ src: 'a/qa-home.webp', iw: 1728, ih: 1080, t0: 4.35, t1: 8.15, color: LIME,
  lens: [[0, [1398, 350, 920]], [6.2, [1398, 352, 920]], [8.15, [1400, 362, 900], 'lin']] });
caption(4.8, 8.05, '02 · Match', 'Every line matched<br>to <mark>your catalogue.</mark>', { mark: LIME });
ring(sHome.lens, [1138, 358, 1657, 404], 5.95, 7.15, { color: LIME });
cursor(sHome.lens, [[6.55, 1240, 470], [7.3, 1582, 447]], [7.48], 6.55, 8.1, { color: LIME });
sHome.both(s => item(s, [1512, 425, 1653, 470], { borderRadius: '23px', background: 'rgba(0,0,0,.16)' }, 7.48, 7.66));
whoosh(7.8);

// ---- 2. one request: ready lines vs lines that need a person ----
const sLines = screenLens({ src: 'a/qa-lines.webp', iw: 1728, ih: 1080, t0: 7.85, t1: 12.2, color: LIME,
  lens: [[0, [864, 470, 1720]], [10.45, [864, 470, 1720]], [10.95, [1520, 250, 900], 'io5'], [12.2, [1515, 255, 880], 'lin']] });
caption(8.1, 11.95, '02 · Match', 'Only the unsure lines<br><mark>wait for you.</mark>', { mark: LIME });
ring(sLines.lens, [48, 454, 1680, 534], 9.25, 10.45, { color: LIME, label: 'WHITE = READY · GREY = ONE CLICK' });
ring(sLines.lens, [1476, 160, 1690, 276], 11.0, 11.75, { color: LIME, spot: .3 });
cursor(sLines.lens, [[11.0, 1200, 360], [11.4, 1441, 322]], [11.55], 11.0, 12.15, { color: LIME });
sLines.both(s => item(s, [1373, 296, 1509, 348], { borderRadius: '26px', background: 'rgba(255,255,255,.2)' }, 11.55, 11.72));
whoosh(11.85);

// ---- 3. one line: what the customer wrote vs the best match; confirm ----
const sLine = screenLens({ src: 'a/qa-line.webp', iw: 1728, ih: 1080, t0: 11.9, t1: 16.95, color: LIME,
  lens: [[0, [545, 205, 900]], [13.35, [545, 205, 900]], [13.75, [555, 455, 900], 'io5'], [14.6, [555, 455, 900]], [15.05, [1132, 300, 900], 'io5'], [15.6, [1132, 300, 900]], [15.95, [930, 120, 900], 'io5'], [16.95, [930, 125, 880], 'lin']] });
caption(12.0, 16.75, '03 · Check', 'You check.<br><mark>One click</mark> each.', { mark: LIME });
ring(sLine.lens, [190, 168, 898, 240], 12.45, 13.4, { color: LIME, label: 'THE CUSTOMER WROTE' });
ring(sLine.lens, [196, 386, 914, 522], 13.75, 14.6, { color: LIME, label: 'BEST MATCH · YOUR CATALOGUE' });
cursor(sLine.lens, [[14.75, 900, 420], [15.2, 1132, 301]], [15.38], 14.75, 16.0, { color: LIME });
sLine.both(s => {
  item(s, [991, 273, 1274, 329], { borderRadius: '28px', background: 'rgba(0,0,0,.16)' }, 15.38, 15.55);
  // progress bar: this line turns "ready", the next line is outlined
  item(s, [640, 57, 694, 91], { background: '#0a0a0a' }, 16.05, 17);
  item(s, [648, 76, 684, 86], { background: '#fff', borderRadius: '2px' }, 16.05, 17, (t, e) => { e.style.transform = `scaleX(${u(t, 16.05, 16.25, 'out')})`; });
  item(s, [804, 57, 853, 91], { border: `2.5px solid ${LIME}`, borderRadius: '7px', boxSizing: 'border-box' }, 16.12, 17, (t, e) => { const q = u(t, 16.12, 16.45, 'back'); e.style.transform = `scale(${1.25 - .25 * q})`; e.style.opacity = q; });
});
sfx(16.07, 'pop', .8);
whoosh(16.6);

// ---- 4. the draft quote ----
const sOffer = screenLens({ src: 'a/qa-offer.webp', iw: 1728, ih: 1080, t0: 16.65, t1: 21.75, color: LIME, exit: 'none',
  lens: [[0, [290, 580, 900]], [17.9, [290, 585, 900]], [18.35, [1140, 960, 1000], 'io5'], [19.85, [1140, 960, 1000]], [20.3, [1140, 650, 1000], 'io5'], [21.75, [1140, 655, 980], 'lin']] });
caption(16.75, 21.55, '04 · Quote', 'It writes the quote.<br><mark>You send it.</mark>', { mark: LIME });
ring(sOffer.lens, [48, 478, 498, 678], 17.0, 17.9, { color: LIME, spot: .25, label: 'DRAFT QUOTE' });
ring(sOffer.lens, [696, 914, 1584, 1080], 18.45, 19.8, { color: LIME, spot: .3 });
sOffer.both(s => [0, 1, 2].forEach(i => item(s, [696, 955 + i * 42.5, 1584, 996 + i * 42.5], { background: 'rgba(212,255,58,.45)', transformOrigin: '0 50%' }, 18.6 + i * .25, 19.85, (t, e) => { e.style.transform = `scaleX(${u(t, 18.6 + i * .25, 18.9 + i * .25, 'io')})`; e.style.opacity = 1 - u(t, 19.55, 19.85); })));
chips([[20.0, 'PDF with your logo'], [20.3, 'Email ready in Outlook'], [20.6, 'File for your ERP']], 21.55, 1050);

// ---- 5. end card ----
endCard({ t0: 21.55, accent: LIME, plain: '#0e0e0f',
  logo: `<div style="display:flex;align-items:center;gap:22px;font:560 54px/1 C;letter-spacing:-.03em;color:#fff">${QA_MARK(58)}Quote Agent</div>`,
  headline: 'Every customer request,<br><mark>a ready quote.</mark>',
  sub: 'Nothing leaves without your salesperson.', cta: 'Try it with your own files →', url: 'dion-group.com/quote-agent' });
