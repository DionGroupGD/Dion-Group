# Services carousel (8 slides, 1080x1350) in the kit's look. Writes services.html; render with shot.js.
import sys
sys.path.insert(0, '../products')
from tpl import CSS, header, page

N = 8

def mac(src, left, top, w, pos='top center'):
    k = w / 1537
    return (f'<div class="dev" style="left:{left}px;top:{top}px;width:{w}px;height:{1104 * k:.0f}px">'
            f'<img src="{src}" style="position:absolute;left:{136 * k:.1f}px;top:{122 * k:.1f}px;width:{1266 * k:.1f}px;height:{822 * k:.1f}px;object-fit:cover;object-position:{pos};border-radius:{6 * k:.1f}px">'
            f'<img src="mbp14.png" style="position:absolute;left:0;top:0;width:{w}px"></div>')

def phone(src, left, top, h, sb='#fff', ink='#111'):
    k = h / 1500
    bar = (f'<div style="position:absolute;left:0;top:0;width:658px;height:89px;background:{sb};color:{ink}">'
           f'<div style="position:absolute;left:78px;top:30px;font:600 33px/1 Commissioner">9:41</div>'
           f'<svg style="position:absolute;right:62px;top:33px" width="150" height="26" viewBox="0 0 150 26" fill="currentColor"><rect x="0" y="16" width="7" height="9" rx="2"/><rect x="11" y="11" width="7" height="14" rx="2"/><rect x="22" y="6" width="7" height="19" rx="2"/><rect x="33" y="1" width="7" height="24" rx="2"/>'
           f'<path d="M66 9.5a20 20 0 0 1 27 0l-3 3a15.6 15.6 0 0 0-21 0z M71 14.6a13 13 0 0 1 17 0l-3 3a8.6 8.6 0 0 0-11 0z M76 19.7a5.6 5.6 0 0 1 7 0l-3.5 3.6z"/>'
           f'<rect x="104" y="3" width="38" height="20" rx="6" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="2.2"/><rect x="107.5" y="6.5" width="29" height="13" rx="3.5"/></svg></div>')
    return (f'<div class="dev" style="left:{left}px;top:{top}px;width:{743 * k:.1f}px;height:{h}px">'
            f'<div style="position:absolute;left:0;top:0;width:743px;height:1500px;transform:scale({k:.5f});transform-origin:0 0">'
            f'<div style="position:absolute;left:42px;top:32px;width:658px;height:1436px;border-radius:92px;overflow:hidden;background:{sb}">{bar}'
            f'<img src="{src}" style="position:absolute;left:0;top:89px;width:658px">'
            f'<div style="position:absolute;left:214px;bottom:16px;width:230px;height:9px;border-radius:5px;background:rgba(17,17,17,.85)"></div></div>'
            f'<img src="iphone-crop.png" style="position:absolute;left:0;top:0;width:743px;height:1500px"></div></div>')

def chips(items, top):
    return f'<div class="abs" style="left:89px;top:{top}px;display:flex;gap:12px;flex-wrap:wrap;width:900px">' + ''.join(
        f'<span class="pill" style="letter-spacing:.02em;font-size:22px;font-weight:500"><i style="background:{c}"></i>{t}</span>' for t, c in items) + '</div>'

ICON = {
    'cal': '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    'cube': '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>',
    'plug': '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/></svg>',
    'doc': '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
    'bag': '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M5 8h14l-1 13H6z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>',
    'truck': '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
}

