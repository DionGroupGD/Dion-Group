// node render3d.js jobs.json  -> renders/<name>.png (transparent, trimmed with a margin)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
(async () => {
  const jobs = require(path.resolve(process.argv[2]));
  const only = process.argv[3] ? process.argv[3].split(',') : null;
  fs.mkdirSync(path.join(__dirname, 'renders'), { recursive: true });
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const job of jobs) {
    if (only && !only.includes(job.name)) continue;
    const [w, h] = job.cfg.size;
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    page.on('pageerror', e => console.error('pageerror', e.message));
    page.on('console', m => { if (m.type() === 'error') console.error('console', m.text()); });
    await page.goto('http://127.0.0.1:8123/scene.html');
    await page.waitForFunction(() => window.ready === true, null, { timeout: 60000 });
    const t = Date.now();
    const info = await page.evaluate(cfg => window.go(cfg), job.cfg);
    fs.writeFileSync(path.join(__dirname, 'renders', job.name + '.json'), JSON.stringify(info));
    const out = path.join(__dirname, 'renders', job.name + '.png');
    await (await page.$('canvas')).screenshot({ path: out, omitBackground: true });
    await page.close();
    console.log(job.name, ((Date.now() - t) / 1000).toFixed(1) + 's');
  }
  await browser.close();
})();
