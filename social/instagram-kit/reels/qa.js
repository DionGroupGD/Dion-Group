// Quote Agent Reel: request -> matched lines -> one-click check -> draft quote.
const LIME = '#D4FF3A';
window.DURATION = 26;
aurora();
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

// ---- 1. the inbox of requests, inside a MacBook, then into the screen ----
const MAC = [110, 860, 860, 860 * 822 / 1266];
const home = new Shot({ src: 'a/qa-home.webp', iw: 1728, ih: 1080, t0: 4.3, t1: 8.15, frame: 'mac',
  rect: [[4.35, MAC.map((v, i) => i === 1 ? v + 90 : v)], [4.85, MAC, 'out5'], [5.1, MAC], [5.8, WR, 'io5']],
  frameAlpha: [[4.3, 1], [5.15, 1], [5.65, 0]], alpha: [[4.35, 0], [4.65, 1], [7.85, 1], [8.15, 0]],
  cam: [[4.3, [864, 540, 1728]], [5.05, [864, 540, 1728]], [5.85, [1398, 360, 820], 'io5'], [8.15, [1390, 390, 760], 'lin']] });
caption(4.8, 8.05, '02 · Match', 'Every line matched<br>to <mark>your catalogue.</mark>', { mark: LIME });
ring(home, [1138, 358, 1657, 404], 5.95, 7.15, { color: LIME, label: '' });
cursor(home, [[6.55, 1240, 700], [7.3, 1582, 447]], [7.48], 6.55, 8.1, { color: LIME });
item(home, [1512, 425, 1653, 470], { borderRadius: '23px', background: 'rgba(0,0,0,.16)' }, 7.48, 7.66);
whoosh(7.8);

// ---- 2. one request: ready lines vs lines that need a person ----
const lines = new Shot({ src: 'a/qa-lines.webp', iw: 1728, ih: 1080, t0: 7.85, t1: 12.2, clampY: false,
  rect: [[7.85, inset(WR, 26)], [8.35, WR, 'out5'], [11.85, WR], [12.2, inset(WR, -18)]],
  alpha: [[7.85, 0], [8.15, 1], [11.85, 1], [12.2, 0]],
  cam: [[7.85, [560, 290, 1150]], [8.6, [560, 290, 1150]], [9.3, [864, 296, 1700], 'io5'], [10.3, [864, 300, 1700]], [10.9, [1500, 250, 760], 'io5'], [12.2, [1480, 262, 740], 'lin']] });
caption(8.1, 11.95, '02 · Match', 'Only the unsure lines<br><mark>wait for you.</mark>', { mark: LIME });
ring(lines, [48, 454, 1680, 534], 9.25, 10.45, { color: LIME });
ring(lines, [1476, 160, 1690, 276], 10.95, 11.75, { color: LIME, spot: .3 });
cursor(lines, [[10.95, 1200, 560], [11.4, 1441, 322]], [11.55], 10.95, 12.15, { color: LIME });
item(lines, [1373, 296, 1509, 348], { borderRadius: '26px', background: 'rgba(255,255,255,.2)' }, 11.55, 11.72);
whoosh(11.85);

// ---- 3. one line: what the customer wrote vs the best match; confirm ----
const line = new Shot({ src: 'a/qa-line.webp', iw: 1728, ih: 1080, t0: 11.9, t1: 16.95,
  rect: [[11.9, inset(WR, 26)], [12.4, WR, 'out5'], [16.6, WR], [16.95, inset(WR, -18)]],
  alpha: [[11.9, 0], [12.2, 1], [16.6, 1], [16.95, 0]],
  cam: [[11.9, [545, 300, 860]], [13.2, [545, 330, 860], 'lin'], [13.6, [545, 420, 860]], [14.55, [545, 430, 860], 'lin'], [15.1, [1140, 330, 900], 'io5'], [15.5, [1140, 330, 900]], [15.95, [930, 160, 980], 'io5'], [16.95, [930, 170, 960], 'lin']] });
caption(12.0, 16.75, '03 · Check', 'You check.<br><mark>One click</mark> each.', { mark: LIME });
ring(line, [190, 168, 898, 240], 12.45, 13.55, { color: LIME, label: 'THE CUSTOMER WROTE' });
ring(line, [196, 386, 914, 522], 13.6, 14.75, { color: LIME, label: 'BEST MATCH · YOUR CATALOGUE' });
cursor(line, [[14.55, 760, 640], [15.2, 1132, 301]], [15.38], 14.55, 16.0, { color: LIME });
item(line, [991, 273, 1274, 329], { borderRadius: '28px', background: 'rgba(0,0,0,.16)' }, 15.38, 15.55);
// progress bar: this line turns "ready", the next line is outlined
item(line, [640, 57, 694, 91], { background: '#0a0a0a' }, 16.0, 17);
item(line, [648, 76, 684, 86], { background: '#fff', borderRadius: '2px' }, 16.0, 17, (t, e) => { e.style.transform = `scaleX(${u(t, 16.0, 16.2, 'out')})`; });
item(line, [804, 57, 853, 91], { border: `2.5px solid ${LIME}`, borderRadius: '7px', boxSizing: 'border-box' }, 16.08, 17, (t, e) => { const q = u(t, 16.08, 16.4, 'back'); e.style.transform = `scale(${1.25 - .25 * q})`; e.style.opacity = q; });
sfx(16.02, 'pop', .8);
whoosh(16.6);

// ---- 4. the draft quote ----
const offer = new Shot({ src: 'a/qa-offer.webp', iw: 1728, ih: 1080, t0: 16.65, t1: 21.75,
  rect: [[16.65, inset(WR, 26)], [17.15, WR, 'out5']],
  alpha: [[16.65, 0], [16.95, 1]],
  cam: [[16.65, [300, 600, 780]], [17.6, [300, 610, 780], 'lin'], [18.35, [1140, 800, 1080], 'io5'], [21.75, [1150, 860, 980], 'lin']] });
caption(16.75, 21.55, '04 · Quote', 'It writes the quote.<br><mark>You send it.</mark>', { mark: LIME });
ring(offer, [48, 478, 498, 678], 16.95, 17.95, { color: LIME, spot: .25 });
ring(offer, [696, 914, 1584, 1080], 18.5, 19.75, { color: LIME, spot: .3 });
[0, 1, 2].forEach(i => item(offer, [696, 955 + i * 42.5, 1584, 996 + i * 42.5], { background: 'rgba(212,255,58,.45)', transformOrigin: '0 50%' }, 18.65 + i * .25, 19.8, (t, e) => { e.style.transform = `scaleX(${u(t, 18.65 + i * .25, 18.95 + i * .25, 'io')})`; e.style.opacity = 1 - u(t, 19.5, 19.8); }));
chips([[19.95, 'PDF with your logo'], [20.25, 'Email ready in Outlook'], [20.55, 'File for your ERP']], 21.55, 1438);

// ---- 5. end card ----
endCard({ t0: 21.55, accent: LIME,
  logo: `<div style="display:flex;align-items:center;gap:22px;font:560 54px/1 C;letter-spacing:-.03em;color:#fff">${QA_MARK(58)}Quote Agent</div>`,
  headline: 'Every customer request,<br><mark>a ready quote.</mark>',
  sub: 'Nothing leaves without your salesperson.', cta: 'Try it with your own files →', url: 'dion-group.com/quote-agent' });
