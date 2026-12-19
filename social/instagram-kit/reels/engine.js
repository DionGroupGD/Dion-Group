// Tiny deterministic motion engine for 1080x1920 Reels. seek(t) sets every element for time t.
const W = 1080, H = 1920;
const S = document.getElementById('main');
const BG = document.getElementById('bgl');
const OVER = document.getElementById('over');
const FX = document.getElementById('fx');
const CAP = document.getElementById('cap');
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const lerp = (a, b, u) => a + (b - a) * u;
const EZ = {
  lin: x => x, out: x => 1 - (1 - x) ** 3, out5: x => 1 - (1 - x) ** 5, in: x => x ** 3,
  io: x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2,
  io5: x => x < .5 ? 16 * x ** 5 : 1 - (-2 * x + 2) ** 5 / 2,
  back: x => { const c1 = 1.6, c3 = c1 + 1; return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2; },
};
const u = (t, t0, t1, e = 'io') => EZ[e](clamp((t - t0) / (t1 - t0)));
// keyframes: [[t, value, ease?], ...]; value is a number or an array of numbers
function tr(t, k) {
  if (!Array.isArray(k)) return k;
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) {
    if (t <= k[i][0]) {
      const [t0, v0] = k[i - 1], [t1, v1, e] = k[i];
      const q = EZ[e || 'io']((t - t0) / Math.max(1e-6, t1 - t0));
      return Array.isArray(v0) ? v0.map((x, j) => lerp(x, v1[j], q)) : lerp(v0, v1, q);
    }
  }
  return k[k.length - 1][1];
}
// camera keys [t, [cx, cy, visibleWidth]]: width interpolates in log space so zooms feel even
function trc(t, k) {
  const L = k.map(([tt, v, e]) => [tt, [v[0], v[1], Math.log(v[2])], e]);
  const v = tr(t, L); return [v[0], v[1], Math.exp(v[2])];
}
function el(tag, parent, css, cls) {
  const e = document.createElement(tag); if (cls) e.className = cls;
  if (css) Object.assign(e.style, css); e._d = e.style.display || ''; (parent || S).appendChild(e); return e;
}
const UPS = []; const SFX = []; window.SFX = SFX;
const sfx = (t, type, vol = 1) => SFX.push({ t: +t.toFixed(3), type, vol });
const show = (e, on) => { const d = on ? (e._d || '') : 'none'; if (e.style.display !== d) e.style.display = d; return on; };

// ---------- background ----------
// plain product background: paper colour plus a faint dot grid (Quote Agent, Altavon)
function paper(bg = '#f4f4f1', dot = 'rgba(22,19,29,.10)') {
  document.getElementById('stage').style.background = bg;
  el('div', BG, { position: 'absolute', left: 0, top: 0, width: '1080px', height: '1920px',
    backgroundImage: `radial-gradient(${dot} 1.6px, transparent 1.9px)`, backgroundSize: '30px 30px', backgroundPosition: '15px 15px' });
  el('div', BG, { position: 'absolute', left: 0, top: 0, width: '1080px', height: '1920px',
    background: `radial-gradient(70% 45% at 50% 42%, ${bg}00 0%, ${bg}00 45%, ${bg} 100%)` });
}
function aurora(keys) {
  const blobs = [
    ['rgba(255,196,170,.75)', -260, -240, 1250],
    ['rgba(214,196,255,.72)', 560, -160, 1150],
    ['rgba(184,234,214,.62)', 480, 1240, 1300],
    ['rgba(255,214,196,.45)', -420, 1180, 1100],
  ];
  const B = blobs.map(([c, x, y, r]) => el('div', BG, {
    position: 'absolute', left: x + 'px', top: y + 'px', width: r + 'px', height: r + 'px', borderRadius: '50%',
    background: `radial-gradient(closest-side, ${c}, rgba(252,250,248,0))`,
  }));
  UPS.push(t => B.forEach((b, i) => {
    const a = t * .35 + i * 1.7;
    b.style.transform = `translate(${Math.sin(a) * 60}px, ${Math.cos(a * .8) * 50}px)`;
  }));
}