S = []
# 1. cover: the hook, backed by real work
S.append(f'''<section class="s light">{header(1, N)}
<div class="eye" style="top:198px">What we build</div>
<div class="h big" style="top:244px;--hb:112px">Whatever you<br>imagine,</div>
<div class="word" style="left:84px;top:472px;font-size:150px;padding-bottom:14px">we build it.</div>
<div class="sub" style="top:668px;width:900px">Websites, custom software, apps and AI.<br>Designed and built by one team in Greece.</div>
{mac('shots/dg-desktop.png', 40, 800, 740)}
{phone('shots/alt-mobile.png', 778, 790, 500)}</section>''')
# 2. websites
S.append(f'''<section class="s light">{header(2, N)}
<div class="eye" style="top:198px">01 · Websites &amp; shops</div>
<div class="h" style="top:242px">Websites and shops.<br><span class="g">Fast, and easy to run.</span></div>
<div class="sub" style="top:450px;width:900px">Company sites, online shops, booking and customer portals, in English, German or Greek. This site and Altavon’s are ours.</div>
{chips([('EN · DE · ΕΛ', '#7b5cf0'), ('Connects to your systems', '#3fbf98'), ('Easy to manage', '#ff9f80')], 646)}
{mac('shots/alt-site.png', 40, 780, 760)}
{phone('shots/dg-mobile.png', 780, 762, 520, sb='#fdeee6')}</section>''')
# 3. custom software
S.append(f'''<section class="s light">{header(3, N)}
<div class="eye" style="top:198px">02 · Custom software</div>
<div class="h" style="top:242px">Software shaped<br><span class="g">around your work.</span></div>
<div class="sub" style="top:450px;width:900px">When no ready-made tool fits, we build the one that does. Like Axon TMS, which runs truck yards from gate to dock.</div>
{chips([('Your workflow', '#7b5cf0'), ('Your data', '#3fbf98'), ('Built to last', '#ff9f80')], 646)}
{mac('wallboard.webp', 120, 740, 840, 'top center')}</section>''')
# 4. apps and portals
S.append(f'''<section class="s light">{header(4, N)}
<div class="eye" style="top:198px">03 · Apps &amp; portals</div>
<div class="h" style="top:242px">Apps and portals<br><span class="g">for your customers.</span></div>
<div class="sub" style="top:450px;width:910px">On the phone, nothing to install: a driver checks in from a QR code, a carrier sends a price, a client follows the truck.</div>
{phone('checkin.webp', 60, 690, 600, sb='#ffd2b4')}
{phone('carrier-quote-phone.jpg', 375, 660, 640)}
{phone('driver-phone.jpg', 722, 690, 600)}</section>''')
# 5. AI agents
S.append(f'''<section class="s light">{header(5, N)}
<div class="eye" style="top:198px">04 · AI agents</div>
<div class="h" style="top:242px">AI that reads,<br><span class="g">so nobody retypes.</span></div>
<div class="sub" style="top:450px;width:910px">Agents and chatbots that answer customers, read documents and prepare work in your systems, with your data and clear limits. Like Quote Agent.</div>
{mac('qa-line.webp', 120, 740, 840, 'left top')}
<div class="abs" style="left:640px;top:690px;background:#16131d;color:#fff;border-radius:22px;padding:18px 24px;font-size:24px;font-weight:500;box-shadow:0 20px 40px rgba(22,19,29,.28)"><span style="font-family:JB;font-size:17px;letter-spacing:.14em;color:#D4FF3A">BEST MATCH · AI 82%</span><br>From your own catalogue</div></section>''')
# 6. and more
rows = [('cal', 'Booking systems', 'Bookings online, day and night'), ('cube', 'Product configurators', '2D or 3D, with a price straight away'),
        ('plug', 'ERP integration', 'Connect the systems you already use'), ('doc', 'Document automation', 'Invoices, orders and CMRs read for you'),
        ('bag', 'Online shops', 'Sell online, easy to manage'), ('truck', 'Logistics software', 'Yards, warehouses and transport')]
cards = ''.join(f'<div class="card" style="top:{520 + i * 116}px;height:100px"><div class="ic">{ICON[ic]}</div><div><div class="t">{t}</div><div class="d">{d}</div></div></div>' for i, (ic, t, d) in enumerate(rows))
S.append(f'''<section class="s light">{header(6, N)}
<div class="eye" style="top:198px">05 · And more</div>
<div class="h" style="top:242px">And whatever<br><span class="g">you have in mind.</span></div>
<div class="sub" style="top:444px;width:900px;font-size:30px">Tell us the problem. We’ll tell you what we’d build.</div>
{cards}</section>''')
# 7. how we work
steps = [('01', 'A short call', 'We listen to what slows you down.'), ('02', 'A clear proposal', 'Scope, budget and timeline, before anything is built.'),
         ('03', 'We build it', 'Real software, designed with care and built to last.'), ('04', 'We stay with you', 'Launch, support and improvements after.')]
cards = ''.join(f'<div class="card" style="top:{500 + i * 168}px;height:146px;align-items:center"><div class="ic" style="background:linear-gradient(135deg,#f5bbbb,#c0b2f7,#a2dfcb)"><span style="font-family:JB;font-size:22px;font-weight:600;color:#16131d">{n}</span></div><div><div class="t">{t}</div><div class="d" style="font-size:24px">{d}</div></div></div>' for i, (n, t, d) in enumerate(steps))
S.append(f'''<section class="s light">{header(7, N)}
<div class="eye" style="top:198px">How we work</div>
<div class="h" style="top:242px">From an idea<br><span class="g">to running software.</span></div>
{cards}</section>''')
# 8. call to action
S.append(f'''<section class="s dark">{header(8, N, dark=True)}
<div class="eye" style="top:420px">Start a project</div>
<div class="h big" style="top:468px;color:#fcf8f5">What would you<br>like to build?</div>
<div class="sub" style="top:720px;width:880px">Tell us in a message, in English, German or Greek. No brief, no jargon needed.</div>
<div class="cta" style="top:900px;background:linear-gradient(90deg,#f5bbbb,#e6bbe5,#c0b2f7,#abd1d8,#a2dfcb)">dion-group.com/contact →</div>
<div class="mono" style="left:90px;top:1010px">A short call · a clear proposal · a team that stays</div></section>''')

open('services.html', 'w').write(page(S))
print('slides', len(S))
