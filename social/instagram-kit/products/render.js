// node render.js page.html prefix -> out/<prefix>-NN.png (or data-name)
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 1400 }, deviceScaleFactor: 1 });
  for (let a = 2; a < process.argv.length; a += 2) {
    const f = process.argv[a], prefix = process.argv[a + 1];
    await p.goto('file://' + path.resolve(__dirname, f)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    const els = await p.$$('section.s');
    for (let i = 0; i < els.length; i++) {
      const named = await els[i].evaluate(e => e.getAttribute('data-name') || (e.parentElement && e.parentElement.getAttribute('data-name')));
      await els[i].screenshot({ path: path.join(__dirname, 'out', named || `${prefix}-${String(i + 1).padStart(2, '0')}.png`) });
    }
    console.log(f, els.length);
  }
  await b.close();
})();
