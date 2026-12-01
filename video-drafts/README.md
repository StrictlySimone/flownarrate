# FlowNarrate videos

Videos for flownarrate.com. Kept in a private repo so drafts stay out of the public site.

Each video is a folder with its own source, render script and outputs.

## dataverse-keys-explained

Tables, keys, relationships, normalising and transactions in Dataverse, told through one example (expense claims). About 1 min 44 s, 1280 x 720, silent, with captions burned into the picture.

- `scene.html` draws every frame from a clock (`setTime(seconds)`), in the site's Run status palette and fonts.
- `cues.json` holds the captions. The SRT, voiceover script and transcript come from it.
- `render.cjs` captures frames with Playwright and encodes them with ffmpeg.
- `voiceover-script.md` and `transcript.md` (with audio description) are for recording and for the page.

Render: `NODE_PATH=$(npm root -g) node render.cjs` (needs Playwright and ffmpeg).

All names, emails and amounts in the video are made-up example data.
