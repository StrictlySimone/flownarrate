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
- Installed in this repo (`.claude/skills/`, hidden): `make-the-film` (a working method, no voice), `hyperframes`, `hyperframes-cli`, `media-use` (HyperFrames, Apache 2.0, from heygen-com/hyperframes) and `remotion-best-practices` (from remotion-dev/skills). Tested 6 Dec 2026: a 3s portrait test rendered with HyperFrames CLI 0.10.15 in about 11s and with Remotion in about 23s, both in this container.
- **Telemetry:** the HyperFrames skills tell the agent to send HeyGen a "usage note" (`npx hyperframes events ...`, linked to an account if signed in). Do not run it, and do not send Simone's details to HeyGen or anyone, unless she says yes. Set `DO_NOT_TRACK=1` when running the CLI.
- **Simone's verdict (6 Dec 2026): she prefers the make-the-film (skill) versions.** She tried HyperFrames on the salon video and did not like it (layers and layout looked bad; its safe area and type floor made cards small). Default to the make-the-film method with the canvas scene, audit script and soft SFX described in the planning repo READMEs. Only use HyperFrames if she asks.
- **Earlier assessment (before her verdict):** HyperFrames is the closer match (HTML and GSAP scenes like her toolkit, free local CLI, Node 22.19+ and ffmpeg; `media-use` covers music, sound effects and voiceover, some through a HeyGen account that may cost money, so check before using; her rule is no synthetic voice). Remotion is React and TypeScript, and its licence is free for individuals and small teams but needs a paid licence for larger companies (check https://www.remotion.dev/docs/license before using it for anything work-related).

## Checks before showing any video (Simone's request, 6 Dec 2026)
The redone videos had lots of overlaps and did not quite make sense. Before sending a video:
1. **Overlaps.** Look at a frame every second or at every beat. Nothing may sit on top of anything else by accident: stickers on cards, characters on captions, labels on lines, text on text. Overlap is only allowed when it is the point (a stamp on a card) and the text under it is not needed at that moment.
2. **Makes sense.** For each beat, say what the viewer sees and what it means. The picture must match the line being read. Each thing that appears must be caused by the one before, with the term appearing when the word is said. Cut anything that needs explaining.
3. **Captions.** Clear of characters and stickers, three lines at most, bottom area free of anything important.
4. **Check the delivered file**, not the source: decode it, take frames from it, check length and sound level.
5. Say plainly what was not checked (for example, that the sound was not heard).

## Voices (researched 6 Dec 2026; check current terms before relying on any of this)
- Current rule: no synthetic voice. Simone records her own voice (`voiceover-script.md`, then `add-voiceover.sh` in the planning repo's videos folder). Changing the rule is her call.
- Do not use cloned voices of real people or cartoon characters (Peter Griffin, South Park and similar). Those tutorials use voice cloning of copyrighted characters and actors; it risks takedowns, platform action and legal trouble, and does not fit a professional site.
- If she ever reconsiders: use a paid plan whose terms say commercial use is allowed, a stock voice (not a clone), keep the terms and receipt, and say in the description that the voice is AI.
- ElevenLabs (from its help centre): the free plan has no commercial licence and needs credit to "elevenlabs.io" or "11.ai" in the title; audio made during a paid subscription can be used commercially subject to its service terms; its music tool has separate terms that also bar free-plan commercial use. Murf says its paid plans include commercial rights including YouTube (its own claim). Microsoft Azure, Google Cloud and Amazon Polly were not checked.
- YouTube allows and can monetise AI narration; its concern is mass-produced, repetitive or template uploads. Sponsored or paid work counts as commercial use for most licences.
- HyperFrames `media-use` can make voiceover, some of it through a HeyGen account that may cost money. Ask first.
