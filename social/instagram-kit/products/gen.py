# New kit slides: Quote Agent (7), Altavon (7), intro-02/04/05, highlight covers.
from tpl import *

LIME = '#B9F51A'
QA_MARK = ('<svg viewBox="0 0 54 44" width="{w}" style="display:block"><g>'
           '<rect x="0" y="20" width="8" height="24" rx="4" fill="{c}"/><rect x="14" y="20" width="8" height="24" rx="4" fill="{c}"/>'
           '<rect x="30" y="0" width="8" height="44" rx="4" fill="' + LIME + '"/><rect x="44" y="0" width="8" height="44" rx="4" fill="' + LIME + '"/></g></svg>')
ALT_MARK = ('<svg viewBox="-8 -8 340 193" width="{w}" style="display:block"><path fill="{c}" fill-rule="evenodd" d="M 202 0 L 118 0 L 0 175 L 81 175 L 162.5 48 L 193 94 L 168 107 L 275 107 Z"/>'
            '<path fill="' + LIME + '" fill-rule="evenodd" d="M 155 120 L 285 120 L 323 176 L 239 176 L 213 138 L 141 138 Z"/></svg>')
ARROW = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'

LID = (112, 43, 1314, 1537)  # lid left, lid top (in the cropped image), lid width, image width
def mac(name, lid_left, lid_top, lid_w, z=1):
    k = lid_w / LID[2]; w = LID[3] * k
    return f'<img class="dev" style="left:{lid_left - LID[0] * k:.0f}px;top:{lid_top - LID[1] * k:.0f}px;width:{w:.0f}px;z-index:{z}" src="dev/{name}.png" alt="">'
def phone(name, left, top, w, z=2):
    return f'<img class="dev" style="left:{left}px;top:{top}px;width:{w}px;z-index:{z}" src="dev/{name}.png" alt="">'
def word(t, left, top, size=318):
    return f'<div class="word" style="left:{left}px;top:{top}px;font-size:{size}px">{t}</div>'
def pill(t, cls=''):
    return f'<span class="pill {cls}"><i></i>{t}</span>'

def cover(i, n, eyebrow, pl, l1, l2, sub, wordtxt, wleft, devices, sub_top=512, hb=110, wsize=283):
    return f'''<section class="s light">{header(i, n)}
<div class="eye" style="top:197px">{eyebrow} {pl}</div>
<div class="h big" style="top:268px;--hb:{hb}px">{l1}<br><span class="g">{l2}</span></div>
<div class="sub" style="top:{sub_top}px;width:640px">{sub}</div>
{word(wordtxt, wleft, 594, wsize) if wordtxt else ''}{devices}</section>'''

def step(i, n, eyebrow, l1, l2, sub, devices, sub_top=None):
    two = bool(l2)
    st = sub_top or (450 if two else 358)
    h = f'{l1}<br><span class="g">{l2}</span>' if two else l1
    return f'''<section class="s light">{header(i, n)}
<div class="eye" style="top:198px">{eyebrow}</div>
<div class="h" style="top:242px">{h}</div>
<div class="sub" style="top:{st}px;width:660px">{sub}</div>{devices}</section>'''

def cta(i, n, eyebrow, l1, l2, sub, button, right, mark):
    return f'''<section class="s dark">{header(i, n, dark=True)}
<div class="eye" style="top:198px">{eyebrow}</div>
<div class="h" style="top:242px;color:#fcf8f5">{l1}<br>{l2}</div>
<div class="sub" style="top:450px;width:620px">{sub}</div>
<div class="abs" style="right:92px;bottom:230px">{mark}</div>
<div class="cta" style="top:1176px">{button} {ARROW}</div>
<div class="mono" style="right:92px;top:1199px">{right}</div></section>'''

# ───────── Quote Agent ─────────
N = 7
STRIP = '''<div class="abs" style="left:89px;right:89px;top:700px">
  <div style="display:flex;gap:7px;height:170px">''' + ''.join(
    f'<i style="flex:1;border-radius:6px;background:{c}"></i>' for c in
    ['#16131d'] * 9 + [LIME] * 6 + ['#16131d'] * 3 + ['#e9e3dc'] * 3 + [LIME] * 4 + ['#cfc8d6'] * 2 + ['#16131d'] * 3) + '''</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:26px 40px;margin-top:64px">''' + ''.join(
    f'<div style="display:flex;align-items:center;gap:18px;font-size:34px;font-weight:500;letter-spacing:-.015em"><i style="width:24px;height:52px;border-radius:5px;background:{c};flex:none{b}"></i>{t}</div>'
    for c, b, t in [('#16131d', '', 'Ready'), (LIME, '', 'One click'), ('#e9e3dc', ';border:1.5px solid #cfc8d6', 'Choose an item'), ('#cfc8d6', '', 'Out of the offer')]) + '''</div>
  <p style="margin-top:70px;font-size:30px;line-height:1.4;color:#6e6874;max-width:820px">Each tick is one line of the request. The strip fills as your team works.</p>
</div>'''

