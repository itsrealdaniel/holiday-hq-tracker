🎅 Holiday HQ: Live Santa Tracker

Follow Santa’s sleigh live on Christmas Eve with a 3D globe and a flat map, the sleigh’s speed, presents delivered, and when he arrives near you. The whole tracker is a single HTML file, so it is easy to host, fork and tweak.

Live site: https://holiday-hq-tracker.lovable.app

Features

• 3D globe and 2D map. Switch between a Three.js globe and a Leaflet map and watch the sleigh move between stops.
• Live information panel. Shows where Santa is heading (with a countdown), where he was last seen, presents delivered and opened, speed, distance travelled, airtime, local time and weather at each stop.
• Arrives near you. With your permission, the tracker works out how far Santa is from you and when he reached your area.
• Santa’s Village countdown. A launch screen with a countdown, plus preparation progress such as gifts loaded and gifts waiting.
• Stop cards. Each stop can show a Wikipedia summary, local Christmas traditions and the current local weather.
• Gift list. Visitors can write a gift list and send it to Santa.
• 22 languages. English (US and UK), Español, Français, Deutsch, Português, Italiano, Nederlands, Polski, Русский, Türkçe, 日本語, 한국어, 中文, العربية, עברית, हिन्दी, Bahasa Indonesia, Tiếng Việt, ไทย, Svenska and Română.
• Settings. Light, dark or system appearance, mph or km/h, snow effect, Streamer Mode and language.
• Installs like an app. Add it to the iPhone Home Screen with the Holiday HQ icon.
• Made to run smoothly. Lighter graphics on phones (with a slightly pixelated look) and on browsers without hardware acceleration.

How it works

The route is a schedule of about 550 stops, each with a name, coordinates, an arrival time (UTC) and a running total of presents delivered. For 2026 the flight starts on 24 December at 11:00 UTC and ends back at the North Pole at 10:14:15 UTC on 25 December.

The page checks the clock and finds the leg Santa is on. The previous stop is “Last Seen” and the next stop is “Heading for”. His position and the present count are worked out between the two, so everyone sees the same flight at the same moment.

Tech

Part	What it uses
Globe	Three.js r128
Map	Leaflet 1.9.4
Weather	Open-Meteo
Place summaries	Wikipedia REST API
Font	Inter (Google Fonts)
Hosting	Static file, built and hosted with Lovable

There is no build step and no framework.

Run it locally

Open holiday-hq.html in a browser, or serve the folder so the icon and manifest paths work:

npx serve .

Then visit the address it prints and open /holiday-hq.html.

Deploy

1. Put holiday-hq.html in your site’s public/ folder (on Lovable, that is the project’s public/ directory).
2. Put the icon files in the same public/ folder so they are served from the site root:
• apple-touch-icon.png (180×180)
• icon-192.png
• icon-512.png
• favicon.png
• manifest.webmanifest
3. Open /holiday-hq.html on your site.

On an iPhone, open the page in Safari, tap Share, then Add to Home Screen. If you change the icon later, delete the old shortcut and add it again, because iOS caches it.

Customise

• Route and times: edit the SCHEDULE_2026 array in the HTML.
• Languages: the built-in translations live in the hhqI18n script near the end of the file. Text without a built-in translation is translated online and saved in the browser. To turn that off, set window.HHQ_AUTOTRANSLATE = false before the script runs.
• Phone sharpness: change the pixel ratio in getGlobePixelRatio(). A lower number gives a chunkier look and runs faster.

Credits

• Santa icon by Magnific from Flaticon
• Map data and place summaries from Wikipedia contributors
• Weather from Open-Meteo

License

Add a license that suits you, such as MIT, before publishing.