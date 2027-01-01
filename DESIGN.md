# FlowNarrate design notes

> Drafted by Claude from the live site during antislop audit 001 (Oct 2026). Each reason below is read from what the site already does, not a new direction. Simone: confirm, edit or delete any line that doesn't match your intent.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

Reading: a practitioner's blog and free-tool site. It has to make sense in the first screen to someone who has never heard of it, including a recruiter or another professional, as well as to Power Platform builders.

## The look, and why

Clean, light and professional (Simone, 29 Dec 2026). Simone said the earlier homepage "looks clearly AI". It had a large purple banner, pink boxes, a strip of badges and cartoon picture tiles.

- A slim purple bar at the top. Everything below it is plain paper with dark text.
- The photo of Simone is round (Simone prefers it) and level with the heading.
- Big, clear headings. Lists with one line above each entry, instead of cards.
- Purple and pink are used for the bar, links, the main button, the icons, and one full-width purple band on the homepage behind "What the system says". Simone found the version without them too plain.
- **Icons are back** (Simone likes them): one line drawing per post and tool, in plum, straight on the page and big enough to see. They are hidden from screen readers because the title beside them says the same.
- **Easy to read with low vision comes first:** text contrast of at least 7:1, 18px text or larger for reading, links always underlined, and nothing lost at 200% text or 400% zoom.
- "What the system says" and "What it means" stays on the homepage as a real table.
- **Turned down, do not bring back:** icons in coloured tiles, gradients, grids of matching cards, picture tiles for posts, a tilted 3D panel ("looks cheap"), a flow diagram with a slider ("doesn't make much sense"), and tabs on the homepage.

## Colour

- Tokens live once, at the top of `assets/site.css`. Use the variables, never raw hex, so light and dark mode both work.
- **On the Maps & Songs landing page the bar is green**, to match the app (Simone, 29 Dec 2026). `assets/landing.css` changes the tokens; every other page keeps purple.
- **The purple bar** at the top swaps the same tokens for light-on-purple values, so the menu needs no special case.
- **Accent:** `--succeeded` (plum in light, pink in dark) marks links and the main button. `--ok`, `--warning` and `--failed` only carry status meaning.
- **Code blocks** stay dark in both themes.

## Typography

- **Atkinson Hyperlegible Next** for everything, and **Atkinson Hyperlegible Mono** for code and system names. The Braille Institute drew them for readers with low vision, so letters that look alike are easy to tell apart. That suits a site about being understood.
- No uppercase, letter-spaced mono labels. Headings are plain, with no coloured or italic word.
- Nothing is smaller than 15px, including words inside drawings, at the size they really show. Words on buttons and code are 16px or more.
- A heading that opens with a quote mark takes the class `hang-quote`, so the mark sits in the margin and every line starts on the same edge.
- Self-hosted in `assets/fonts/` with the licence beside them.

## Diagrams

- Diagram strokes and text use theme variables (`.fc-node`, `.fc-arrow`, `.fc-ok`, `.fc-warn`) so they stay visible in dark mode.
- **Diagrams that branch** are drawn top to bottom, about 320 wide, with 16px words on two lines where needed, so a phone shows all of it without scrolling sideways (Jan 2027: the words in the wide ones showed at 8 to 11px).
- **Stage lists (`.stages`)** replace an SVG when a diagram is a straight sequence with text in every box. HTML boxes on the graph-paper canvas, joined by a short vertical line, stack on every screen width, so the text never shrinks the way a scaled SVG does on a phone. The last stage takes `--ok` as its border because it is the finished state. Used on the DevOps post and the try and catch post (Dec 2026).

## Callouts

- The **left stripe** on `.callout` marks a narrator's aside: a note outside the main step-by-step. Plum by default, `--warning` when it asks the reader to stop and think first.
- On `.recreation` blocks the stripe colour is a status (red failed, green ok), never decoration.

## Layout

- **Homepage order:** who Simone is with the photo level with the heading, latest posts, the before and after table, tools, then about with the Microsoft credentials.
- **Other pages** open with the title on plain paper.
- **Posts** are a list everywhere: icon, title, one sentence, date.
- Long posts have an "On this page" list beside the text on wide screens.
- On wide screens, tools with one result show it beside the fields.
- No arrows on links or buttons, except "← Back to FlowNarrate".
- Tools are a list: icon, name, what it does, which product it is for.

