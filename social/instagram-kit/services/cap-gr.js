const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const jobs = [
    ['https://dion-group.com/gr/', 'shots/gr-dg-desktop.png', { width: 1440, height: 900 }, 2, false],
    ['https://dion-group.com/gr/', 'shots/gr-dg-mobile.png', { width: 393, height: 852 }, 3, true],
    ['https://dion-group.com/gr/altavon/', 'shots/gr-alt-site.png', { width: 1440, height: 900 }, 2, false],
    ['https://dion-group.com/gr/altavon/', 'shots/gr-alt-mobile.png', { width: 393, height: 852 }, 3, true],
  ];
  const reject = async p => { const r = p.getByRole('button', { name: /Reject optional|Απόρριψη|απαραίτητ/i }); if (await r.count()) { await r.first().click().catch(() => {}); await p.waitForTimeout(700); return true; } return false; };
  for (const [url, out, vp, dsf, mobile] of jobs) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: dsf, isMobile: mobile, hasTouch: mobile, locale: 'el-GR' });
    const p = await ctx.newPage();
    await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(e => console.log('nav', e.message));
    await p.waitForTimeout(2000);
    if (!(await reject(p))) console.log('buttons:', (await p.getByRole('button').allInnerTexts()).slice(0, 12).join(' | '));
    if (url.includes('altavon')) { const s = p.getByText(/I ship loads|Στέλνω φορτία/); if (await s.count()) { await s.first().click().catch(() => {}); await p.waitForTimeout(2500); } }
    await reject(p); await p.waitForTimeout(1500);
    await p.screenshot({ path: out }); console.log('saved', out); await ctx.close();
  }
  await b.close();
})();
