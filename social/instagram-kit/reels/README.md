# Reels: Dion Group intro, Quote Agent, Altavon, Axon TMS

Four 1080×1920 Reels (21–28 s each) built from the real app screens on dion-group.com.
A camera moves over each screenshot, a cursor clicks the real buttons, rings point at what matters,
and big captions say what just happened. Every frame is rendered at 2160×3840 and downsized with
Lanczos, so text stays sharp after Instagram re-compresses it. The data in the screens is demo data,
and every Reel says so in its header ("REAL APP · DEMO DATA").

| Reel | Length | Story |
| --- | --- | --- |
| `intro` | 21.0 s | We build software, our own and yours → Axon, Quote Agent and Altavon slide in, three seconds each → what we build for clients → “What would you like to build?” |
| `qa` | 26.0 s | Request arrives → it reads it → every line matched → only unsure lines wait → one-click check → draft quote → end card |
| `alt` | 25.4 s | Three offers fan out → post the load once → carrier quotes on the phone → offers arrive, best fit suggested → award → driver link, truck on the map → end card |
| `axon` | 28.4 s | Which truck is loading? → wallboard → driver checks in from a QR → gate flags a mismatch → warehouse starts loading, live timer → CMR → six-state timeline → end card |

## Render

```bash
./prepare.sh                       # fetches screens, fonts and logos into ./a
python3 -m http.server 8123 &      # the page must be served, not opened from disk
node still.js qa 1.6,9.8,15.4 out/qa   # review stills (1x)
node render.js qa out/qa.mp4       # 30 fps, rendered at 2x, about 4 minutes per Reel
python3 sfx.py out/qa.mp4          # adds the click / key / pop sound layer -> out/qa-final.mp4
```

Needs Node with Playwright (Chromium), ffmpeg, and Python 3 with numpy and Pillow.
Each Reel is one file (`intro.js`, `qa.js`, `alt.js`, `axon.js`). Greek voice-over scripts, timed to the scenes, are in `voiceover.md`. Captions are plain strings in `caption(...)`
calls, so a Greek or German version is a copy of the file with new strings.

## Posting

- Upload the `-final.mp4`. In Instagram, add a track from the audio library and keep the original
  audio at about 30 to 40 %, so the clicks stay under the music.
- Cover: pick the hook frame (about 1.5 to 2.5 s in). It is built so the 3:4 grid crop keeps the
  headline.
- Keep the caption's first line as the hook; the full captions are below.

### Captions

**Intro** (post first, pin)
We build software. Our own, and yours.
Our own: Axon TMS runs truck yards from gate to dock. Quote Agent turns customer requests into draft quotes.
Altavon gets one load priced by many carriers. Yours: AI agents and chatbots, websites and online shops, apps and customer
portals, booking systems and product configurators. A short call, a clear proposal, and a team that stays.
In English, German or Greek. Link in bio.
#softwaredevelopment #customsoftware #aiagents #webdevelopment #greece

**Quote Agent**
Still typing quotes by hand?
Quote Agent reads your customer's request, finds every item in your catalogue and drafts the quote.
Your salesperson checks the unsure lines, one click each, and sends it. Nothing leaves without them.
Real app, demo data. Try it with your own files: link in bio.
#QuoteAgent #AI #B2BSales #Wholesale #Distribution #DionGroup

**Altavon**
One load. Many prices. One decision.
Post the load once. Carriers quote from their phone, offers arrive side by side, and Altavon suggests
the best fit with its reasons. Then the driver gets one link and you see the truck on the map.
Free for 3 months. No card. You pay the carrier directly. Link in bio.
#Altavon #RoadFreight #Logistics #Shippers #Transport #DionGroup

**Axon TMS**
Which truck is loading right now?
With Axon every desk sees the same truck: the driver checks in from a QR code, the gate flags a wrong
plate before the truck moves, the warehouse loads on a live timer, and the CMR is issued when the
documents clear. One record, every step timestamped.
Book a demo: link in bio.
#AxonTMS #YardManagement #Logistics #Warehouse #Trucking #DionGroup

## Credits

iPhone 17 Pro frame: `@bookklik/device-mockup-studio` (MIT). MacBook Pro 14 frame: `../frames`.
App screens, logos and fonts: dion-group.com.
