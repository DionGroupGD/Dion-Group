#!/usr/bin/env bash
# Fetches the real app screens, fonts and logos into ./a for the Reels. Run from this folder.
# Needs curl, npm (for the iPhone frame) and Python 3 with Pillow.
set -e; mkdir -p a; cd a
S=https://dion-group.com
for p in assets/site/img/qa-home.webp assets/site/img/qa-lines.webp assets/site/img/qa-line.webp assets/site/img/qa-offer.webp \
         altavon/site/en/client-new-laptop.jpg altavon/site/en/client-offers-monitor.jpg altavon/site/en/client-road-laptop.jpg \
         altavon/site/en/carrier-quote-phone.jpg altavon/site/en/driver-phone.jpg altavon/brand/altavon-light.svg \
         tms/assets/images/wallboard.webp tms/assets/images/gate.webp tms/assets/images/warehouse.webp tms/assets/images/axon-fullslot.webp \
         tms/assets/images/checkin.webp tms/assets/images/checkin-email.webp assets/site/img/axon-mark-light.png; do
  curl -sSf -o $(basename $p) $S/$p; done
for f in commissioner-latin-wght-normal commissioner-latin-ext-wght-normal commissioner-greek-wght-normal \
         jetbrains-mono-latin-wght-normal jetbrains-mono-latin-ext-wght-normal jetbrains-mono-greek-wght-normal; do
  curl -sSf -o $f.woff2 $S/assets/site/fonts/$f.woff2; done
# Inter (used only for text typed into the apps' input fields)
curl -sSf -o inter-latin.woff2 https://fonts.gstatic.com/s/inter/v21/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2
curl -sSf -o inter-greek.woff2 https://fonts.gstatic.com/s/inter/v21/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1pL7SUc.woff2
# iPhone 17 Pro frame (MIT, @bookklik/device-mockup-studio) and the MacBook Pro 14 frame from ../frames
npm pack @bookklik/device-mockup-studio --silent >/dev/null && tar xzf bookklik-device-mockup-studio-*.tgz package/packages/presets/artwork/iphone-17-pro.png
cp ../../frames/mbp14.png .
sed 's/fill="#000000"/fill="#ffffff"/g' altavon-light.svg > altavon-white.svg
python3 - <<'PY'
from PIL import Image
Image.open('package/packages/presets/artwork/iphone-17-pro.png').convert('RGBA').crop((141, 18, 884, 1518)).save('iphone-crop.png')
for col, name in [((252, 248, 245), 'dg-light.png'), ((22, 19, 29), 'dg-dark.png')]:
    t = Image.open('../../../../favicon-512x512.png').convert('RGBA'); t = t.crop(t.getbbox()); a = t.getchannel('A')
    Image.merge('RGBA', [Image.new('L', t.size, c) for c in col] + [a]).save(name)
ax = Image.open('axon-mark-light.png').convert('RGBA').crop((85, 64, 682, 704)); a = ax.getchannel('A').point(lambda v: 0 if v < 60 else v)
for col, name in [((22, 19, 29), 'axon-ink.png'), ((255, 255, 255), 'axon-white.png')]:
    Image.merge('RGBA', [Image.new('L', ax.size, c) for c in col] + [a]).save(name)
PY
rm -rf package bookklik-device-mockup-studio-*.tgz
echo "assets ready in ./a"
