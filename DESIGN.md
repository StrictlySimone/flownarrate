# FlowNarrate design notes

> Drafted by Claude from the live site during antislop audit 001 (Oct 2026). Each reason below is read from what the site already does, not a new direction. Simone: confirm, edit or delete any line that doesn't match your intent.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

Reading: a practitioner's blog and free-tool site. It has to make sense in the first screen to someone who has never heard of it, including a recruiter or another professional, as well as to Power Platform builders.

## Identity motif: a flow, explained

The site's one picture is a flow whose steps carry their plain name and the reason for them. The homepage hero draws it and lets the visitor change the claim to see who decides. Everything else stays quiet so that it stands out.

- **Flat, never 3D** (Simone, Dec 2026: the tilted 3D version "looks cheap"). No tilt, block edges or stacked shadows.
- Lines always touch the boxes they join. The route taken is solid pink and the other is dashed, so it never relies on colour alone.
- Earlier ideas that were tried and turned down: a side strip, a tabbed screenshot of the site on its own homepage, and showing posts, tools and video in tabs. They don't tell a visitor who Simone is or what the site does.

## Colour

- Tokens live once, at the top of `assets/site.css`. Use the variables, never raw hex, so light and dark mode both work.
- **Purple areas** (navigation, page headers, homepage hero, footer) swap the same tokens for light-on-purple values, so components need no special case inside them.
- **Accent:** `--succeeded` (plum in light, pink in dark) marks links and icons. `--pink` is the highlight on purple. `--amber` and `--blush` are only backgrounds for post pictures. `--ok`, `--warning` and `--failed` only carry status meaning.
- **Code blocks** stay dark in both themes.

## Typography

- **Atkinson Hyperlegible Next** for everything, and **Atkinson Hyperlegible Mono** for code and system names. The Braille Institute drew them for readers with low vision, so letters that look alike are easy to tell apart. That suits a site about being understood.
- No uppercase, letter-spaced mono labels. Headings are plain, with no coloured or italic word.
- Self-hosted in `assets/fonts/` with the licence beside them.

## Diagrams

- Diagram strokes and text use theme variables (`.fc-node`, `.fc-arrow`, `.fc-ok`, `.fc-warn`) so they stay visible in dark mode.
- **Stage lists (`.stages`)** replace an SVG when a diagram is a straight sequence with text in every box. HTML boxes on the graph-paper canvas, joined by a short vertical line, stack on every screen width, so the text never shrinks the way a scaled SVG does on a phone. The last stage takes `--ok` as its border because it is the finished state. Used on the DevOps post and the try and catch post (Dec 2026).

## Callouts

- The **left stripe** on `.callout` marks a narrator's aside: a note outside the main step-by-step. Plum by default, `--warning` when it asks the reader to stop and think first.
- On `.recreation` blocks the stripe colour is a status (red failed, green ok), never decoration.

## Layout

- **Homepage order:** who Simone is and one explained flow, credentials verified by Microsoft, about, latest posts, tools. The first screen answers who and what before it offers anything to click.
- **Other pages** open with a purple header holding the title and the page's own icon in a flat pink tile.
- **Latest narrations** are four pictures in uneven widths. Each picture shows the subject of the post (doors and a key, a try and a catch box, a filter, a date).
- Long posts have an "On this page" list beside the text on wide screens.
- On wide screens, tools with one result show it beside the fields.
- No arrows on links or buttons, except "← Back to FlowNarrate".
- The tools grid uses identical cards on purpose: the tools are peers.

## Motion and controls

- Motion: the homepage flow turns from system names to plain names once, then stays still. Otherwise only hover changes. All of it is off under `prefers-reduced-motion`, and the page is complete without JavaScript.
- Every control is at least 44px tall, and keyboard focus is a visible outline.
- On phones the menu button shows the word "Menu" next to the icon, and sections use 48px of vertical padding instead of 72px.
- Tool pages on phones (Dec 2026, from Search Console: mobile had a third of impressions and almost no clicks): the header is compacted (smaller icon, tighter spacing, no tagline above the tool) so the first field sits inside the first screen. Fields are 16px on phones and touch screens, or iPhone Safari zooms the page when one is tapped. Dropdown labels stay under about 23 charactersso the closed select never truncates.
- Breadcrumb and footer links are at least 44px wide as well as tall.
- The Microsoft Forms builder has a long "Before you start" section above the tool, so on phones a "Skip to the builder" link sits under its heading. Dropdown options use the function name plus a few words, and `text-overflow:ellipsis` covers the rare closed-state overflow.

## Screenshots

- Screenshots in `figure img` have an 8px rounded corner, the hairline border and a soft shadow (`--shot-shadow`, stronger in dark mode). Calm and flat otherwise: no tilt, device frame or gradient. Used on every page with screenshots (posts, and tool pages through `assets/tools.css`).

## Video page

- `video.html` uses the browser's own player with no autoplay or loop, the captions burned into the picture (no separate captions file, so nobody sees them twice), and the transcript (audio description marked in text) open by default under the player.
- It uses the page palette only. No motion beyond the player's own controls.

## Seasonal extras, December 2026

- Homepage only. The lights glow a few times, then stay lit; with reduced motion they never move. They are hidden from screen readers.
- One button turns the decorations off, and the choice is saved in the browser.
- Music never starts by itself. The tunes are out of copyright and played as notes in the browser, so there is no recording to license.
