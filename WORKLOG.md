# Work log

Newest first. Repo-only: listed in `_config.yml` `exclude`, so it is never published.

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
- Cartoon concepts: an original illustrated character (round red-brown glasses, plum headband, long dark curls, pearl earrings) based on Simone's features, not on any existing character. Two versions: `cartoon` (5.4s intro) and `cartoon-endcard` (7.2s, adds a QR tile). Timing is inspired by classic squash-and-stretch ball bounces; nothing is copied from any studio's characters, logos or shapes.
- QR code to `https://www.flownarrate.com/` (error correction H), SVG and PNG, ink on paper. Decoded back to the URL in a test, and again from the final frame of the end card in light and dark.

**Decisions and rules to remember**
- Every absolute URL uses `https://www.flownarrate.com` (QR included).
- antislop mode for this session was "After" (audit the finished copy, then fix chosen numbers).
- Anything with Simone's face is not committed or published without her say-so. Pushing publishes it.
- Pixar's name and look are only a reference for timing. Do not use any Pixar character, lamp, logo or sound.
- No bookings, TikTok or Instagram wording anywhere (see `CLAUDE.md`).

**Source for the logos.** `scripts/logo/` holds the page that draws each animation and the Playwright script that renders frames. See `STATUS.md` for how to rebuild.
