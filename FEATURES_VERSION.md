# Moti Store — Feature Versions

## v2.5.2 — Isolated public deployment (2026-12-01)
- **Added:** Dedicated public application directory and local secret ignore patterns.
- **Changed:** Netlify publishes only public/; Tailwind output, local setup and service worker cache version updated.
- **Removed:** Admin scripts, seed CSV, rules and docs from website deployment; no application features removed.
- **Tech:** Netlify, Tailwind, Firebase, service worker. No database changes or new dependencies.
- **Verification:** Static layout and relative references reviewed; live deployment and device tests pending.

## v2.5.1 — Mode-specific bilingual tutorials (2026-11-29)
- **Added:** English/Hindi toggle with remembered language and unchanged current step.
- **Changed:** Help opens the active mode's text-only guide directly; dark red spotlight; tutorial JS and CSS fetched only on demand and cached after first use.
- **Removed:** Tutorial selection screen and sample practice UI. Normal product tools are unchanged.
- **Tech:** Vanilla JavaScript, CSS, localStorage and service worker. No new dependencies or database changes.
- **Verification:** Static integration checks; real browser, offline and mobile tests remain unverified.

## v2.5.0 — On-demand help and tutorials (2026-11-29)
- **Added:** Help & Tutorial menu, viewer guided tour, editor-only guided practice for editing rates, adding items and deleting demo items. Next, Previous, Skip, Finish and restart controls.
- **Changed:** Lazy-loaded tutorial module, versioned offline app shell; role changes close the tutorial.
- **Removed:** Nothing. No automatic onboarding, Firebase writes, or new dependencies.
- **Tech:** Vanilla JavaScript modules, native dialog, CSS and service worker.
- **Verification:** Static integration checks; live Firebase and device/browser testing not performed.

## v2.4.1 — Remove duplicate single-rate display (2026-11-29)
- **Changed:** Eligible single-rate cards expand directly to the weight/price calculator; the summary retains the original rate. Multi-rate cards retain all rate tabs.
- **Removed:** Redundant single-rate tab, including in print. No stored prices or calculation features removed.
- **Tech:** Vanilla JavaScript, versioned PWA cache. No database changes.

## v2.4.0 — Weight and price calculator (2026-11-29)
- **Added:** Two-way calculator below existing rate tabs for eligible weight-based products, including single-rate cards; instant integer rounding and reset on collapse.
- **Changed:** Use 1 kg rate first, otherwise highest weight; ties use highest price. Exclude explicit package labels, non-weight and ambiguous units.
- **Removed:** No existing features or prices.
- **Tech:** Vanilla JavaScript, CSS, versioned PWA cache. No database writes or new dependencies.
- **Verification:** 15 calculation and unit-selection tests passed against committed JavaScript.
- **Limitations:** Product classification uses existing names and quantity labels; unlabeled packaged items cannot be reliably distinguished. Live catalog and device testing not performed.

## v2.3.4 — Immediate startup shell and skeleton loading (2026-11-29)
- **Added:** Six lightweight product skeletons, category placeholders, subtle reduced-motion-aware shimmer, loading timeout/retry, and local startup timing marks (FCP, shell, module, role and products).
- **Changed:** Inline critical shell CSS; asynchronous Tailwind and Google Fonts stylesheets; skeletons disappear on available cached/server data, sign-out or error; service-worker update check starts without waiting for window load.
- **Removed:** Render-blocking external stylesheet requests and misleading empty search during initial loading. No user-facing features removed.
- **Tech:** HTML/CSS, Vanilla JS, PerformanceObserver, User Timing API, Firebase and versioned PWA cache. No paid services or Firestore rule changes.
- **Verification:** JavaScript syntax, eight simulated startup-state/metrics checks and static skeleton, async-style, empty-cache and access guards passed. Real mobile FCP, live Firebase, and visual/print checks remain unverified.

## v2.3.3 — Faster installed app startup (2026-11-29)
- **Changed:** Versioned cache-first app shell, cached pinned Firebase SDK modules, build-time Tailwind CSS and parallel module preload; email/password-only Auth initialization; cached Firestore snapshots with background sync and metadata-only status updates.
- **Removed:** Runtime Tailwind compiler, network-first shell requests and metadata-only table redraws. No user-facing feature removed.
- **Security:** Existing Firestore rules unchanged; require viewer/editor role before cached reads; clear rows on sign-out/access denial and guard stale callbacks.
- **Tech:** Vanilla JS, Cache Storage, Tailwind CSS 3.4.17, Netlify, Firebase Auth/Firestore IndexedDB. No paid services.
- **Verification:** JavaScript syntax and seven mocked service-worker routing/cache checks passed; role and metadata guards checked statically. Real-device startup, authenticated Firebase and visual/print checks remain unverified.

