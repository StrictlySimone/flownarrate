# FlowNarrate

Static site served by GitHub Pages at **https://www.flownarrate.com** (see `CNAME`). Plain hand-written HTML, no build step.

## Site rules

- Every absolute URL (canonical, `og:url`, `og:image`, JSON-LD, sitemap, `llms.txt`) uses `https://www.flownarrate.com`, never the bare domain.
- British spelling ("colour").
- Styles live in `assets/site.css` (every page), `assets/home.css` (homepage) and `assets/tools.css` (tools). Colours are the variables at the top of `site.css`. Use the variables, not hex values, so light and dark mode both work. Check text contrast is at least 7:1 in both modes (Simone, Dec 2026: the site must be easy to read with low vision). No inline `<style>` blocks.
- The reasons behind the look (motif, type, labels, diagrams, callouts, layout) are in `DESIGN.md`. Read it before changing how the site looks, and update it when a decision changes.
- Fonts are Atkinson Hyperlegible Next and Mono, self-hosted in `assets/fonts/` (no Google Fonts). The `@font-face` rules are in `site.css`; every page's `<head>` has the one font `preload` link and the `/assets/site.css` link. Use `var(--font-sans)` and `var(--font-mono)`.
- Behaviour shared by every page lives in `assets/site.js` (theme, menu, search, back to top, `FN.copy`, `FN.confirm`, utm labels), loaded with `defer`. Posts add `assets/post.js` (contents list, reading progress, a copy button on every `.code-block`), `blog.html` adds `assets/blog.js`. No inline scripts in the `<body>`.
- Search reads the lists on `blog.html` and `tools.html`, so a new post or tool is found as soon as it is listed there.
- Buttons that only work with JavaScript have the class `needs-js` on themselves or their wrapper, so they are hidden when scripts are off.
- When a post's content changes, set `dateModified` in its JSON-LD and add `· Updated <time …>` after the date at the top. Change the date on `privacy.html` when its wording changes.
- **No cookie banner:** the site sets no cookies. If analytics, adverts or an embed that sets cookies is ever added, it needs consent before it loads, and `privacy.html` must change in the same commit.
- Link to the homepage as `/` (its canonical URL), never `index.html`.
- Every page's `<head>` links the RSS feed (`feed.xml`) and every footer has an RSS link; keep both on new pages.
- Every post and tool has its own line drawing in `assets/icons.svg`, one `<symbol>` per page with the page's slug as its `id` (Simone likes the icons, 29 Dec 2026). Use it with `<svg class="icon" aria-hidden="true" focusable="false"><use href="/assets/icons.svg#<slug>"/></svg>`. No coloured tiles or boxes behind them, no gradients, no picture tiles.
- Tool pages live in `tools/` and share `assets/tools.css` and `assets/tools.js` (loaded with `defer`, so it never blocks the first paint). The JS only initialises tools present on the page, through `onPage(id, init)` at the end of each tool's block.

## Publishing a new post: checklist

Do all of these in the same commit as the post itself.

1. **The post page** (`<slug>.html` at the root), linked to `assets/post.js`: copy the `<head>` of an existing post and update `<title>`, description, canonical, `og:*` and `twitter:*` tags, the `<time datetime>` and the `BlogPosting` JSON-LD (`headline`, `description`, `url`, `mainEntityOfPage`, `datePublished`). Draw its icon in `assets/icons.svg` in the same style (24 by 24, line only) and change the slug in the `page-icon` at the top of the page.
2. **`blog.html`**: add the post to the top of `#posts-grid`, copying the one below it, with the right `data-format`. Also add the post to the `blogPost` list in the JSON-LD.
3. **`index.html`**: "Latest narrations" (`.latest`) shows the four latest posts: icon, title, one sentence and date. Add the new one first as an `<li>` and remove the oldest.
4. **`sitemap.xml`**: add a `<url>` entry with `<lastmod>` set to the publish date. Update `<lastmod>` for `blog.html` and `/` (the homepage) too.
5. **`llms.txt`**: add the post to the top of the `## Posts` list as `- [Title](https://www.flownarrate.com/<slug>.html): one-sentence summary`.
6. **`feed.xml`**: add an `<item>` at the top (title, link, `guid`, `pubDate` in RFC 822 format such as `Fri, 02 Oct 2026 09:00:00 +0000`, category, description) and set `<lastBuildDate>` to the same date. Copy the `<link rel="alternate" type="application/rss+xml" …>` line into the new page's `<head>`.

