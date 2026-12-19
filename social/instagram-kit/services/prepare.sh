#!/usr/bin/env bash
# Collects what the services carousel needs into this folder. Run ../reels/prepare.sh first.
set -e; cd "$(dirname "$0")"; mkdir -p shots out
A=../reels/a
cp $A/commissioner-latin-wght-normal.woff2 $A/commissioner-latin-ext-wght-normal.woff2 $A/commissioner-greek-wght-normal.woff2 \
   $A/jetbrains-mono-latin-wght-normal.woff2 $A/dg-dark.png $A/dg-light.png $A/mbp14.png $A/iphone-crop.png \
   $A/wallboard.webp $A/qa-line.webp $A/carrier-quote-phone.jpg $A/checkin.webp $A/driver-phone.jpg .
node cap.js        # screenshots of dion-group.com and the Altavon site, desktop and phone (cookie banner declined)
python3 gen.py     # writes services.html
node shot.js 2     # out/services-01.png ... at 2x; downsize to 1080x1350 for Instagram