## v2.3.2 — Search and rendering performance (2026-11-29)
- **Changed:** Clear input before list restoration; reuse product DOM rows and category chips; expand/collapse only the selected row; cache search indexes per immutable catalog item for typed and voice search.
- **Removed:** Repeated full-table HTML generation on search/filter, view-mode category dropdown generation and duplicate expanded/print rate markup. No user-facing features removed.
- **Tech:** Vanilla JavaScript, WeakMap, DOM reconciliation, requestAnimationFrame, CSS print rules and refreshed service worker cache. No new dependencies or database changes.
- **Verification:** Syntax checks passed (app, search, service worker); 78 ranking comparisons passed; voice choice and index invalidation passed; DOM-double tests passed for row identity, clear scheduling, category order, expansion, editing, empty results and data refresh; print CSS checked statically. No live browser/Firebase or mobile timing benchmark.

## v2.3.1 — Moti Store branding (2026-11-29)
- **Changed:** App, login, print heading and installed app name to Moti Store; search clear (✕) icon is red; microphone moved to the left, replacing the magnifying glass.
- **Removed:** Previous user-facing Rate Board branding; no functional features removed.
- **Tech:** HTML, Tailwind CSS, PWA manifest and refreshed service worker cache.

## v2.3 — Single-name product editor (2026-11-29)
- **Changed:** One English/Hinglish name field; existing Hindi aliases and multi-rate editing retained. New items start without a Hindi alias.
- **Removed:** Hindi name input and automatic Hindi suggestions.
- **Tech:** HTML, Vanilla JS, Firestore, multilingual smart search and refreshed PWA cache.

## v2.2 — Multilingual ranked search (2026-11-26)
- **Added:** Catalog-ranked exact, synonym, phonetic/transliterated and typo matches; multiple speech alternatives; automatic alternate recognition language on retry.
- **Changed:** All query words must match; highest relevance first; original sequence retained for empty search.
- **Removed:** Manual Hindi/English voice toggle; broad synonym expansion between unrelated products.
- **Tech:** Vanilla JS, Unicode normalization, Devanagari transliteration, Damerau-Levenshtein edit distance, Web Speech API, PWA. No new paid service.

## v2.1 — Compact mobile navigation (2026-11-26)
- **Added:** Store icon menu, top search, bottom-left live item count.
- **Changed:** Smaller horizontal category chips; editor actions, print and sign-out moved into the menu; service-worker cache refreshed.
- **Removed:** Large title/subtitle, standalone View Mode, category and sort dropdowns, Simple View badge; original item sequence remains.
- **Tech:** HTML, Tailwind CSS, Vanilla JavaScript, service worker/PWA; existing Firebase and fuzzy search retained.

## v2.0.1 — Documentation (2026-11-24)
- **Changed:** First-person README with problem statement, features, stack, structure and setup.
- **Removed:** No application features.
- **Tech:** Markdown.

## v2.0 — Compact rates & smart names (2026-11-23)
- **Added:** Multiple quantity/whole-rupee rates per item; compact expandable mobile cards; first rate shown by default; editable English/Hindi names; offline typo-tolerant search; CSV and print include all rates.
- **Changed:** Existing single-rate Firestore items are read automatically; edited items store `variants` and retain legacy first-rate fields.
- **Removed:** Price ranges, decimal price entry and large per-rate rows.
- **Tech:** Vanilla JavaScript, Levenshtein fuzzy matching, offline grocery Hindi dictionary, Tailwind CSS, Firebase Auth/Firestore, service worker/PWA, Netlify.

## v1.1 — Mobile UI
- **Added:** Sticky search, category chips, touch-friendly price editing, larger mobile prices.
- **Removed:** Nothing.
- **Tech:** HTML, CSS, JavaScript, Firebase, Netlify.

> Update this file with short Added / Changed / Removed / Tech notes after every future release merged to main.