qa = [
    cover(1, N, 'Quote Agent', pill('READY TO USE', 'purple'), 'From the request', 'to the offer.',
          'Reads the customer’s Excel, PDF or email and prepares the draft offer.',
          'Quote', 190, mac('mac-qa-home', 120, 790, 840), sub_top=512),
    step(2, N, '01 · Read', 'It reads the request', 'as it arrives.',
         'Excel, PDF, scanned forms, photos, Word and Outlook email, turned into clean lines.', mac('mac-qa-lines', 120, 700, 840)),
    step(3, N, '02 · Match', 'Every line found', 'in your catalogue.',
         'Manufacturer code or EAN first; otherwise description and specs, with the reason written out.', mac('mac-qa-line', 120, 700, 840)),
    step(4, N, '03 · Check', 'Your salesperson checks', 'only what needs a look.',
         'Each line is ready, one click away, or waiting for a choice.', STRIP),
    step(5, N, '04 · Offer', 'The draft offer', 'is ready.',
         'A PDF with your logo, an Outlook draft and a file your ERP can import. Nothing is sent automatically.', mac('mac-qa-offer', 120, 740, 840)),
]
ROWS_QA = [('Reads every format', 'Excel, PDF, scans, photos, Word and email'), ('Your own catalogue', 'From Excel or CSV, refreshed nightly from your ERP'),
           ('In Greek, with your codes', 'Built first for electrical wholesalers'), ('People approve', 'The application itself sends nothing')]
def rows(items, top, gap=150, icon=None):
    out = ''
    for k, (t, d) in enumerate(items):
        y = top + k * gap
        ic = icon(k) if icon else f'<span style="font-family:JB;font-size:24px;color:#fcf8f5">0{k + 1}</span>'
        out += (f'<div class="abs" style="left:89px;right:89px;top:{y}px;height:{gap}px;border-top:1.5px solid rgba(22,19,29,.1);display:flex;align-items:center;gap:30px">'
                f'<div style="width:88px;height:88px;border-radius:22px;background:#16131d;display:grid;place-items:center;flex:none">{ic}</div>'
                f'<div><div style="font-size:44px;font-weight:500;letter-spacing:-.025em;line-height:1.1">{t}</div><div style="font-size:28px;color:#6e6874;margin-top:6px">{d}</div></div></div>')
    return out + f'<div class="abs" style="left:89px;right:89px;top:{top + len(items) * gap}px;border-top:1.5px solid rgba(22,19,29,.1)"></div>'
qa.append(f'''<section class="s light">{header(6, N)}
<div class="eye" style="top:198px">What it does today</div>
<div class="h" style="top:242px">Built for wholesalers<br><span class="g">with big catalogues.</span></div>
{rows(ROWS_QA, 560)}</section>''')
qa.append(cta(7, N, 'Quote Agent · Demo and pilot', 'Quoting from a', 'big catalogue?',
              'See Quote Agent read one of your own requests, in a short demo.', 'Book a demo', 'Or DM us “QUOTE”',
              QA_MARK.format(w=230, c='#fcf8f5')))

# ───────── Altavon ─────────
alt = [
    cover(1, N, 'Altavon', pill('READY TO USE', 'purple'), 'One load.', 'Many prices.',
          'Post it once. Carriers quote, you compare and book.',
          'Altavon', 100, mac('mac-alt-offers', 88, 790, 740) + phone('phone-alt-driver', 770, 820, 230), sub_top=512, wsize=270),
    step(2, N, '01 · Ask', 'Post the load', 'once.',
         'Route, cargo and who quotes, by when: your own carriers by email, verified carriers, or both.', mac('mac-alt-new', 120, 700, 840)),
    step(3, N, '02 · Quote', 'Carriers compete.', '',
         'Price and terms from their phone, as sealed offers that open together. No carrier sees another’s price.',
         phone('phone-alt-carrier', 340, 560, 400), sub_top=358),
    step(4, N, '03 · Compare', 'Side by side,', 'with the reasons.',
         'Price, transit time, waiting, penalties, cover and payment. Altavon suggests one and says why.', mac('mac-alt-split', 120, 700, 840)),
    step(5, N, '04 · Book', 'Award with', 'one click.',
         'The award is your confirmation, and the transport order follows.', mac('mac-alt-contract', 120, 700, 840)),
    step(6, N, '05 · Track', 'Follow the truck', 'to the signed CMR.',
         'The driver gets one link, no app. Photos and the signed CMR arrive as it happens.',
         mac('mac-alt-road', 88, 720, 740) + phone('phone-alt-driver', 770, 760, 230)),
    cta(7, N, 'Altavon · Ready to use', 'Still calling ten', 'carriers for a price?',
        'Free for 3 months. No card. You pay the carrier directly.', 'Request a pilot', 'dion-group.com/altavon',
        ALT_MARK.format(w=300, c='#fcf8f5')),
]

