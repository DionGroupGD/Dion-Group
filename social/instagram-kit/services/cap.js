const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const jobs = [
    ['https://dion-group.com/', 'shots/dg-desktop.png', { width: 1440, height: 900 }, 2, false],
    ['https://dion-group.com/', 'shots/dg-mobile.png', { width: 393, height: 852 }, 3, true],
    ['https://dion-group.com/altavon/', 'shots/alt-site.png', { width: 1440, height: 900 }, 2, false],
    ['https://dion-group.com/altavon/', 'shots/alt-mobile.png', { width: 393, height: 852 }, 3, true],
  ];
  for (const [url, out, vp, dsf, mobile] of jobs) {
    const p = await b.newPage({ viewport: vp, deviceScaleFactor: dsf, isMobile: mobile, hasTouch: mobile });
    await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(e => console.log('nav', e.message));
    await p.waitForTimeout(2000);
    const rej = p.getByRole('button', { name: 'Reject optional' });
    if (await rej.count()) { await rej.first().click().catch(() => {}); await p.waitForTimeout(600); }
    if (url.includes('altavon')) { const s = p.getByText('I ship loads'); if (await s.count()) { await s.first().click().catch(() => {}); await p.waitForTimeout(2500); } }
    await p.waitForTimeout(1500);
    const rej2 = p.getByRole('button', { name: 'Reject optional' });
    if (await rej2.count()) { await rej2.first().click().catch(() => {}); await p.waitForTimeout(800); }
    await p.screenshot({ path: out });
    console.log('saved', out); await p.close();
  }
  await b.close();
})();
