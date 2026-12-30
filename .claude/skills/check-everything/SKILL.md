---
name: check-everything
description: Checks any web page, website or app before it is shared - breaking it on purpose, input validation, regression, accessibility, design, words, security, privacy, speed and offline use. Use after building or changing a page, a tool, an app, a form or an HTML web resource, before publishing, and whenever someone asks for testing, a review, or "is there anything I've missed".
---

# Check everything

Do this without being asked. The person should not have to think of the next kind of test.

1. Read the project's own rules first (`CLAUDE.md`, `DESIGN.md`, `README.md`). They win over this list.
2. Look for problems before fixing any. List them, worst first.
3. Try it in a real browser. Reading the code is not a test.
4. Fix what you find, then run the whole list again, because a fix can break something else.
5. For each fault, add an automatic check that fails without the fix. That is what stops it coming back.
6. Report what passed, what failed and what could not be tested. Never say "fully tested".

## The commands on FlowNarrate

Leave this part out if you use this skill in another project.

- `python3 scripts/check_head.py`, then `node scripts/check_site.cjs` for every page in a real browser (`ONLY=tools` for some, `BROWSER=webkit` for Safari's engine).
- `node scripts/check_paths.cjs` clicks through the site as a visitor would.
- A new fault gets a check in one of those files.

## 1. Break it on purpose

Play each of these people for a few minutes.

- **Lazy:** skips everything, leaves boxes empty, presses Next without reading, accepts whatever is there.
- **Impatient:** presses a button 20 times, goes back while it loads, closes it halfway, opens it twice.
- **Easily distracted:** leaves and comes back an hour later, forgets where they were, gets bored. Is there something new often enough? Can they see what is next?
- **Unkind:** types code, sends enormous text, edits the saved data and the address bar, tries to cheat the result or get past a lock.
- **Unlucky:** no signal, a flat battery, a service that is down, slow or sends nonsense, a full or blocked storage.
- **New here:** has never seen it, and does not know the words.

Ask of each: did it stay honest, keep their work, say what happened, and offer a way on? If someone skips or refuses everything, ask once whether it is right for them, and offer to change it or start again. Never nag.

## 2. Every place something can be put in

Boxes, files, links, saved data and answers from other services all count.

- Empty, only spaces, one letter, very long, emoji, right-to-left text, accents, quotes, `<b>`, `<img src=x onerror=...>`, `'; DROP TABLE`.
- Numbers: 0, negative, decimal, huge, letters. Dates: 29 February, the end before the start, clock changes.
- The wrong kind of file, an empty one, a huge one, a damaged one.
- Check it where it is typed **and** where it is used. In a business system the server must check too, because a page can be bypassed.
- The message sits next to the box, says what is wrong and how to fix it, and keeps what was typed.
- Set a sensible limit for everything that can grow.
- Show typed words as words, never as code.

## 3. Every state

First visit, empty, loading, one, many, too many, error, offline, locked, finished, coming back later. Each one says what is happening and what to do next.

- **Locked or not allowed:** a padlock and words that say why and what unlocks it. A lock must hold however it is reached.
- **Undo** for anything easy to do by accident. Ask first for anything that cannot be undone.
- One question on the screen at a time.

## 4. Kinds of testing

| Kind | What it answers |
| --- | --- |
| Unit | Does each rule work alone, and at its edges? |
| Integration | Do the parts and the services work together? |
| End to end | Can someone finish the job, start to end? |
| Regression | Does everything that worked before still work? Run all of it after every change. |
| Smoke | Does it open at all after publishing? |
| Exploratory | What happens when someone wanders off the path? (Part 1) |
| Visual | Does it look right at every size and in both themes? Look at pictures of it. |
| Accessibility | Can everyone use it? (Part 5) |
| Compatibility | Chrome, Edge, Firefox, Safari, iPhone, Android. |
| Performance | Is it quick on a cheap phone and a slow signal? |
| Load | What happens with thousands of rows or many people at once? |
| Security and privacy | Part 7 |
| Recovery | After a crash, a damaged save or a lost connection? |
| Acceptance | Does the person who asked for it agree it does the job? |

## 5. Accessibility (WCAG 2.2, AA at least)

- Run axe, then check by hand. Automatic checks find only some of the problems.
- Contrast: 4.5:1 for text (7:1 is better), 3:1 for icons, borders and focus rings. Both themes.
- Keyboard only: reach everything, in a sensible order, with a focus ring you can always see, and no trap. Escape closes what opened, and focus goes back.
- Screen reader: every control has a name and a role, headings are in order, one `h1`, labels on every box, changes announced once.
- Text at 200%, and the page at 320px wide, without sideways scrolling.
- Targets at least 24px, and 44px for anything important.
- Never colour alone, sound alone or a swipe alone.
- Less movement when the device asks for it. Nothing flashes. No time limit without a way to extend it.
- Captions, a transcript and a description for video.
- Plain words, one idea in each sentence.

## 6. Design

- The main job is the most obvious thing on the screen. One main button.
- Nielsen's ten: show what is happening, use their words, let them undo, be consistent, prevent mistakes, show and don't make them remember, offer shortcuts, keep it simple, explain errors, give help.
- Things that belong together sit together. Same thing, same look, same word, everywhere.
- Spacing, sizes and colours come from the project's own set.
- Real content, including the longest name and the shortest one.
- Every link and button does something. If it isn't built, it isn't shown.
- Words: buttons say what they do ("Send invoice", not "OK"). Errors say what to do next. Read every word on the screen, and check it is still true after the change.
- Pictures, help pages, videos and the README still match what the thing does now.

## 7. Security and privacy

- No keys, passwords or personal details in the code, the history, the address bar, logs, pictures or test data.
- Anything typed is escaped. No `innerHTML`, `eval` or built-up queries with typed words. Links from outside are checked.
- Permissions are checked on the server. Hiding a button is not security. Try it signed in as someone with less access.
- Ask for the least, keep the least, say what is kept, and give a way to delete it.
- Only the services expected are contacted. Look at the network list.
- A content security policy, HTTPS, and no packages with known holes (`npm audit`).
- Licences and credits for fonts, maps, music, pictures and code.

## 8. Business systems (Dynamics 365, Power Apps, SharePoint, Power Automate)

- Test in a development environment, never the live one, and with made-up people.
- Use the platform's own checks too: Solution Checker, the accessibility checker in Power Apps Studio, and a test run of each flow. Names and places of these change, so check Microsoft Learn.
- Try it with each security role, on the phone app, and with the most rows it will really have (watch delegation limits and paging).
- An HTML web resource has to work inside the form, in a narrow column, and when the record is new, read-only or has empty fields.
- Flows: run twice by accident, an empty trigger, a missing person, a failed step. Someone is told when it fails.
- Real customer data goes into an AI tool only if the employer allows it.

## 9. Before it is published

- Links, page titles, descriptions, sharing picture, icon, sitemap and feed.
- Open the live address afterwards and try the main job once.
- Know how to go back to the version before.

## What this cannot do

Say so in the report. It cannot replace real phones, a real screen reader user, people who have never seen the thing, a professional security test or legal advice.
