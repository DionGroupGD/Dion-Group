// node render.js <reel> <out.mp4> [fps] [scale] [t0] [t1]
// Renders every frame at 2x (2160x3840) and downsizes to 1080x1920 with Lanczos in ffmpeg.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
(async () => {
  const [r, out, fpsA, scA, t0A, t1A] = process.argv.slice(2);
  const fps = +(fpsA || 30), dsf = +(scA || 2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: dsf });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://localhost:8123/index.html?r=' + r);
  await p.waitForFunction('window.READY === true', null, { timeout: 60000 });
  const dur = await p.evaluate(() => window.DURATION + (window.SHIFTV || 0));
  const t0 = +(t0A || 0), t1 = +(t1A || dur);
  const n = Math.round((t1 - t0) * fps);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    // Instagram serves Reels at 1080x1920 at most, so the master is a very clean 1080x1920:
    // Lanczos downscale from the 2x frames, BT.709 colour (tagged, so lime and purple do not shift), near-lossless H.264.
    '-vf', 'scale=1080:1920:flags=lanczos+accurate_rnd+full_chroma_int:out_color_matrix=bt709:out_range=tv,format=yuv420p',
    '-c:v', 'libx264', '-preset', 'slow', '-tune', 'animation', '-crf', '9', '-maxrate', '24M', '-bufsize', '48M', '-profile:v', 'high', '-level', '4.2',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
    '-x264-params', 'keyint=60:min-keyint=30', '-movflags', '+faststart', '-r', String(fps), out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const st = Date.now();
  for (let i = 0; i < n; i++) {
    const t = t0 + i / fps;
    await p.evaluate(t => seek(t), t);
    const buf = await p.screenshot({ type: 'jpeg', quality: 98 });
    if (!ff.stdin.write(buf)) await new Promise(res => ff.stdin.once('drain', res));
    if (i % 60 === 0) console.log(`${r} frame ${i}/${n} ${((Date.now() - st) / 1000).toFixed(0)}s`);
  }
  const meta = await p.evaluate(() => ({ sfx: window.SFX, shift: window.SHIFTV || 0, music: window.MUSIC || null }));
  fs.writeFileSync(out.replace(/\.mp4$/, '.sfx.json'), JSON.stringify(Object.assign({ dur: t1 - t0, t0 }, meta)));
  ff.stdin.end(); await new Promise(res => ff.on('close', res)); await b.close();
  console.log('done', out, ((Date.now() - st) / 1000).toFixed(0) + 's');
})();
