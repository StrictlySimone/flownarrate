# Status

Last updated: 2026-12-05. Repo-only (excluded from the published site).

## Live on flownarrate.com (merged to `main`)
- Search Console fixes on the FetchXML, formatDateTime and OData tool pages.
- Mobile fixes across all tool pages, Forms builder skip link, shorter dropdown labels.
- Sitemap, `llms.txt` and `DESIGN.md` updated to match.

## On the branch, not merged
Branch `ccr-8cf3223e-cqjyaj`. Nothing below is linked from any page.
- `assets/video/logo/`: Flow, Narrate and Karaoke wordmark animations, `flownarrate-qr.svg` and `.png`, and `ideas/` with nine more animations (2 to 8, 10 and 11) and `liquid/` with the six liquid ones (13 to 18); all end on `flow·narrate.com`, no QR for now).
- `scripts/logo/`: source to rebuild them.
- `WORKLOG.md`, `STATUS.md` and the `_config.yml` exclude lines.

Merging needs Simone to confirm and name flownarrate.com.

## Waiting on Simone
000. Her other videos are in the private `planning` repo, branch `videos` (see WORKLOG.md). Compare `flownarrate/videos/compare-duplicate-detection/toolkit` vs `skill` there and say which she prefers.
00. Compare `assets/video/compare/with-skill` and `without-skill` (same 20s explainer, two methods) and say which you prefer.
0. Rejected 2026-12-05 and deleted: ideas 1, 9 and 12. Direction: liquid carries the flow, so the next round should use liquid. Ending: `.com` after the wordmark, no QR yet.
1. Pick favourites (or ask for changes) from the three wordmark animations and the nine in `ideas/` and the six in `liquid/`. No faces (photo or cartoon): decided 2026-12-05.
2. Trade mark: decide whether to run a search and file (UK first). See `WORKLOG.md`.
3. Which editor she uses, in case WebM with transparency does not import. A ProRes or PNG-sequence export can be added.
4. Sound: none yet. A short sting could be added.

## Next steps
- Re-export Search Console around 2 to 16 Jan 2027 and compare with the 5 Dec exports (clicks, impressions, position on the OData, formatDateTime and FetchXML pages; mobile CTR).
- Check in Search Console whether `odata-filter-query-cheat-sheet.html` is indexed.
- Possible later: 1-second end-of-video version, vertical (1080x1920) versions for Shorts and Reels.

## Not done and why
- Microsoft Forms builder still starts its first field well down the page on phones (long "Before you start" section; a skip link was added instead).
- Expression builder dropdown still ellipsises a few options on narrow phones.
- Mobile checks were run in a simulated browser, not on a real phone.

## Rebuilding the logo assets
Needs Node with Playwright, ffmpeg, and for the QR the Python package `segno`.
1. `cd scripts/logo`, then render frames (step 3) into `f-<concept>-<theme>/`.
2. Encode with ffmpeg: MP4 `-c:v libx264 -pix_fmt yuv420p -crf 14`, transparent WebM `-c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 24 -auto-alt-ref 0` (use the `forlight` and `fordark` frames).
3. Wordmark concepts: `node render-wordmark.js A,B,C light,dark,forlight,fordark all`. Liquid set: `node render-liquid.js S1,S2 light,dark,forlight,fordark all` (frames go to `frames/l-<scene>-<theme>/`; delete afterwards). Idea animations: `node render-ideas.js S1,S2 light,dark,forlight,fordark all` (frames go to `i-<scene>-<theme>/`, encode as above).
4. QR: `segno.make('https://www.flownarrate.com/', error='h')`, saved with border 4, dark `#16161D`, light `#F6F5F1`.
Delete the `f-*` and `i-*` frame folders afterwards. The QR matrix is embedded in `ideas.htm`.
