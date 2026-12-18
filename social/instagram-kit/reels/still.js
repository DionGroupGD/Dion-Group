// node still.js qa 1.6,5.2,9 out_prefix  -> PNG stills at 1x for review
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [r, ts, pre] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: +(process.env.DSF || 1) });
  p.on('console', m => console.log('console:', m.text())); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://localhost:8123/index.html?r=' + r);
  await p.waitForFunction('window.READY === true', null, { timeout: 30000 });
  for (const t of ts.split(',').map(Number)) {
    await p.evaluate(t => seek(t), t);
    await p.screenshot({ path: `${pre}-${t.toFixed(2)}.png` });
  }
  await b.close();
})();
