# website-assets

Custom CSS/JS for patlytics.ai, moved out of Webflow inline embeds to cut Webflow bandwidth.

## Status: LIVE on patlytics.ai (Dec 18-19, 2026), served from branch `migration/site-assets-v1` via jsDelivr, pinned to commits

Each round was tested in a side-by-side simulation before publishing, then checked on the live site (page text and heights, JP/KR/TW, phone, menus, tracking, console errors).

| File | Loaded from | Pinned commit | Live since |
|---|---|---|---|
| `css/site.css` | Site head (all pages) | `a29e858` | Dec 18 |
| `js/site.js` | Site head, `defer` (all pages) | `54f7df1` | Dec 18 |
| `css/nav.css`, `js/nav.js` | First nav embed (nav pages only) | `7d77e91` | Dec 18 |
| `css/blog.css`, `js/blog.js` | Blog post template, first embed | `c96cbad` | Dec 18 |
| `css/news.css`, `js/news.js` | News post template, first embed | `52ecab5` | Dec 19 |
| `css/home.css`, `js/home.js` | Home page, first embed (all locales) | `1b9f74b` | Dec 19 |

Important: the live site pins the commits above, not the branch head. The branch head of `js/site.js` (`c6b4454`) contains an unused logo lazy-loading change that was tested and NOT shipped. Don't repin `site.js` to a newer commit without removing or re-testing that change.

Other files:
- `manifest.json` - every migrated block (id, size, snippet) and what was deliberately left in Webflow.
- `block-locations.json` - which Webflow embed each block came from.
- `rollback/` - original embeds and site code (SHA-256 in `index.json`), plus `nav-bucket/`, `blog-template/`, `news-template/`.

## Stays in Webflow (never migrate)
- GTM, HubSpot, reb2b and Consent Pro (tracking and consent), and Webflow's own boot script.
- The WebGL guard (nav embed), which must run before the locale background script.
- Order-sensitive nav scripts: font-source guard, demo-pill tagger, arrow finder, in-page anchors, paragraph splitter, event recording link, star gradient.
- SEO structured data: blog FAQ and NewsArticle JSON-LD.
- Home page JP/KR/TW locale text scripts (2 embeds), so translated text never flashes English first. Home page head code (page settings) was not touched.
- Marker tags `<style data-hp-tabsans>` and `<style id="min11-home">` stay in their home embeds: home.css hides those embeds by them.

## How to change something
1. Edit the file in this repo, commit, and note the new commit SHA.
2. Update the matching link/script URL in Webflow to the new SHA (never point the site at a branch name; jsDelivr caches branch URLs).
3. Publish once, then check the page on desktop, phone and JP/KR/TW.

## Rollback
Emptied Webflow embeds were left holding a one-line comment rather than deleted. To roll back, paste the original from `rollback/` into that embed, remove the link/script tags, and publish.

## Rules
- Nothing goes live without Ken's explicit go. Never push to `main` without review.
- Pin to a commit (tag pushes are blocked from Claude's sandbox).
- Keep a saved copy of the original embeds before any cutover.
- Check JP/KR/TW and mobile after each change.

## Known notes
- `site.css` must load right after Webflow's CSS (cascade/specificity); it sits first in the site head.
- Stylesheets carry `crossorigin="anonymous"` so the inline iPhone arrow script can read them; arrows carry `\FE0E` directly.
- JP and TW still carry a locale copy of Global Styles CSS (~3KB, identical rules). Clean up in the Designer.
- `/customers` uses a different embed set - treat as an outlier.
