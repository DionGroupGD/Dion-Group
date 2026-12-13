#!/usr/bin/env bash
# Fetches the site's fonts and the Quote Agent / Altavon screens, and builds the device images the slides use.
# Run from this folder. Needs Python 3 with Pillow, Node with Playwright, and the 3D renderer in ../devices3d.
set -e; mkdir -p site dev
for f in commissioner-latin-wght-normal commissioner-latin-ext-wght-normal commissioner-greek-wght-normal jetbrains-mono-latin-wght-normal; do
  curl -sSf -o $f.woff2 https://dion-group.com/assets/site/fonts/$f.woff2; done
for p in assets/site/img/qa-home.webp assets/site/img/qa-lines.webp assets/site/img/qa-line.webp assets/site/img/qa-offer.webp assets/site/img/alt-offers.webp \
         altavon/site/client-new-laptop.jpg altavon/site/client-split-laptop.jpg altavon/site/contract-print-laptop.jpg altavon/site/client-road-laptop.jpg \
         altavon/site/carrier-quote-phone.jpg altavon/site/driver-phone.jpg assets/site/img/altavon-film.mp4; do
  curl -sSf -o site/$(basename $p) https://dion-group.com/$p; done
python3 - <<'PY'
import sys
from PIL import Image
sys.path.insert(0, '../frames'); import devframe
M = {'mac-qa-home': ('qa-home.webp', 'Quote Agent'), 'mac-qa-lines': ('qa-lines.webp', 'Quote Agent'), 'mac-qa-line': ('qa-line.webp', 'Quote Agent'),
     'mac-qa-offer': ('qa-offer.webp', 'Quote Agent'), 'mac-alt-offers': ('alt-offers.webp', 'Altavon'), 'mac-alt-new': ('client-new-laptop.jpg', 'Altavon'),
     'mac-alt-split': ('client-split-laptop.jpg', 'Altavon'), 'mac-alt-contract': ('contract-print-laptop.jpg', 'Altavon'), 'mac-alt-road': ('client-road-laptop.jpg', 'Altavon')}
for n, (f, app) in M.items():
    im, _ = devframe.device('mac', 'site/' + f, app=app); im.crop(im.getchannel('A').getbbox()).save(f'dev/{n}.png')
for src, out, col in [('../../../favicon-512x512.png', 'dg-dark.png', (22, 19, 29)), ('../../../favicon-512x512.png', 'dg-light.png', (252, 248, 245)),
                      ('../../../tms/assets/axon-tile.png', 'axon-tile-white.png', (252, 248, 245))]:
    t = Image.open(src).convert('RGBA'); t = t.crop(t.getbbox()); r, g, b, a = t.split()
    Image.merge('RGBA', tuple(ch.point(lambda v, c=c: c) for ch, c in zip((r, g, b), col)) + (a,)).save(out)
PY
echo "Phones: render carrier-quote-phone.jpg and driver-phone.jpg with ../devices3d (type 'phone', screen mode 'width', bg white),"
echo "then save the trimmed PNGs as dev/phone-alt-carrier.png and dev/phone-alt-driver.png."
