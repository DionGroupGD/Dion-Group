const { chromium } = require('playwright');
(async () => {
  const dsf = +(process.argv[2] || 1), html = process.argv[3] || 'services.html', pre = process.argv[4] || 'services';
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1400 }, deviceScaleFactor: dsf });
  await p.goto('file://' + process.cwd() + '/' + html); await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  // report any text that runs past the slide's right margin
  const over = await p.evaluate(() => [...document.querySelectorAll('section.s')].flatMap((sec, i) => { const r = sec.getBoundingClientRect(); return [...sec.querySelectorAll('.h,.word,.sub,.eye,.mono,.cta,.card .t,.card .d')].filter(e => { const b = e.getBoundingClientRect(); return b.right > r.right - 40 || e.scrollWidth > e.clientWidth + 2; }).map(e => `slide ${i + 1}: ${e.className} "${e.textContent.slice(0, 30)}"`); }));
  if (over.length) console.log('OVERFLOW', over.join('\n'));
  const els = await p.$$('section.s');
  for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: `out/${pre}-${String(i + 1).padStart(2, '0')}.png` });
  await b.close(); console.log('shots', els.length);
})();
