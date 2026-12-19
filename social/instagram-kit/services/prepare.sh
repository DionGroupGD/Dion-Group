#!/usr/bin/env bash
# Collects what the services carousel needs into this folder. Run ../reels/prepare.sh first.
set -e; cd "$(dirname "$0")"; mkdir -p shots out
A=../reels/a
cp $A/commissioner-latin-wght-normal.woff2 $A/commissioner-latin-ext-wght-normal.woff2 $A/commissioner-greek-wght-normal.woff2 \
   $A/jetbrains-mono-latin-wght-normal.woff2 $A/dg-dark.png $A/dg-light.png $A/mbp14.png $A/iphone-crop.png \
   $A/wallboard.webp $A/qa-line.webp $A/carrier-quote-phone.jpg $A/checkin.webp $A/driver-phone.jpg .
cp $A/jetbrains-mono-greek-wght-normal.woff2 .
node cap.js; node cap-gr.js     # dion-group.com and the Altavon site, English and Greek, desktop and phone (cookie banner declined)
python3 gen.py en && python3 gen.py gr
node shot.js 2 services.html services && node shot.js 2 services-gr.html gr   # 2x PNGs in out/; downsize to 1080x1350
