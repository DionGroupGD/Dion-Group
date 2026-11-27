# Device image = screen content under a photographic frame (MacBook Pro 14", iPad Pro 12.9").
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).parent
FR = json.load(open(HERE / 'frames.json'))
FONT = '/usr/share/fonts/opentype/inter/Inter-{}.otf'
font = lambda w, s: ImageFont.truetype(FONT.format(w), s)

def cover(img, w, h, top=0):
    k = max(w / img.width, h / img.height); im = img.resize((round(img.width * k), round(img.height * k)), Image.LANCZOS)
    x = (im.width - w) // 2; return im.crop((x, 0, x + w, h)) if top == 0 else im

def glare(c):
    w, h = c.size; g = Image.new('L', (w, h), 0); d = ImageDraw.Draw(g)
    for i in range(0, 60):  # soft diagonal sheen from the top left
        d.polygon([(0, 0), (int(w * (.62 - i * .004)), 0), (0, int(h * (.95 - i * .006)))], fill=int(14 * (1 - i / 60)) + 0)
    white = Image.new('RGBA', (w, h), (255, 255, 255, 0)); white.putalpha(g); c.alpha_composite(white)

def mac_screen(img_path, w, h, app='Axon', bg=(243, 239, 233)):
    c = Image.new('RGBA', (w, h), bg + (255,)); mb = round(h * .0377)
    im = Image.open(img_path).convert('RGB'); c.paste(cover(im, w, h - mb), (0, mb))
    d = ImageDraw.Draw(c); d.rectangle([0, 0, w, mb], fill=(28, 28, 30, 245))
    fs = max(10, round(mb * .48)); x = round(w * .015); y = mb / 2
    d.text((x, y), app, font=font('Bold', fs), fill=(242, 242, 244), anchor='lm'); x += d.textlength(app, font=font('Bold', fs)) + fs * 1.3
    for t in ['File', 'Edit', 'View', 'Window', 'Help']:
        d.text((x, y), t, font=font('Medium', fs), fill=(242, 242, 244), anchor='lm'); x += d.textlength(t, font=font('Medium', fs)) + fs * 1.25
    d.text((w - round(w * .015), y), 'Tue 9:41', font=font('Medium', fs), fill=(242, 242, 244), anchor='rm')
    glare(c); return c

def ipad_screen(img_path, w, h, bg=(255, 255, 255)):
    c = Image.new('RGBA', (w, h), bg + (255,)); sb = round(h * .0234)
    im = Image.open(img_path).convert('RGB'); c.paste(cover(im, w, h - sb), (0, sb))
    d = ImageDraw.Draw(c); d.rectangle([0, 0, w, sb], fill=bg + (255,))
    fs = max(9, round(sb * .62)); y = sb / 2 + 1
    d.text((round(w * .02), y), '9:41  Tue 23 Sep', font=font('SemiBold', fs), fill=(17, 17, 17), anchor='lm')
    bw, bh = round(fs * 1.9), round(fs * .9); bx = w - round(w * .02) - bw; by = round(y - bh / 2)
    d.rounded_rectangle([bx, by, bx + bw, by + bh], radius=bh // 3, outline=(120, 120, 120), width=max(1, fs // 9))
    d.rounded_rectangle([bx + 2, by + 2, bx + bw - 2, by + bh - 2], radius=bh // 4, fill=(17, 17, 17))
    d.text((bx - fs * .5, y), '100%', font=font('SemiBold', fs), fill=(17, 17, 17), anchor='rm')
    glare(c); return c

def device(kind, img_path, **kw):
    f = FR[kind]; frame = Image.open(HERE / f['file']).convert('RGBA'); x0, y0, x1, y1 = f['hole']
    scr = (mac_screen if kind == 'mac' else ipad_screen)(img_path, x1 - x0, y1 - y0, **kw)
    out = Image.new('RGBA', frame.size, (0, 0, 0, 0)); out.paste(scr, (x0, y0)); out.alpha_composite(frame)
    return out, f
