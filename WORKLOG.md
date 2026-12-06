# Work log

Newest first. Repo-only: listed in `_config.yml` `exclude`, so it is never published.

## 2026-12-06: ending changed, rejected ideas removed

Simone's note: the ending repeated the name (`flow·narrate` and `flownarrate.com` underneath), and the QR code is not needed yet. Changed: no domain line and no QR. After `flow·narrate` finishes, `.com` appears right after it in the soft ink colour, so the wordmark completes the address (`flow·narrate.com`). The whole line is centred. Ideas 1, 9 and 12 were rejected and deleted; the nine kept ideas were re-rendered (5.2s each, 36 video files plus the overview sheet in `assets/video/logo/ideas/`). The old versions with the QR are in git history. The QR files (`assets/video/logo/flownarrate-qr.svg` and `.png`) stay for later use, and the renderer still holds the QR matrix.

## 2026-12-05 (later): twelve idea animations

Simone asked for at least ten ideas, built, with no faces. Rules she set: each must say `flownarrate.com`, and something must flow and something must narrate.

Built twelve, all 1920x1080 at 30fps, 5.6s, ending on the same lockup (`flow·narrate`, `flownarrate.com`, QR code with "Scan to visit"): 1 Glasses (gaze reads the word), 2 Headband ribbon, 3 Curl, 4 Pearl, 5 Caption cue, 6 Voice to type, 7 Mic pop, 8 Audio description bar, 9 Flow chart, 10 Run status (uses the site's `--ok`, `--warning` and `--succeeded` colours), 11 Pipe, 12 Browser. Each has light and dark MP4 and transparent WebM for light and dark footage. Files are in `assets/video/logo/ideas/`, with `flownarrate-ideas-overview.png` as a contact sheet.

**Simone's feedback on the twelve ideas.** Rejected: 1 Glasses, 9 Flow chart, 12 Browser. Kept for now: 2, 3, 4, 5, 6, 7, 8, 10, 11. Her direction: the flow should be a liquid ("liquid carries flow"). Idea 11 (Pipe) and the plum fills in 2, 3 and 10 are the closest so far. Next round should lean on liquid: ink or paint pouring, a drop falling into water, liquid filling the letters, a wave level rising inside the word. Still no faces.

Bug caught while checking frames: helper functions reset alpha, so shapes meant to fade stayed on screen (flow chart, run status, browser). Fixed by multiplying the current alpha.

Also answered: what the name means to someone who knows nothing about the site, and whether to register a trade mark (UK). Summary of the advice: not legal advice, search the UK, EU and US registers first, register the word mark in classes 41 and 42 (and 9 if it applies), use the TM symbol until registered, and book a trade mark attorney's check.

## 2026-12-05: search review, tool page fixes, mobile fixes, animated logos

**Why.** Simone asked whether the site needs a redesign. Three Search Console exports (13 Oct to 3 Dec 2026) were read first.

**What the data said**
- Whole site: 23 clicks from 1,624 impressions (about 1.4% CTR). Impressions rose from about 15 a day to 80 to 180 a day from 26 Nov. Average position mostly 15 to 35.
- Best pages: Adaptive Card builder (7 clicks, 84 impressions, position 14), Forms pre-filled links post (5 clicks, 276 impressions, position 13), homepage (branded searches).
- Biggest gaps (many impressions, almost no clicks, page 3 to 4): OData filter query builder (385 impressions), formatDateTime generator (249), FetchXML builder (220).
- Google AI features: 138 impressions, 5 clicks. Mostly the Forms post and the Adaptive Card builder.
- Mobile: 604 impressions, 3 clicks, average position 32 (desktop 1,015 impressions, 20 clicks, position 25).
- OData cheat sheet page did not appear in the Pages export at all. Worth checking whether it is indexed.

**Decision.** No redesign: too little traffic to judge a design, and the pages that already rank are the ones getting clicks. Fix the three gap pages and leave the pages that are working alone. Re-export Search Console in 4 to 6 weeks.

**Changes (all merged to `main`)**
- `2551e0f` Tool pages: answer-first "What is" sections, a single-letter format table (formatDateTime), a query options table (OData), a common operators table (FetchXML), sharper meta descriptions, sitemap `lastmod` and `llms.txt` lines.
- `a95aa42` Copy audit fixes (antislop After mode): source link for the format strings (checked against Microsoft Learn), cut a filler line, clearer `like` row.
- `b898e7c` Mobile review: compact phone header so the first field sits inside the first screen, 16px fields (iPhone Safari zoom), shorter AND/OR labels, 44px breadcrumb and footer links, SharePoint operator row stacks, mono font for dropdowns. `DESIGN.md` updated.
- `9a37932` Forms builder "Skip to the builder" link on phones, shorter expression builder labels with ellipsis.
- Checks run each time: `scripts/check_head.py`, sitemap and feed parse, 320/375/768/1280px in light and dark, axe-core (no violations).

**Animated logos (on branch, not merged)**
- `3108c8c` Three wordmark concepts: Flow (dot streams in on a wave), Narrate (voice waveform collapses into the dot), Karaoke (bouncing ball reads the word). 1920x1080, 30fps. MP4 light and dark, transparent WebM for light and dark footage, static PNGs.
- Photo-based concepts (avatar lockup, voice ring, dot opens into a photo) were built and shown, then dropped: Simone does not want real photos used. They were never committed.
- Cartoon concepts: an original illustrated character was built (two versions, one with a QR end card). Simone said it looked nothing like her, so it was removed. A flat vector cartoon drawn from a description is not a reliable likeness; do not retry without a different approach and her agreement.
- QR code to `https://www.flownarrate.com/` (error correction H), SVG and PNG, ink on paper. Decoded back to the URL in a test, and again from the final frame of the end card in light and dark.

**Decisions and rules to remember**
- Every absolute URL uses `https://www.flownarrate.com` (QR included).
- antislop mode for this session was "After" (audit the finished copy, then fix chosen numbers).
- No faces: no real photos and no cartoon of Simone. Anything with her face is not committed or published without her say-so. Pushing publishes it.
- Pixar's name and look are only a reference for timing. Do not use any Pixar character, lamp, logo or sound.
- No bookings, TikTok or Instagram wording anywhere (see `CLAUDE.md`).

**Source for the logos.** `scripts/logo/` holds the page that draws each animation and the Playwright script that renders frames. See `STATUS.md` for how to rebuild.

**Liquid animations (2026-12-06, on branch, not merged)**
- Built the six liquid ideas as 13 to 18: ink pour, rising liquid, drop into water, pouring into letters, wave line, liquid dot. Goo filter (blur plus alpha threshold) makes the plum liquid merge. Each runs 5.2s, ends on `flow·narrate.com` (the `.com` fades in after the wordmark), no QR and no repeated domain line.
- Files in `assets/video/logo/liquid/` (own folder with a README; moved out of `ideas/`): light and dark MP4, transparent WebM for light and dark footage, plus `flownarrate-ideas-liquid-overview.png`. Source: `scripts/logo/liquid.htm` and `render-liquid.js`.
- Fixed before rendering: the liquid dot in 18 settled larger than the wordmark dot; it now lands at the exact size.

**make-the-film skill and comparison (2026-12-06, on branch, not merged)**
- Added the make-the-film skill (Apache-2.0, from the public repo JamesDimachkie/make-the-film) to `.claude/skills/make-the-film/` (`SKILL.md`, `TOOLING.md`, `LICENSE`). Read, not executed. The folder is hidden so Pages never publishes it.
- Made one 20s explainer ("expense claim approval", from the approval-flow post) twice for comparison: `assets/video/compare/without-skill/` and `with-skill/`. Both decode cleanly, 600 frames, 20.0s, audio about -21 LUFS with -3 dB peak. I could not listen to the sound. Source in `scripts/film/`.
- Note: these MP4s sit under `assets/`, so they are published at their URLs once merged, though nothing links to them.

**Next time, talk about (2026-12-06)**
- Which of the six liquid animations (`assets/video/logo/liquid/`) and the earlier ones she likes; possible tweaks: lighter water band in 15, smoother wave in 17.
- The compare folder: `assets/video/compare/with-skill` vs `without-skill`. She meant a different skill (an HTML-based video one) used for her coffee shop and data videos, kept in a "videos" repo I could not find. Need the repo link or the skill name, then redo the explainer a third way in a new folder.
- Still not merged to `main`: all logo work, compare videos, logs. Needs her confirmation naming flownarrate.com.

**Where Simone's other videos are (read this first when she mentions videos)**
- Her explainer videos (coffee shop = `dataverse-keys-explained`, hair salon = `duplicate-detection-explained`, `coalesce-explained`, and others) are NOT in this repo. They live in the private repo `StrictlySimone/planning`, branch `videos`, folder `flownarrate/videos/`. They are made with her own HTML toolkit (`_kit/`: `scene.html` drawn from a clock, rendered with Playwright and ffmpeg), vertical 1080x1920, dark and cartoony (`STYLE.md`). Attach the repo with `add_repo`, then `git fetch --depth=1 origin videos`.
- When she says "the other skill" or "the HTML thing", she means that toolkit, not make-the-film.
- 2026-12-06: built `flownarrate/videos/compare-duplicate-detection/` on the `videos` branch (`toolkit/` = her existing salon video, `skill/` = make-the-film remake). Waiting on which she prefers; if the skill one, redo the coffee shop video the same way.
- She also asked for other popular video skills (searched with SearchSkills; see the chat).

**Video notes saved as a skill (2026-12-06)**
- Added `.claude/skills/flownarrate-video/SKILL.md`: where her videos live, HyperFrames (her words; the Halloween video's metadata says `hyperframes_version=0.8.214`), what is installed, and her checks (no accidental overlaps, must make sense, captions clear). Read it before any video work.
- My own skill-version duplicate detection video had some overlaps too (stickers on the card edge around 10 to 13s, stamp over names). Re-check it with the new list before she judges it.

**HyperFrames and Remotion installed and tested (2026-12-06)**
- Installed into `.claude/skills/`: `hyperframes`, `hyperframes-cli`, `media-use` and `remotion-best-practices`. Test renders worked here (HyperFrames about 11s, Remotion about 23s for 3s of 1080x1920). Assessment and the telemetry warning are in `.claude/skills/flownarrate-video/SKILL.md`. Recommendation: HyperFrames.

**Voices note (2026-12-06):** explained how Peter Griffin and South Park style voices are made (voice cloning) and why not to use them; researched commercial-use terms for text-to-speech. Saved in `.claude/skills/flownarrate-video/SKILL.md` under "Voices". Rule stays: no synthetic voice unless Simone changes it.

**Coffee shop and coalesce remade with make-the-film (2026-12-06)**
- Both are in the private `planning` repo, branch `videos`: `flownarrate/videos/compare-dataverse-keys/` and `compare-coalesce/` (each has `toolkit/` = her existing video, `skill/` = the remake; shared code in `compare-shared/`). With the salon one, all three videos now have a toolkit-vs-skill pair. Overlap audit clean on all three; sound not heard.
- Waiting on her: which method she prefers; whether to try HyperFrames for a third version.

**Video method decision (2026-12-06)**
- Third version of the salon duplicate detection video made with HyperFrames (`planning` repo, `videos` branch, `compare-duplicate-detection/hyperframes/`). Simone did not like it: the layers and layout looked bad. She prefers the make-the-film (skill) versions.
- Default for future video work: the make-the-film method (canvas scene, overlap audit, soft SFX). Do not use HyperFrames unless she asks. Recorded in `.claude/skills/flownarrate-video/SKILL.md`.
- Open: whether to redo any other videos, and whether the skill versions replace the toolkit ones.

**Logo sound (2026-12-06)**
- Added `assets/video/logo/liquid-with-sound/` (ideas 13 to 18, light and dark MP4, quiet sound at -20 dB peak) and `scripts/logo/make-liquid-sfx.py`. Sound not heard; timings from motion analysis. Simone said the video sound effects were a bit loud, so these are deliberately quieter; check with her.
- Simone mentioned "Jimmy never turned up": unclear what this refers to; ask next time.
