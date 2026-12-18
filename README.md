# website-assets

Custom CSS/JS for patlytics.ai, moved out of Webflow inline embeds.

## Status: v1 DRAFT on branch `migration/site-assets-v1`. Not live. Not tested.

- `css/site.css` - global style blocks (present on all 10 sampled pages), original order.
- `js/site.js` - global script blocks, each wrapped in its own function + try/catch. Load with `defer`.
- `manifest.json` - every migrated block (id, size, snippet) and what was deliberately left in Webflow.

## Stays in Webflow (never migrate)
GTM, HubSpot, reb2b and Consent Pro (tracking/consent), and Webflow's own boot script.

## Rules
- Nothing goes live without Ken's explicit go. Never push to `main` without review.
- Pin versions (tag) when serving via jsDelivr; never point the site at a branch.
- Keep a saved copy of the original embeds before any cutover (rollback).
- Cutover order: CSS, then JS, then Events. Check JP/KR/TW and mobile after each.

## Known risks
- The stylesheet must load after Webflow's CSS (cascade/specificity).
- Footer CSS originally followed page-specific CSS; order can change once moved to head.
- `/customers` uses a different embed set (22 global blocks missing) - treat as an outlier.
