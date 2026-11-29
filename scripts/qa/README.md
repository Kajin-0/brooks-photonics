# Repeatable browser evidence

Development-only tooling, separate from the buildless production website. Node 22+; use `npm ci --prefix scripts/qa`, then install Playwright Chromium if needed (`scripts/qa/node_modules/.bin/playwright install chromium`). Set `BROWSER_PATH` to an existing Chromium executable to reuse it. Lighthouse respects the same variable. No test sends a real contact inquiry.

Run separate static servers for an archived baseline and the candidate:

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory /path/to/baseline
python3 -m http.server 8766 --bind 127.0.0.1 --directory /path/to/candidate
node scripts/qa/capture.mjs baseline http://127.0.0.1:8765 /path/to/evidence/before
node scripts/qa/capture.mjs after http://127.0.0.1:8766 /path/to/evidence/after
```

Capture visits 16 principal pages at all seven requested widths, records computed styles/headings/CTAs/overflow/errors, and writes full-page 375/1440 screenshots plus axe WCAG 2 A/AA and 2.1 A/AA results. For local audits, absolute first-party asset requests from article HTML are fulfilled from that same local server, so candidate CSS is actually tested. CDN mathematics and Google fonts remain live. `production` mode uses only desktop/mobile widths and no request rewriting.

Run performance **after other browser jobs finish**, sequentially on the same machine/browser and unchanged source:

```sh
node scripts/qa/performance.mjs baseline http://127.0.0.1:8765 /path/to/evidence/performance-before
node scripts/qa/performance.mjs after http://127.0.0.1:8766 /path/to/evidence/performance-after
```

Each page receives three cold Lighthouse mobile runs; full JSON reports and a settings/metrics summary are written. Compare medians and ranges; these laboratory scores are not field performance. Avoid concurrent browser/load tests. The report records the exact user agent. Baseline capture word counts concatenated some adjacent text nodes; the updated capture script joins individual text nodes. Use `docs/refinement/evidence/editorial-counts.json` for the consistent before/after editorial counts.

Focused checks do not need npm dependencies:

```sh
python3 scripts/site_discovery.py --write
python3 scripts/check_site.py
python3 scripts/check_site.py --integrity
python3 scripts/social_previews.py --check
```

`--integrity` compares scientific file/body hashes to this refinement's frozen baseline. A future intentional scientific revision or app synchronization must carry its own provenance review and new baseline; do not silently update this historical evidence. Routine CI checks discovery, local links/fragments, canonical sitemap coverage, legacy redirects, contact contracts and synchronization boundaries without freezing legitimate future app revisions.

Functional smoke checks include an intercepted Formspree request, native validation, worksheet persistence/export, simulator control interaction and dynamic labels, Foundry station switching, no-JavaScript article discovery, keyboard/reduced-motion checks and 36 seeded physics-worker parity cases:

```sh
node scripts/qa/smoke.mjs http://127.0.0.1:8766 /path/to/functional-smoke.json /path/to/baseline
```

A `.invalid` test address is used only in a locally intercepted request. The generated model is compared at 77/298/300 K, 0/0.5/1/1.5/3.5/4 V, covered/uncovered, with a seeded random stream. Burnout returns an empty scope array by design. This establishes baseline parity, not physical accuracy. The no-JavaScript click test enables reduced motion to avoid a browser automation race with CSS smooth scrolling.

Production exclusions are verified using `python3 scripts/verify_public_build.py _site` after the official GitHub Pages Jekyll passthrough build. The build must preserve every public file byte for byte, including reports under `assets/docs`, and must emit no QA/docs/archive/dependency files. This is static deployment filtering, not a frontend framework migration.