## Adding or changing a tool: checklist

1. Create `tools/<slug>.html` from an existing tool page, and add its icon to `assets/icons.svg`. Update the title, description, canonical, `og:*`, `twitter:*`, the `WebApplication` and `BreadcrumbList` JSON-LD, the intro and the "How to use it" steps.
2. Put the tool's JS in `assets/tools.js` and initialise it with `onPage('<an element id from the tool>', ...)`.
3. Add an entry to `tools.html`, add it to the `ItemList` JSON-LD there, and add it to the "More free tools" list on every other tool page.
4. **`sitemap.xml`**: add a `<url>` entry, and update `<lastmod>` for `tools.html`.
5. **`llms.txt`**: add it to the `## Tools` list.

## Maps & Songs

- `maps-and-songs/app/` is the built app (https://www.flownarrate.com/maps-and-songs/app/). Never edit it here: change the private `maps-and-songs` repo, build it, and copy `dist` over that folder only. The app is `noindex` and stays out of the sitemap.
- `maps-and-songs/index.html` is its landing page (`assets/landing.css`, `assets/landing.js`) and is the page to share, at https://www.flownarrate.com/maps-and-songs/. `maps-and-songs/offline.js` clears the helper left on people's devices from when the app was at that address. When the app changes, check that its words, pictures (`images/maps-and-songs/`), sharing card and `llms.txt` entry are still true.

## Seasonal extras

The homepage has a greeting, decorations and music that come back every year, on the visitor's clock: Christmas from 1 to 26 December, New Year from 27 December to 1 January. The dates are in the inline script in `index.html`. To remove the code: delete `assets/season/`, and in `index.html` the `season.css` link, the inline script after it, `.lights`, the `.season-note` section and the `season.js` script. Then take the decorations sentence out of `privacy.html`.

## Keeping the XML files current

`sitemap.xml` and `feed.xml` (the RSS feed) must always match the site. Check both whenever you add, rename, edit or remove a page.

- **Sitemap:** every public page has a `<url>` entry (not `404.html`). When an existing page changes in a way readers would notice, update its `<lastmod>`.
- **RSS feed:** every post has an `<item>`, newest first. When a post's title or description changes, update its `<item>` to match. When a post is removed, remove its `<item>`. Keep the `guid` unchanged for an existing post, or feed readers will show it again as new.
- Both files must stay valid XML. After editing, check them with `python3 -c "import xml.dom.minidom as m; m.parse('sitemap.xml'); m.parse('feed.xml')"`.

## SEO and behind-the-scenes files

These run quietly in the background, so they are easy to forget. Treat them as part of every page change, not an extra.

- **Per page `<head>`:** one `<title>` and one meta description that are unique to the page, a canonical URL on `https://www.flownarrate.com`, `og:*` and `twitter:*` tags, and `<meta name="robots" content="index, follow">` (`404.html` and `tools/example-form.html` are `noindex` and stay out of the sitemap). The `og:image` points at a file that exists in `images/`. When the sharing picture changes, give it a new file name: WhatsApp, LinkedIn and others keep showing the old picture for a name they already know.
- **Browser tab icon:** three `<link>` lines in every `<head>`, for `/favicon.ico`, `/favicon.svg` and `/apple-touch-icon.png`. `maps-and-songs/index.html` uses the app's icon instead.
- **One `<h1>` per page**, headings in order, descriptive `alt` text on content images (empty `alt` on decorative ones), and descriptive link text (never "click here").
- **JSON-LD** matches the visible page: `BlogPosting` on posts, `WebApplication` and `BreadcrumbList` on tools, `ItemList` or `blogPost` on listing pages. Dates are ISO 8601 and agree with the `<time>` element and the sitemap.
- **`robots.txt`** keeps pointing at `https://www.flownarrate.com/sitemap.xml`. Do not block pages that should be indexed.
- **`sitemap.xml`, `feed.xml`, `llms.txt`:** updated in the same commit as any page change (see the checklists above and the section below). A page missing from one of them is a bug.
- **`_config.yml`:** repo-only files (rules, design notes, skills) stay in its `exclude` list so they are never published. Add any new repo-only file or folder there.
- **No bookings yet:** Simone is not taking bookings, so do not add "book", "hire me", availability, pricing or booking-form wording or structured data. The only invitation is the existing LinkedIn "second pair of eyes" line.
- **Social profiles:** only list accounts that are live and public. LinkedIn is the only social profile in `sameAs` for now. Do not mention or link TikTok or Instagram anywhere (pages, JSON-LD, `llms.txt`, feed) until Simone says they are public.

## Design polish: check every time

Simone asked for these on all her websites (1 Jan 2027) and should not have to ask again. Check them whenever a page changes, and say in plain words what changed and where to look.

1. Few alignment lines: things that nearly line up should line up.
2. Title, description and a sharing picture on every page.
3. Videos and animations at 24 frames a second or more.
4. Shades of one colour share the same hue.
5. Button words on one line where they fit, and evenly split where they don't.
6. Gradients fade gently, with no visible edge.
7. Zeros in code have a slash, so they don't look like the letter O.
8. Overlapping shapes fade as one group.
9. Highlights stick out past the words, and the words stay in line.
10. Colours, fonts and sizes come from the site's own set.
11. The keyboard focus ring is always there, and nothing cuts it off.
12. Nothing scrolls sideways.
13. No thin or small text.
14. Anything urgent says so in words, never by colour alone.
15. Full-height areas use `svh`, so a phone's address bar doesn't cover them.
16. Shadows on a colour are tinted with it, never plain black.
17. Opening quote marks on big text hang in the margin.

Fix what breaks one of these. Don't redesign what already passes. The site's own rules win over this list.

## Before you publish

Run these on the branch, and fix anything they show, before asking Simone to confirm the merge:

0. Use the `check-everything` skill (`.claude/skills/check-everything/SKILL.md`) without being asked. Run `python3 scripts/check_head.py` (head tags, one `<h1>`, canonical, sitemap, links, `alt` text) and `node scripts/check_site.cjs` (every page in a browser: axe at 7:1, 320 to 1280px, both themes, text at 200%, keyboard, no scripts, silly input, missing files, cookies) and `node scripts/check_paths.cjs` (what a visitor does: menu, search, dark mode, posts, every tool, the app, videos). They also run on GitHub after every push. Every fault that is found gets a check in one of these.
1. Serve the site locally and open every changed page at 320, 375, 768 and 1280px wide, in light and dark mode: no sideways scrolling, no console errors.
2. Run an accessibility scan (axe-core) on every changed page and fix every violation. Text contrast must be at least 7:1 (axe rule `color-contrast-enhanced`). Also check the pages with text at 200%.
   Then check the change against Vercel's Web Interface Guidelines (https://github.com/vercel-labs/web-interface-guidelines, `command.md`), except Title Case: this site uses sentence case.
3. Check that every internal link and image path still resolves, and that `sitemap.xml` and `feed.xml` parse (the command above) and list the pages you changed.
4. Show Simone the changes, then wait for her to confirm, naming flownarrate.com, before merging to `main`. Never merge without it.

<!-- antislop:start -->
## antislop
For UI, copy, people, mobile layout, or code comments work, read `.claude/skills/antislop/SKILL.md` (core) and then the skill for the task:
- UI / visual: `.claude/skills/antislop-ui/SKILL.md`
- Copy & text: `.claude/skills/antislop-copywriting/SKILL.md`
- People: `.claude/skills/antislop-human/SKILL.md`
- Mobile / responsive: `.claude/skills/antislop-layoutmobile/SKILL.md`
- Code comments: `.claude/skills/antislop-code/SKILL.md`
Before starting, follow the core's "Two Usage Modes" section in strict order: explicit session instruction first, then global preference, then ask. A session instruction always wins. For a resolved mode, say `antislop active: <mode> (session override).` or `antislop active: <mode> (global preference).` once before presenting findings or making edits, using the actual mode and source. Acknowledging the user's request without naming the source does not replace this notice.
Only an explicit choice of antislop during or after selects a session mode. A request to review, audit, or avoid file edits does not select a mode; read the global preference in that case. Another skill's mode does not select antislop's mode.
If the mode is unresolved, ask during/after and end the response; wait for the answer before any UI review, planning, or concept. For read-only tasks, put the active-mode notice only at the start of the final answer, never in progress messages. For editing tasks, announce before the first edit and omit it from the final answer.
To update antislop later: download `antislop.md` again, or run `npx antislop-ai --update` if it was installed as skill folders.
The skills live in the hidden `.claude/skills/` folder so GitHub Pages never publishes them (Jekyll skips dot-folders).
<!-- antislop:end -->
