# Held-back posts

These posts are finished but not published. This folder is in `_config.yml` `exclude`, so GitHub Pages does not serve it. Release one a week.

To release a post: move `scheduled/<slug>.html` to the site root, set its `<time>`, JSON-LD `datePublished` and `dateModified` to the release date, then put back each block listed under it below (with the same new date) and follow the post checklist in `CLAUDE.md`. `scripts/check_head.py` skips this folder, so run it after moving the page.

| Release | Post |
|---|---|
| Tue 8 Dec 2026 | `devops-people-access` |
| Tue 15 Dec 2026 | `agent-or-flow-copilot-studio` |
| Tue 22 Dec 2026 | `odata-filter-query-cheat-sheet` |
| Tue 29 Dec 2026 | `power-automate-formatdatetime` |

## devops-people-access (release Tue 8 Dec 2026)

**blog.html card (top of #posts-grid, newest first)**

```
    <a href="devops-people-access.html" class="post post-live" data-format="System Explainer">
      <svg class="card-icon" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7.5" r="3"/><path d="M3.5 19.5c0-3 2.4-5.5 5.5-5.5 1 0 1.9.2 2.7.7"/><circle cx="17.5" cy="16.5" r="4"/><path d="M17.5 14.2v2.5l1.6 1"/></svg>
      <div class="meta">System Explainer · <time datetime="2026-12-02">2 Dec 2026</time></div>
      <h3>The people side of DevOps: who gets the keys, and for how long</h3>
      <p>Four doors into an environment, group-based access, just-in-time admin roles, and a leaver test for your key cupboard.</p>
    </a>
```

**blog.html blogPost JSON-LD**

```
    {
      "@type": "BlogPosting",
      "headline": "The people side of DevOps: who gets the keys, and for how long",
      "url": "https://www.flownarrate.com/devops-people-access.html",
      "datePublished": "2026-12-02"
    },
```

**index.html #post-list <li> (add first, drop the oldest <li>)**

```
      <li data-topics="business-systems"><a href="devops-people-access.html">
        <svg class="post-row-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7.5" r="3"/><path d="M3.5 19.5c0-3 2.4-5.5 5.5-5.5 1 0 1.9.2 2.7.7"/><circle cx="17.5" cy="16.5" r="4"/><path d="M17.5 14.2v2.5l1.6 1"/></svg>
        <span class="post-format">System Explainer</span>
        <span class="post-title">The people side of DevOps: who gets the keys, and for how long</span>
        <time datetime="2026-12-02">2 Dec 2026</time>
      </a></li>
```

**sitemap.xml <url>**

```
  <url>
    <loc>https://www.flownarrate.com/devops-people-access.html</loc>
    <lastmod>2026-12-02</lastmod>
  </url>
```

**feed.xml <item> (top of the list; set <lastBuildDate> to its pubDate)**

```
    <item>
      <title>The people side of DevOps: who gets the keys, and for how long</title>
      <link>https://www.flownarrate.com/devops-people-access.html</link>
      <guid isPermaLink="true">https://www.flownarrate.com/devops-people-access.html</guid>
      <pubDate>Wed, 02 Dec 2026 15:00:00 +0000</pubDate>
      <category>System Explainer</category>
      <description>How people get into a Dataverse environment: four doors, Entra group teams, just-in-time admin roles with PIM, and a leaver test for your access.</description>
    </item>
```

**llms.txt ## Posts line (top of the list)**

```
- [The people side of DevOps: who gets the keys, and for how long](https://www.flownarrate.com/devops-people-access.html): How people get into a Dataverse environment and what they can do: the four doors, Entra group teams, cumulative security roles, just-in-time admin elevation with PIM, and a leaver test.
```

## agent-or-flow-copilot-studio (release Tue 15 Dec 2026)

**blog.html card (top of #posts-grid, newest first)**

```
    <a href="agent-or-flow-copilot-studio.html" class="post post-live" data-format="System Explainer">
      <svg class="card-icon" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="4.5" cy="12" r="1.8"/><path d="M6.5 12h4"/><path d="M10.5 12h10.5"/><path d="M10.5 12c2.5 0 3-6 6-6h4.5"/><path d="M10.5 12c2.5 0 3 6 6 6h4.5"/></svg>
      <div class="meta">System Explainer · <time datetime="2026-12-02">2 Dec 2026</time></div>
      <h3>Agent or flow? Which steps should reason, and which should run the same way every time</h3>
      <p>Five questions for splitting a process between a Copilot Studio agent and a flow, how a flow becomes a tool, and where it goes wrong.</p>
    </a>
```

**blog.html blogPost JSON-LD**

```
    {
      "@type": "BlogPosting",
      "headline": "Agent or flow? Which steps should reason, and which should run the same way every time",
      "url": "https://www.flownarrate.com/agent-or-flow-copilot-studio.html",
      "datePublished": "2026-12-02"
    },
```

**sitemap.xml <url>**

```
  <url>
    <loc>https://www.flownarrate.com/agent-or-flow-copilot-studio.html</loc>
    <lastmod>2026-12-02</lastmod>
  </url>
```

**feed.xml <item> (top of the list; set <lastBuildDate> to its pubDate)**

```
    <item>
      <title>Agent or flow? Which steps should reason, and which should run the same way every time</title>
      <link>https://www.flownarrate.com/agent-or-flow-copilot-studio.html</link>
      <guid isPermaLink="true">https://www.flownarrate.com/agent-or-flow-copilot-studio.html</guid>
      <pubDate>Wed, 02 Dec 2026 09:00:00 +0000</pubDate>
      <category>System Explainer</category>
      <description>Which steps should a Copilot Studio agent reason about, and which should a flow run the same way every time? Five questions, an example and common mistakes.</description>
    </item>
```

**llms.txt ## Posts line (top of the list)**

```
- [Agent or flow? Which steps should reason, and which should run the same way every time](https://www.flownarrate.com/agent-or-flow-copilot-studio.html): A way to decide which steps of a process belong to a Copilot Studio agent and which to a flow, with a leave-request example, how a flow becomes a tool, and where it goes wrong.
```

## odata-filter-query-cheat-sheet (release Tue 22 Dec 2026)

**blog.html card (top of #posts-grid, newest first)**

```
    <a href="odata-filter-query-cheat-sheet.html" class="post post-live" data-format="System Explainer">
      <svg class="card-icon" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16l-6 7v5.5l-4 2V12z"/></svg>
      <div class="meta">System Explainer · <time datetime="2026-12-03">3 Dec 2026</time></div>
      <h3>OData filter queries in Power Automate: a cheat sheet with examples</h3>
      <p>Operators, text functions, null, lookups and dates, plus the mistakes that make a filter return nothing.</p>
    </a>
```

**blog.html blogPost JSON-LD**

```
    {
      "@type": "BlogPosting",
      "headline": "OData filter queries in Power Automate: a cheat sheet with examples",
      "url": "https://www.flownarrate.com/odata-filter-query-cheat-sheet.html",
      "datePublished": "2026-12-03"
    },
```

**index.html #post-list <li> (add first, drop the oldest <li>)**

```
      <li data-topics="automation"><a href="odata-filter-query-cheat-sheet.html">
        <svg class="post-row-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16l-6 7v5.5l-4 2V12z"/></svg>
        <span class="post-format">System Explainer</span>
        <span class="post-title">OData filter queries in Power Automate: a cheat sheet with examples</span>
        <time datetime="2026-12-03">3 Dec 2026</time>
      </a></li>
```

**sitemap.xml <url>**

```
  <url>
    <loc>https://www.flownarrate.com/odata-filter-query-cheat-sheet.html</loc>
    <lastmod>2026-12-03</lastmod>
  </url>
```

**feed.xml <item> (top of the list; set <lastBuildDate> to its pubDate)**

```
    <item>
      <title>OData filter queries in Power Automate: a cheat sheet with examples</title>
      <link>https://www.flownarrate.com/odata-filter-query-cheat-sheet.html</link>
      <guid isPermaLink="true">https://www.flownarrate.com/odata-filter-query-cheat-sheet.html</guid>
      <pubDate>Thu, 03 Dec 2026 10:00:00 +0000</pubDate>
      <category>System Explainer</category>
      <description>A cheat sheet for OData filter queries in Power Automate: operators, text functions, null, lookups and dates, plus the mistakes that return nothing.</description>
    </item>
```

**llms.txt ## Posts line (top of the list)**

```
- [OData filter queries in Power Automate: a cheat sheet with examples](https://www.flownarrate.com/odata-filter-query-cheat-sheet.html): A cheat sheet for OData filter queries in Power Automate Dataverse and SharePoint actions: comparison operators, and/or/not, text functions, null, choice and lookup columns, dates, and the mistakes that return nothing or an error.
```

**tools/fetchxml-builder.html (line removed, put back where it was)**

```
      <li>For a simple filter on a single table, the <a href="../odata-filter-query-cheat-sheet.html">OData filter query cheat sheet</a> may be quicker.</li>
```

**tools/odata-filter-query-builder.html (line removed, put back where it was)**

```
    <p>If a filter returns nothing or an error, check the usual causes in the <a href="../odata-filter-query-cheat-sheet.html">OData filter query cheat sheet</a>, such as typing <code>$filter=</code> into the box.</p>
```

## power-automate-formatdatetime (release Tue 29 Dec 2026)

**blog.html card (top of #posts-grid, newest first)**

```
    <a href="power-automate-formatdatetime.html" class="post post-live" data-format="System Explainer">
      <svg class="card-icon" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M7 14.5h4M7 17.5h7"/></svg>
      <div class="meta">System Explainer · <time datetime="2026-12-03">3 Dec 2026</time></div>
      <h3>formatDateTime in Power Automate: formats, examples and the mistakes to avoid</h3>
      <p>Format strings with examples, the MM and mm mix-up, UTC versus local time, and the mistakes behind most wrong dates.</p>
    </a>
```

**blog.html blogPost JSON-LD**

```
    {
      "@type": "BlogPosting",
      "headline": "formatDateTime in Power Automate: formats, examples and the mistakes to avoid",
      "url": "https://www.flownarrate.com/power-automate-formatdatetime.html",
      "datePublished": "2026-12-03"
    },
```

**index.html #post-list <li> (add first, drop the oldest <li>)**

```
      <li data-topics="automation"><a href="power-automate-formatdatetime.html">
        <svg class="post-row-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M7 14.5h4M7 17.5h7"/></svg>
        <span class="post-format">System Explainer</span>
        <span class="post-title">formatDateTime in Power Automate: formats, examples and the mistakes to avoid</span>
        <time datetime="2026-12-03">3 Dec 2026</time>
      </a></li>
```

**sitemap.xml <url>**

```
  <url>
    <loc>https://www.flownarrate.com/power-automate-formatdatetime.html</loc>
    <lastmod>2026-12-03</lastmod>
  </url>
```

**feed.xml <item> (top of the list; set <lastBuildDate> to its pubDate)**

```
    <item>
      <title>formatDateTime in Power Automate: formats, examples and the mistakes to avoid</title>
      <link>https://www.flownarrate.com/power-automate-formatdatetime.html</link>
      <guid isPermaLink="true">https://www.flownarrate.com/power-automate-formatdatetime.html</guid>
      <pubDate>Thu, 03 Dec 2026 09:00:00 +0000</pubDate>
      <category>System Explainer</category>
      <description>How formatDateTime works in Power Automate: format strings with examples, the MM and mm mix-up, UTC versus local time, and a generator tool.</description>
    </item>
```

**llms.txt ## Posts line (top of the list)**

```
- [formatDateTime in Power Automate: formats, examples and the mistakes to avoid](https://www.flownarrate.com/power-automate-formatdatetime.html): How formatDateTime works in Power Automate: the format strings you will use, standard versus custom strings, the MM and mm mix-up, UTC versus local time, parseDateTime, and a link to the generator tool.
```

**tools/formatdatetime-generator.html (line removed, put back where it was)**

```
    <p>For the reasoning behind these strings, and the mistakes behind most wrong dates, read <a href="../power-automate-formatdatetime.html">formatDateTime in Power Automate: formats, examples and the mistakes to avoid</a>.</p>
```
