---
name: flownarrate-video
description: Simone's notes for any FlowNarrate video work. Where her videos live, how they were made, which video skills exist, and the checks to run before showing a video (overlaps, makes sense). Read before making, remaking or comparing a video.
---

# FlowNarrate video notes

## Where things are
- Her explainer videos are in the private repo `StrictlySimone/planning`, branch `videos`, folder `flownarrate/videos/`. Attach it with `add_repo`, then `git fetch --depth=1 origin videos`. They are not in the site repo.
- Examples: coffee shop = `dataverse-keys-explained`, hair salon = `duplicate-detection-explained`, `coalesce-explained`. Style rules are in `flownarrate/videos/STYLE.md` there (dark, cartoony, vertical 1080x1920, silent with word-by-word captions, no synthetic voice ever).
- Logo animations and the 20s approval-flow comparison are in this repo under `assets/video/`.

## How they were made (Simone says: HyperFrames)
- Simone says HyperFrames (HeyGen, HTML to video) is the skill she used. Evidence: the Halloween audio-described video in the planning repo carries `hyperframes_version=0.8.214` in its metadata.
- The vertical explainers in `flownarrate/videos/` have their own HTML toolkit (`_kit/`, scene.html drawn from a clock, Playwright and ffmpeg) with no mention of HyperFrames in the files. Treat "the HTML thing" as that toolkit and HyperFrames together, and ask only if it matters.
- Installed in this repo: `make-the-film` (a working method, no voice). HyperFrames and Remotion are not installed.

## Checks before showing any video (Simone's request, 6 Dec 2026)
The redone videos had lots of overlaps and did not quite make sense. Before sending a video:
1. **Overlaps.** Look at a frame every second or at every beat. Nothing may sit on top of anything else by accident: stickers on cards, characters on captions, labels on lines, text on text. Overlap is only allowed when it is the point (a stamp on a card) and the text under it is not needed at that moment.
2. **Makes sense.** For each beat, say what the viewer sees and what it means. The picture must match the line being read. Each thing that appears must be caused by the one before, with the term appearing when the word is said. Cut anything that needs explaining.
3. **Captions.** Clear of characters and stickers, three lines at most, bottom area free of anything important.
4. **Check the delivered file**, not the source: decode it, take frames from it, check length and sound level.
5. Say plainly what was not checked (for example, that the sound was not heard).