## Motion and controls

- Motion: hover changes only, the seasonal lights, and the journey on `maps-and-songs/index.html`. That page is allowed to be lively (Simone, 29 Dec 2026): one drawing that moves, plays once for about 22 seconds, can be paused, and stays still under reduced motion until someone presses Play. It also has a soft tune that only plays when its button is pressed, and stops when the tab is hidden. Its colours are the app's, in `assets/landing.css`. All of it is off under `prefers-reduced-motion`, and the page is complete without JavaScript.
- Further down the same page, phones turn towards you and labels, flags and numbers jump out once, the first time they are scrolled to (Simone, 29 Dec 2026: "jumpy outy kind of cinematic animations and friendly"). `landing.js` adds the class `moves` only when the device allows movement. Without it, everything is simply there. Nothing loops and nothing moves on other pages.
- That page starts with the problem (a minute is hard to feel), then the video, then four numbered steps. The bar at the top carries a yellow Open app button. The tall sunrise-to-night video comes first, beside its words, and the longer widescreen one sits under it. Each has its own transcript and described version. Both Open Maps & Songs buttons are yellow, never the site purple. No carousels: they hide things. No bento grids.
- **Icons in the browser tab:** `favicon.svg` is the f and pink dot from the logo on dark purple, with `favicon.ico` and `apple-touch-icon.png` made from it. The Maps & Songs page and app use the app's own icon, a yellow note over a white road on sign green.
- Every control is at least 44px tall, and keyboard focus is a visible outline.
- On phones the menu button shows the word "Menu" next to the icon, and sections use 48px of vertical padding instead of 72px.
- Tool pages on phones (Dec 2026, from Search Console: mobile had a third of impressions and almost no clicks): the header is compacted (tighter spacing, no tagline above the tool) so the first field sits inside the first screen. Fields are 16px on phones and touch screens, or iPhone Safari zooms the page when one is tapped. Dropdown labels stay under about 23 charactersso the closed select never truncates.
- Breadcrumb and footer links are at least 44px wide as well as tall.
- The Microsoft Forms builder has a long "Before you start" section above the tool, so on phones a "Skip to the builder" link sits under its heading. Dropdown options use the function name plus a few words, and `text-overflow:ellipsis` covers the rare closed-state overflow.

- **Header:** Contact goes to LinkedIn. Search and the light or dark button are outlined, because they do something here instead of opening a page. The menu button takes over below 900px.
- **Search** is a box over the page, opened from the header or with Ctrl+K (Cmd+K on a Mac). It says when nothing is found, and offers "Try again" if it can't load.
- **Progress line** on posts sits on the bottom edge of the header and only moves with scrolling.
- **Messages appear where the person is looking:** "Copied" beside the button and errors under the field, never in a corner of the screen, which is easy to miss when zoomed in.
- **"Are you sure?"** only appears before something that can't be undone. Cancel has the focus first.
- **Printing** is black on white, without menus or buttons, and writes out outside links in full.

## Screenshots

- Screenshots in `figure img` have an 8px rounded corner, the hairline border and a soft shadow (`--shot-shadow`, stronger in dark mode). Calm and flat otherwise: no tilt, device frame or gradient. Used on every page with screenshots (posts, and tool pages through `assets/tools.css`).

## Video page

- `video.html` uses the browser's own player with no autoplay or loop, the captions burned into the picture (no separate captions file, so nobody sees them twice), and the transcript (audio description marked in text) open by default under the player.
- A computer-generated voice is described as one on the page, and never speaks as Simone in the first person.
- It uses the page palette only. No motion beyond the player's own controls.

## Seasonal extras, every December

- Homepage only, from 1 December to 1 January, and they come back every year (Simone, 1 Jan 2027). The lights glow a few times, then stay lit; with reduced motion they never move. They are hidden from screen readers.
- One button turns the decorations off, and the choice is saved in the browser.
- Music never starts by itself. The tunes are out of copyright and played as notes in the browser, so there is no recording to license.