# ───────── Intro: products (02), Quote Agent (04), Altavon (05) ─────────
NI = 7
def axon_icon(k): return '<img src="axon-tile-white.png" style="width:54px" alt="">'
ICONS = [lambda: '<img src="axon-tile-white.png" style="width:54px" alt="">',
         lambda: QA_MARK.format(w=46, c='#fcf8f5'),
         lambda: ALT_MARK.format(w=56, c='#fcf8f5'),
         lambda: '<span style="font-size:36px;font-weight:600;color:#fcf8f5;letter-spacing:-.03em">Ae</span>']
PRODUCTS = [('Axon TMS', 'Truck yards, gate to dock', 'LIVE', '#3fbf98'), ('Quote Agent', 'Customer requests to offers', 'READY TO USE', '#7b5cf0'),
            ('Altavon', 'Road freight prices and booking', 'READY TO USE', '#7b5cf0'), ('Aegis', 'Logistics documents, read by AI', 'IN DEVELOPMENT', '#ff9f80')]
prod_rows = ''
for k, (t, d, st, col) in enumerate(PRODUCTS):
    y = 540 + k * 150
    prod_rows += (f'<div class="abs" style="left:89px;right:89px;top:{y}px;height:150px;border-top:1.5px solid rgba(22,19,29,.1);display:flex;align-items:center;gap:30px">'
                  f'<div style="width:92px;height:92px;border-radius:23px;background:#16131d;display:grid;place-items:center;flex:none">{ICONS[k]()}</div>'
                  f'<div><div style="font-size:46px;font-weight:500;letter-spacing:-.025em;line-height:1.1">{t}</div><div style="font-size:28px;color:#6e6874;margin-top:6px">{d}</div></div>'
                  f'<span class="pill" style="margin-left:auto;font-family:JB;height:48px;font-size:19px"><i style="background:{col}"></i>{st}</span></div>')
prod_rows += '<div class="abs" style="left:89px;right:89px;top:1140px;border-top:1.5px solid rgba(22,19,29,.1)"></div>'
intro = {
    'intro-02': f'''<section class="s light">{header(2, NI)}
<div class="eye" style="top:198px">01 · Our own</div>
<div class="h" style="top:242px">Products we build,<br>run and sell ourselves.</div>
{prod_rows}
<div class="sub" style="top:1166px;width:700px;font-size:30px;color:#6e6874">Running software of our own is how we learned to build yours.</div></section>''',
    'intro-04': f'''<section class="s light">{header(4, NI)}
<div class="eye" style="top:208px">Our own · Sales offers {pill('READY TO USE', 'purple')}</div>
<div class="h" style="top:262px">From the request<br><span class="g">to the offer.</span></div>
{word('Quote', 190, 452, 285)}{mac('mac-qa-lines', 88, 700, 840)}</section>''',
    'intro-05': f'''<section class="s light">{header(5, NI)}
<div class="eye" style="top:208px">Our own · Road freight {pill('READY TO USE', 'purple')}</div>
<div class="h" style="top:262px">One load. Many prices.<br><span class="g">One decision.</span></div>
{word('Altavon', 100, 452, 270)}{mac('mac-alt-offers', 88, 700, 760)}{phone('phone-alt-driver', 790, 760, 220)}</section>''',
}

# ───────── Highlight covers (1080 × 1080) ─────────
def hl(name, inner):
    return (f'<section class="s light" data-name="{name}" style="height:1080px"><div class="abs" style="left:100px;top:100px;width:880px;height:880px;border-radius:50%;'
            f'background:#16131d;display:grid;place-items:center">{inner}</div></section>')
hls = [hl('highlight-quote-agent.png', QA_MARK.format(w=380, c='#fcf8f5')), hl('highlight-altavon.png', ALT_MARK.format(w=520, c='#fcf8f5'))]

open('qa.html', 'w').write(page(qa))
open('alt.html', 'w').write(page(alt))
open('intro.html', 'w').write(page([f'<div data-name="{k}.png">{v}</div>' for k, v in intro.items()]))
open('hl.html', 'w').write(page(hls))
print('ok')

# ───────── Altavon Reel: frame for the film, and its cover (1080 × 1920) ─────────
def vhead():
    return ('<img class="hd" src="dg-dark.png" style="top:313px" alt=""><div class="brand" style="top:308px">Dion Group</div>')
VTOP = '''<div class="abs" style="left:0;right:0;top:470px;display:flex;justify-content:center"><div class="eye" style="position:static">Altavon · 55 seconds ''' + pill('READY TO USE', 'purple') + '''</div></div>
<div class="h big" style="left:0;right:0;top:548px;text-align:center">One load,<br><span class="g">many prices.</span></div>
<div class="word" style="left:105px;top:772px;font-size:270px">Altavon</div>'''
reel = [f'<section class="s v light" data-name="altavon-reel-frame.png">{vhead()}{VTOP}</section>',
        f'<section class="s v light" data-name="altavon-reel-cover.png">{vhead()}{VTOP}{mac("mac-alt-offers", 130, 1000, 800)}{phone("phone-alt-driver", 800, 1050, 240)}</section>']
open('reel.html', 'w').write(page(reel))
