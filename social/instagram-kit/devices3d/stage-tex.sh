#!/usr/bin/env bash
# Copies the screen images the jobs use into tex/ (run from this folder).
set -e; R=../../..; mkdir -p tex
cp $R/tms/assets/{wallboard,dashboard,gate,warehouse,docs,slot-record,public-slot-mobile,checkin,checkin-email}.webp tex/
cp $R/amphora-preview-78dd1e10/assets/images/ipad/{product,fill,pallet,review}.webp tex/
cp $R/amphora-preview-78dd1e10/assets/images/food/peach-halves-syrup.webp tex/peach.webp
echo "Screens that exist only on the new site (chat, booking, AI agent, Amphora page, website): add them as tex/crop-<slide>.png"