// ---------- screens (screenshots seen through a moving camera) ----------
class Shot {
  constructor(o) {
    this.o = Object.assign({ radius: 30, clampX: true, clampY: true, bg: '#fff', alpha: 1, frameAlpha: 0 }, o);
    const P = o.parent || S;
    this.root = el('div', P, { position: 'absolute', overflow: 'hidden', background: this.o.bg });
    this.cam = el('div', this.root, { position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', width: o.iw + 'px', height: o.ih + 'px' });
    this.img = el('img', this.cam, { position: 'absolute', left: 0, top: 0, width: o.iw + 'px', height: o.ih + 'px' });
    this.img.src = o.src;
    this.ov = el('div', this.cam, { position: 'absolute', left: 0, top: 0, width: o.iw + 'px', height: o.ih + 'px' });
    this.spot = el('div', this.root, { position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' });
    if (o.frame === 'mac') { this.fr = el('img', P, { position: 'absolute', left: 0, top: 0, transformOrigin: '0 0' }); this.fr.src = 'a/mbp14.png'; }
    UPS.push(t => this.update(t));
  }
  on(t) { return t >= this.o.t0 && t < this.o.t1; }
  rect(t) { return tr(t, this.o.rect); }
  FR(t) { return this.rect(t); }
  camAt(t) {
    const r = this.rect(t), o = this.o; let [cx, cy, lw] = trc(t, o.cam); let s = r[2] / lw;
    if (o.clampX) s = Math.max(s, r[2] / o.iw); if (o.clampY) s = Math.max(s, r[3] / o.ih);
    const vw = r[2] / s, vh = r[3] / s;
    if (o.clampX) cx = vw >= o.iw ? o.iw / 2 : clamp(cx, vw / 2, o.iw - vw / 2);
    if (o.clampY) cy = vh >= o.ih ? o.ih / 2 : clamp(cy, vh / 2, o.ih - vh / 2);
    return { r, cx, cy, s };
  }
  map(x, y, t) { const c = this.camAt(t); return [c.r[0] + c.r[2] / 2 + (x - c.cx) * c.s, c.r[1] + c.r[3] / 2 + (y - c.cy) * c.s, c.s]; }
  local(X, Y, t) { const r = this.rect(t); return [X - r[0], Y - r[1], 1]; }
  update(t) {
    const o = this.o, on = this.on(t); show(this.root, on); if (this.fr) show(this.fr, on); if (!on) return;
    const c = this.camAt(t), r = c.r, a = tr(t, o.alpha), fa = tr(t, o.frameAlpha);
    const sh = 1 - fa;
    Object.assign(this.root.style, {
      left: r[0] + 'px', top: r[1] + 'px', width: r[2] + 'px', height: r[3] + 'px', opacity: a,
      borderRadius: lerp(o.radius, 6 * r[2] / 1266, fa) + 'px',
      boxShadow: `0 ${50 * sh}px ${110 * sh}px rgba(40,28,60,${.22 * sh}), 0 ${10 * sh}px ${26 * sh}px rgba(40,28,60,${.12 * sh}), 0 0 0 ${o.border ? 4 : 1}px ${o.border || `rgba(22,19,29,${.08 * sh})`}`,
    });
    this.cam.style.transform = `translate(${r[2] / 2 - c.cx * c.s}px,${r[3] / 2 - c.cy * c.s}px) scale(${c.s})`;
    if (this.fr) {
      const k = r[2] / 1266; show(this.fr, fa > .002);
      Object.assign(this.fr.style, { left: (r[0] - 136 * k) + 'px', top: (r[1] - 122 * k) + 'px', width: 1537 * k + 'px', opacity: fa * a });
    }
  }
}

// ---------- phones (iPhone 17 Pro frame, screenshot scrolls inside) ----------
const PB = { w: 743, h: 1500, hx: 42, hy: 32, hw: 658, hh: 1436, r: 92, sb: 89 };
class Phone {
  constructor(o) {
    this.o = Object.assign({ fill: '#fff', sbBg: '#fff', sbInk: '#111', scroll: 0, alpha: 1, statusBar: true }, o);
    const P = o.parent || S; this.si = PB.hw / o.iw;
    this.root = el('div', P, { position: 'absolute', left: 0, top: 0, width: PB.w + 'px', height: PB.h + 'px', transformOrigin: '0 0' });
    el('div', this.root, { position: 'absolute', left: '8px', top: '10px', width: (PB.w - 16) + 'px', height: (PB.h - 20) + 'px', borderRadius: '120px',
      boxShadow: '0 70px 130px rgba(40,28,60,.30), 0 20px 40px rgba(40,28,60,.20)' });
    this.scr = el('div', this.root, { position: 'absolute', left: PB.hx + 'px', top: PB.hy + 'px', width: PB.hw + 'px', height: PB.hh + 'px', overflow: 'hidden', borderRadius: PB.r + 'px', background: this.o.fill });
    const sbh = this.o.statusBar ? PB.sb : 0; this.sbh = sbh;
    this.content = el('div', this.scr, { position: 'absolute', left: 0, top: sbh + 'px', width: PB.hw + 'px' });
    this.img = el('img', this.content, { position: 'absolute', left: 0, top: 0, width: PB.hw + 'px', height: o.ih * this.si + 'px' }); this.img.src = o.src;
    this.ov = el('div', this.content, { position: 'absolute', left: 0, top: 0, width: o.iw + 'px', height: o.ih + 'px', transformOrigin: '0 0', transform: `scale(${this.si})` });
    if (this.o.statusBar) {
      const sb = el('div', this.scr, { position: 'absolute', left: 0, top: 0, width: PB.hw + 'px', height: sbh + 'px', background: this.o.sbBg, color: this.o.sbInk });
      sb.innerHTML = `<div style="position:absolute;left:78px;top:30px;font:600 33px/1 I,sans-serif;letter-spacing:-.01em">9:41</div>
      <svg style="position:absolute;right:62px;top:33px" width="150" height="26" viewBox="0 0 150 26" fill="currentColor">
        <rect x="0" y="16" width="7" height="9" rx="2"/><rect x="11" y="11" width="7" height="14" rx="2"/><rect x="22" y="6" width="7" height="19" rx="2"/><rect x="33" y="1" width="7" height="24" rx="2"/>
        <path d="M66 9.5a20 20 0 0 1 27 0l-3 3a15.6 15.6 0 0 0-21 0z M71 14.6a13 13 0 0 1 17 0l-3 3a8.6 8.6 0 0 0-11 0z M76 19.7a5.6 5.6 0 0 1 7 0l-3.5 3.6z"/>
        <rect x="104" y="3" width="38" height="20" rx="6" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="2.2"/><rect x="107.5" y="6.5" width="29" height="13" rx="3.5"/><rect x="144.5" y="9" width="3" height="8" rx="1.5" fill-opacity=".45"/>
      </svg>`;
    }
    el('div', this.scr, { position: 'absolute', left: (PB.hw - 230) / 2 + 'px', bottom: '16px', width: '230px', height: '9px', borderRadius: '5px', background: 'rgba(17,17,17,.85)' });
    this.spot = el('div', this.scr, { position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' });
    this.fr = el('img', this.root, { position: 'absolute', left: 0, top: 0, width: PB.w + 'px', height: PB.h + 'px' }); this.fr.src = 'a/iphone-crop.png';
    UPS.push(t => this.update(t));
  }
  on(t) { return t >= this.o.t0 && t < this.o.t1; }
  FR(t) { const g = this.geo(t); return [g.left + PB.hx * g.k, g.top + PB.hy * g.k, PB.hw * g.k, PB.hh * g.k]; }
  geo(t) { const [cx, cy, hs] = tr(t, this.o.pos); const k = hs / PB.h; return { k, left: cx - PB.w * k / 2, top: cy - hs / 2, sc: tr(t, this.o.scroll) }; }
  map(x, y, t) { const g = this.geo(t); return [g.left + (PB.hx + x * this.si) * g.k, g.top + (PB.hy + this.sbh + (y - g.sc) * this.si) * g.k, this.si * g.k]; }
  local(X, Y, t) { const g = this.geo(t); return [(X - g.left) / g.k - PB.hx, (Y - g.top) / g.k - PB.hy, 1 / g.k]; }
  // phone pos that puts source point (x,y) at stage point (X,Y) with body height hs
  focus(x, y, X, Y, hs) { const k = hs / PB.h; return [X + PB.w * k / 2 - (PB.hx + x * this.si) * k, Y + hs / 2 - (PB.hy + this.sbh + y * this.si) * k, hs]; }
  update(t) {
    const o = this.o; if (!show(this.root, this.on(t))) return;
    const g = this.geo(t);
    this.root.style.transform = `translate(${g.left}px,${g.top}px) scale(${g.k}) rotate(${tr(t, o.rot || 0)}deg)`;
    this.root.style.opacity = tr(t, o.alpha);
    this.content.style.transform = `translateY(${-g.sc * this.si}px)`;
  }
}

// ---------- things drawn on top of a screen, in its own pixel space ----------
// item(target, box [x0,y0,x1,y1], css, t0, t1, fn(t, el))
function item(target, box, css, t0, t1, fn, html) {
  const e = el('div', target.ov, Object.assign({ position: 'absolute', left: box[0] + 'px', top: box[1] + 'px', width: (box[2] - box[0]) + 'px', height: (box[3] - box[1]) + 'px' }, css));
  if (html) e.innerHTML = html;
  UPS.push(t => { if (show(e, t >= t0 && t < t1) && fn) fn(t, e); });
  return e;
}
// a piece of an image (src) cut from sbox and placed at (dx, dy) in the target's pixels
function piece(target, src, sbox, dx, dy, t0, t1, fn, extra) {
  const w = sbox[2] - sbox[0], h = sbox[3] - sbox[1];
  const e = item(target, [dx, dy, dx + w, dy + h], Object.assign({ backgroundImage: `url(${src})`, backgroundPosition: `${-sbox[0]}px ${-sbox[1]}px`, backgroundRepeat: 'no-repeat' }, extra || {}), t0, t1, fn);
  return e;
}
// typed text inside an input: covers the placeholder, then types
function typed(target, box, text, css, t0, t1, cps = 16, cover = '#fff', silent = false) {
  const e = item(target, box, { background: cover, display: 'flex', alignItems: 'center', whiteSpace: 'pre', ...css }, t0, t1);
  const n = text.length;
  if (!silent) for (let i = 0; i < n; i++) if (text[i] !== ' ') sfx(t0 + .12 + i / cps, 'key', .55);
  UPS.push(t => {
    if (t < t0 || t >= t1) return;
    const k = Math.floor(clamp((t - t0 - .12) * cps, 0, n));
    const caret = (t - t0 < n / cps + .9) && (Math.floor((t - t0) * 2.2) % 2 === 0 || k < n);
    e.innerHTML = text.slice(0, k).replace(/&/g, '&amp;').replace(/</g, '&lt;') + `<span style="display:inline-block;width:.06em;height:1.05em;margin-left:.04em;background:${caret ? 'currentColor' : 'transparent'}"></span>`;
  });
  return e;
}

// ---------- screen-space effects ----------
function boxOn(target, box, t) {
  const a = target.map(box[0], box[1], t), b = target.map(box[2], box[3], t);
  return [a[0], a[1], b[0], b[1]];
}
function ring(target, box, t0, t1, o = {}) {
  o = Object.assign({ color: '#7b5cf0', pad: 12, r: 18, spot: .42, w: 6 }, o);
  const e = el('div', FX, { position: 'absolute', borderRadius: o.r + 'px', border: `${o.w}px solid ${o.color}`, boxShadow: `0 0 0 2px rgba(22,19,29,.55), 0 0 32px ${o.glow || 'rgba(0,0,0,0)'}` });
  let sp = null; if (o.spot) sp = el('div', target.spot, { position: 'absolute', borderRadius: o.r + 'px' });
  let lb = null; if (o.label) { lb = el('div', FX, { position: 'absolute', font: '600 20px/1 M,monospace', letterSpacing: '.12em', background: '#16131d', color: o.color, padding: '11px 15px', borderRadius: '10px', whiteSpace: 'nowrap', boxShadow: '0 8px 22px rgba(0,0,0,.25)' }); lb.textContent = o.label; }
  sfx(t0 + .05, 'pop', .6);
  UPS.push(t => {
    const on = t >= t0 && t < t1 && target.on(t); show(e, on); if (sp) show(sp, on); if (lb) show(lb, on); if (!on) return;
    const [x0, y0, x1, y1] = boxOn(target, box, t);
    const ina = u(t, t0, t0 + .4, 'out5'), outa = 1 - u(t, t1 - .3, t1, 'io');
    const sc = lerp(1.18, 1, ina), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const w = (x1 - x0) + 2 * o.pad, h = (y1 - y0) + 2 * o.pad;
    Object.assign(e.style, { left: (cx - w / 2) + 'px', top: (cy - h / 2) + 'px', width: w + 'px', height: h + 'px', opacity: Math.min(ina * 1.4, 1) * outa, transform: `scale(${sc})` });
    if (lb) {
      show(lb, true); const above = cy - h / 2 - 58 > (o.minY || 575);
      Object.assign(lb.style, { left: clamp(cx - w / 2, 40, 1040 - lb.offsetWidth) + 'px', top: (above ? cy - h / 2 - 58 : cy + h / 2 + 14) + 'px', opacity: Math.min(u(t, t0 + .15, t0 + .45), outa), transform: `translateY(${(1 - u(t, t0 + .15, t0 + .55, 'out5')) * 16}px)` });
    }
    if (sp) {
      const [lx, ly, k] = target.local(cx - w / 2, cy - h / 2, t);
      Object.assign(sp.style, { left: lx + 'px', top: ly + 'px', width: w * k + 'px', height: h * k + 'px', boxShadow: `0 0 0 4000px rgba(22,19,29,${o.spot * Math.min(ina, outa)})` });
    }
  });
  return e;
}
const CURSOR_SVG = `<svg width="46" height="68" viewBox="-2 -2 22 32"><path d="M0 0 L0 22.5 L5.6 17 L9.6 26.2 L13 24.7 L9.1 15.8 L16.6 15.8 Z" fill="#111" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/></svg>`;
// cursor(target, [[t, x, y], ...], clicks [t...], t0, t1)
function cursor(target, keys, clicks, t0, t1, o = {}) {
  const e = el('div', FX, { position: 'absolute', width: '46px', height: '68px', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.28))', transformOrigin: '6px 6px' });
  e.innerHTML = CURSOR_SVG;
  clicks.forEach(c => { ripple(target, () => cursorAt(c), c, o.color); sfx(c, 'click'); });
  function cursorAt(t) {
    // ease between keys; add a small arc so moves feel hand-made
    let i = 1; while (i < keys.length - 1 && t > keys[i][0]) i++;
    const [ta, xa, ya] = keys[i - 1], [tb, xb, yb] = keys[i];
    const q = EZ.io(clamp((t - ta) / Math.max(1e-6, tb - ta)));
    const ax = (yb - ya) * .12 * Math.sin(Math.PI * q), ay = -(xb - xa) * .12 * Math.sin(Math.PI * q);
    return target.map(lerp(xa, xb, q) + ax, lerp(ya, yb, q) + ay, t);
  }
  UPS.push(t => {
    if (!show(e, t >= t0 && t < t1 && target.on(t))) return;
    const [X, Y] = cursorAt(t);
    let s = 1; clicks.forEach(c => { if (t > c - .08 && t < c + .2) s = Math.min(s, 1 - .18 * Math.sin(Math.PI * (t - c + .08) / .28)); });
    const a = Math.min(u(t, t0, t0 + .25, 'out'), 1 - u(t, t1 - .25, t1, 'io'));
    Object.assign(e.style, { left: (X - 6) + 'px', top: (Y - 6) + 'px', opacity: a, transform: `scale(${s})` });
  });
  return { at: cursorAt };
}
function ripple(target, posFn, tc, color = '#7b5cf0') {
  const e = el('div', FX, { position: 'absolute', borderRadius: '50%', border: `5px solid ${color}`, background: color.length === 7 ? color + '33' : color });
  UPS.push(t => {
    if (!show(e, t >= tc && t < tc + .6 && target.on(t))) return;
    const [X, Y] = posFn(t), q = u(t, tc, tc + .6, 'out'), R = lerp(10, 78, q);
    Object.assign(e.style, { left: (X - R) + 'px', top: (Y - R) + 'px', width: 2 * R + 'px', height: 2 * R + 'px', opacity: 1 - q });
  });
}
// finger tap on a phone: a soft dot that presses, plus a ripple
function tap(target, x, y, tc, color = '#7b5cf0') {
  const e = el('div', FX, { position: 'absolute', width: '92px', height: '92px', borderRadius: '50%', background: 'rgba(255,255,255,.55)', border: '3px solid rgba(22,19,29,.35)', boxShadow: '0 8px 24px rgba(0,0,0,.18)' });
  ripple(target, t => target.map(x, y, t), tc, color); sfx(tc, 'tap');
  UPS.push(t => {
    if (!show(e, t >= tc - .35 && t < tc + .35 && target.on(t))) return;
    const [X, Y] = target.map(x, y, t);
    const a = Math.min(u(t, tc - .35, tc - .15, 'out'), 1 - u(t, tc + .1, tc + .35));
    const s = t < tc ? lerp(1.25, .85, u(t, tc - .35, tc, 'io')) : lerp(.85, 1, u(t, tc, tc + .2));
    Object.assign(e.style, { left: (X - 46) + 'px', top: (Y - 46) + 'px', opacity: a, transform: `scale(${s})` });
  });
}

// ---------- captions ----------
function caption(t0, t1, eyebrow, html, o = {}) {
  o = Object.assign({ size: 82, top: 248, mark: '#D4FF3A', color: '#16131d' }, o);
  const box = el('div', CAP, { position: 'absolute', left: '52px', top: o.top + 'px', width: '976px' });
  if (eyebrow) el('div', box, { font: '500 22px/1 M,monospace', letterSpacing: '.14em', color: o.eyeColor || '#6a6170', marginBottom: '22px', textTransform: 'uppercase' }).textContent = eyebrow;
  const h = el('div', box, { font: `520 ${o.size}px/1.04 C,sans-serif`, letterSpacing: '-.038em', color: o.color });
  h.innerHTML = html;
  // wrap words
  const words = [], marks = [];
  (function wrap(node) {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const parts = n.textContent.split(/(\s+)/); const frag = document.createDocumentFragment();
        parts.forEach(p => {
          if (!p) return; if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
          const s = document.createElement('span'); s.style.display = 'inline-block'; s.textContent = p; words.push(s); frag.appendChild(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeName === 'MARK') {
        Object.assign(n.style, { background: `${o.markBg || `linear-gradient(${o.mark},${o.mark})`} no-repeat 0 90% / 0% 88%`, color: 'inherit', padding: '0 .07em', margin: '0 -.07em', borderRadius: '.06em' });
        marks.push(n); wrap(n);
      } else if (n.nodeName !== 'BR') wrap(n);
    });
  })(h);
  const eb = box.firstChild !== h ? box.firstChild : null;
  UPS.push(t => {
    if (!show(box, t >= t0 - .01 && t < t1)) return;
    const out = u(t, t1 - .32, t1, 'io');
    words.forEach((w, i) => {
      const q = u(t, t0 + i * .05, t0 + i * .05 + .55, 'out5');
      w.style.transform = `translateY(${(1 - q) * 54 - out * 34}px)`;
      w.style.opacity = Math.min(u(t, t0 + i * .05, t0 + i * .05 + .3, 'out'), 1 - out);
    });
    if (eb) { eb.style.opacity = Math.min(u(t, t0, t0 + .3, 'out'), 1 - out); eb.style.transform = `translateY(${(1 - u(t, t0, t0 + .4, 'out5')) * 20}px)`; }
    marks.forEach((m, i) => { m.style.backgroundSize = `${100 * u(t, t0 + .38 + i * .15, t0 + .85 + i * .15, 'io')}% 88%`; });
  });
  return box;
}

// ---------- generic stage element with a per-frame function ----------
function node(css, html, t0, t1, fn, parent) {
  const e = el('div', parent || S, Object.assign({ position: 'absolute' }, css)); if (html) e.innerHTML = html;
  UPS.push(t => { if (show(e, t >= t0 && t < t1) && fn) fn(t, e); });
  return e;
}

const PRE = []; window.SHIFTV = 0;
window.seek = t => { PRE.forEach(f => f(t)); UPS.forEach(f => f(t - window.SHIFTV)); };
window.whoosh = (t, v = .7) => sfx(t, 'whoosh', v);

// a layer whose content fades out above y=top (so zoomed devices slide under the caption cleanly)
function maskLayer(top = 520, soft = 90) {
  const m = `linear-gradient(to bottom, transparent ${top}px, #000 ${top + soft}px)`;
  return el('div', S, { position: 'absolute', left: 0, top: 0, width: '1080px', height: '1920px', webkitMaskImage: m, maskImage: m });
}

// ---------- magnifier: a viewfinder on the whole screen, joined by a soft wedge to a big detail panel ----------
function lensLink(src, lens, t0, t1, color, side = 'below') {
  const vf = el('div', FX, { position: 'absolute', border: `3px solid ${color}`, borderRadius: '8px', boxShadow: '0 0 0 1.5px rgba(22,19,29,.45)', boxSizing: 'border-box' });
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', 1080); svg.setAttribute('height', 1920);
  Object.assign(svg.style, { position: 'absolute', left: 0, top: 0 }); FX.insertBefore(svg, FX.firstChild);
  const poly = document.createElementNS(NS, 'polygon'); poly.setAttribute('fill', color); svg.appendChild(poly);
  const l1 = document.createElementNS(NS, 'line'), l2 = document.createElementNS(NS, 'line');
  [l1, l2].forEach(l => { l.setAttribute('stroke', color); l.setAttribute('stroke-width', 3); l.setAttribute('stroke-dasharray', '2 7'); l.setAttribute('stroke-linecap', 'round'); svg.appendChild(l); });
  UPS.push(t => {
    const on = t >= t0 && t < t1 && src.on(t) && lens.on(t); show(vf, on); svg.style.display = on ? '' : 'none'; if (!on) return;
    const c = lens.camAt(t), vw = c.r[2] / c.s, vh = c.r[3] / c.s;
    let [x0, y0] = src.map(c.cx - vw / 2, c.cy - vh / 2, t), [x1, y1] = src.map(c.cx + vw / 2, c.cy + vh / 2, t);
    const a = Math.min(u(t, t0, t0 + .35, 'out'), 1 - u(t, t1 - .3, t1), tr(t, lens.o.alpha));
    Object.assign(vf.style, { left: x0 + 'px', top: y0 + 'px', width: (x1 - x0) + 'px', height: (y1 - y0) + 'px', opacity: a });
    const r = c.r; let P, G;
    // P: the two guide lines (viewfinder corner -> magnifier corner); G: tint only in the gap between the panels
    const sr = src.FR ? src.FR(t) : null;
    if (side === 'below') {
      P = [[x0, y1], [x1, y1], [r[0] + r[2], r[1]], [r[0], r[1]]];
      const yb = sr ? sr[1] + sr[3] : y1, at = (p, q) => p[0] + (q[0] - p[0]) * clamp((yb - p[1]) / Math.max(1, q[1] - p[1]), 0, 1);
      G = [[at(P[0], P[3]), yb], [at(P[1], P[2]), yb], P[2], P[3]];
    } else {
      P = [[x1, y0], [x1, y1], [r[0], r[1] + r[3]], [r[0], r[1]]];
      const xb = sr ? sr[0] + sr[2] : x1, at = (p, q) => p[1] + (q[1] - p[1]) * clamp((xb - p[0]) / Math.max(1, q[0] - p[0]), 0, 1);
      G = [[xb, at(P[0], P[3])], [xb, at(P[1], P[2])], P[2], P[3]];
    }
    poly.setAttribute('points', G.map(p => p.join(',')).join(' ')); poly.setAttribute('fill-opacity', .16 * a);
    [[l1, P[0], P[3]], [l2, P[1], P[2]]].forEach(([l, p, q]) => { l.setAttribute('x1', p[0]); l.setAttribute('y1', p[1]); l.setAttribute('x2', q[0]); l.setAttribute('y2', q[1]); l.setAttribute('stroke-opacity', .7 * a); });
  });
}
