const { chromium } = require('playwright');
(async () => {
  const dsf = +(process.argv[2] || 1);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1400 }, deviceScaleFactor: dsf });
  await p.goto('file://' + process.cwd() + '/services.html'); await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  const els = await p.$$('section.s');
  for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: `out/services-${String(i + 1).padStart(2, '0')}.png` });
  await b.close(); console.log('shots', els.length);
})();
