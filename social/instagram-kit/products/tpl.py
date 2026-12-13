# Slide template matching the laptop-made kit (new dion-group.com look): cream aurora ground, Commissioner + JetBrains Mono.
FONTS = '''
@font-face{font-family:'Commissioner';font-weight:100 900;src:url(commissioner-latin-wght-normal.woff2) format('woff2')}
@font-face{font-family:'Commissioner';font-weight:100 900;src:url(commissioner-latin-ext-wght-normal.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1EFF,U+20A0-20C0}
@font-face{font-family:'Commissioner';font-weight:100 900;src:url(commissioner-greek-wght-normal.woff2) format('woff2');unicode-range:U+0370-03FF}
@font-face{font-family:'JB';font-weight:100 900;src:url(jetbrains-mono-latin-wght-normal.woff2) format('woff2')}
'''
CSS = FONTS + '''
*{margin:0;padding:0;box-sizing:border-box}
body{background:#888;-webkit-font-smoothing:antialiased}
.s{position:relative;width:1080px;height:1350px;overflow:hidden;margin-bottom:20px;font-family:Commissioner;color:#16131d}
.s.v{height:1920px}
.light{background:radial-gradient(48% 62% at 0% 0%,rgba(255,200,175,.6),transparent 72%),radial-gradient(46% 60% at 100% 6%,rgba(215,195,255,.6),transparent 72%),radial-gradient(52% 58% at 82% 100%,rgba(185,235,215,.5),transparent 72%),#fcfaf8}
.dark{background:radial-gradient(62% 40% at 0% 0%,rgba(255,150,120,.27),transparent 80%),radial-gradient(58% 36% at 72% 0%,rgba(165,135,255,.30),transparent 80%),radial-gradient(64% 52% at 100% 100%,rgba(120,215,200,.20),transparent 80%),#16131d;color:#fcf8f5}
.abs{position:absolute}
.hd{position:absolute;left:94px;top:77px;height:28px}
.brand{position:absolute;left:159px;top:72px;font-size:29px;font-weight:500;letter-spacing:-.02em;white-space:nowrap}
.cnt{position:absolute;right:92px;top:73px;font-family:JB;font-size:21px;letter-spacing:.12em;font-weight:500;color:#4f4a56;white-space:nowrap}
.dark .cnt{color:#a9a1a5}
.cn{position:absolute;top:var(--cnt-top,78px);font-family:Commissioner;font-size:23.5px;font-weight:500;color:#5b5366;line-height:1}
.dark .cn{color:#a9a1a5}
.eye{position:absolute;left:89px;font-family:JB;font-size:20px;letter-spacing:.135em;font-weight:500;color:#5c5357;text-transform:uppercase;white-space:nowrap;display:flex;align-items:center;gap:20px}
.dark .eye{color:#a9a1a5}
.pill{display:inline-flex;align-items:center;gap:11px;height:46px;padding:0 20px 0 16px;border-radius:99px;background:rgba(255,255,255,.72);border:1.5px solid rgba(22,19,29,.08);color:#16131c;font-size:20px;letter-spacing:.135em}
.pill i{width:15px;height:15px;border-radius:50%;background:#3fbf98;display:inline-block}
.pill.purple i{background:#7b5cf0}.pill.amber i{background:#ff9f80}
.h{position:absolute;left:89px;font-size:86px;font-weight:500;letter-spacing:-.035em;line-height:1.04;white-space:nowrap}
.h.big{font-size:var(--hb,110px);line-height:1.0;letter-spacing:-.04em}
.h .g{color:#938d9a}
.dark .h .g{color:#a49eae}
.sub{position:absolute;left:90px;font-size:34px;font-weight:400;line-height:1.38;letter-spacing:-.005em;color:#56545a}
.dark .sub{color:#a29fa5}
.word{position:absolute;font-weight:500;letter-spacing:-.045em;line-height:1;white-space:nowrap;
  background:linear-gradient(90deg,#f5bbbb 0%,#e6bbe5 30%,#c0b2f7 55%,#abd1d8 80%,#a2dfcb 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.dev{position:absolute;filter:drop-shadow(0 26px 34px rgba(28,20,34,.20)) drop-shadow(0 6px 10px rgba(28,20,34,.10))}
.cta{position:absolute;left:89px;display:inline-flex;align-items:center;gap:12px;height:66px;padding:0 30px;border-radius:99px;background:#fcf8f5;color:#16131d;font-size:25px;font-weight:600;letter-spacing:-.01em}
.mono{position:absolute;font-family:JB;font-size:17px;letter-spacing:.16em;text-transform:uppercase;color:#a9a1a5;white-space:nowrap}
.card{position:absolute;left:89px;right:89px;background:rgba(255,255,255,.72);border:1.5px solid rgba(22,19,29,.07);border-radius:26px;display:flex;align-items:center;gap:26px;padding:0 30px}
.card .ic{width:62px;height:62px;border-radius:16px;background:#16131d;display:grid;place-items:center;flex:none}
.card .t{font-size:34px;font-weight:600;letter-spacing:-.02em}
.card .d{font-size:22px;color:#6e6874;margin-top:3px}
.card .st{margin-left:auto;font-family:JB;font-size:16px;letter-spacing:.14em;text-transform:uppercase;display:flex;align-items:center;gap:9px;white-space:nowrap}
.card .st i{width:11px;height:11px;border-radius:50%;display:inline-block}
'''

def header(i=None, n=None, dark=False):
    dg = 'dg-light.png' if dark else 'dg-dark.png'
    c = (f'<span class="cn" style="left:917px">{i}</span><span class="cn" style="left:948px">/</span><span class="cn" style="left:978px">{n}</span>') if i else ''
    return f'<img class="hd" src="{dg}" alt=""><div class="brand">Dion Group</div>{c}'

def page(slides, extra_css=''):
    return f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}{extra_css}</style></head><body>{"".join(slides)}</body></html>'
