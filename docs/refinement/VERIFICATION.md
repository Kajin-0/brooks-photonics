# Before/after verification

> Historical initial PR #70 audit. The owner’s later continuous-deployment instruction supersedes its visual-approval gate. See [final refinement and release](RELEASE.md) and [verified evidence archive](evidence/ARCHIVE.md).

Candidate compared with exact-source baseline `dc1f01536deb2a791f780765ed8111e6c6b6e37c`. All measurements are dated 29 November 2026. [Baseline methods](BASELINE.md), [capture data](https://github.com/Kajin-0/brooks-photonics/blob/dcc70fa92ec3c107d5c5839a077c3511a38315cd/docs/refinement/evidence/after/audit.json), [functional checks](evidence/functional-smoke.json), [brand comparison](evidence/brand-comparison.json) and [scientific hashes](evidence/scientific-integrity.json) are preserved for review.

## Responsive and visual checks

- 16 principal pages × **7 widths**: 320, 375, 390, 768, 1024, 1440, 1920 CSS px; **112 page/viewport checks**. Zero document horizontal overflow, zero captured page JavaScript errors. Full-page desktop/mobile before/after screenshots for every page are linked in the [review gallery](README.md).
- Long mathematics, the radiometry table and existing scientific figures can scroll inside their own regions. They were not shrunk, reinterpreted or clipped at document level. Radiometry tables are keyboard focusable. No `overflow:hidden` was added to the document as a workaround.
- All brand custom-property tokens, body/H1 font families, H1 sizes, hero background/padding and H1 color match before/after across **35 commercial page/viewport comparisons**. Logo files are hash-identical. Font loading moved from two CSS imports to an early head stylesheet with the same families/weights; no font was replaced.
- Existing reduced-motion behavior, native menu, focus outline and skip link pass manual browser interaction checks. The narrower 320 px wordmark uses the same fonts with a small size/gap adjustment to fit.

## Accessibility

axe-core 4.11.0 WCAG 2 A/AA and 2.1 A/AA at 375 and 1440 px, plus keyboard/reduced-motion and dynamic simulator controls. **Zero critical violations** in final captures. All five commercial pages, the directory, Classes, the detailed case and Foundry have zero violations in the captured default states. The simulator's six critical unlabeled controls now have accessible names; expanded Chopper/Preamp controls were also exercised.

Remaining **pre-existing serious findings** are listed below. They are not represented as passes or full WCAG conformance. Automated `incomplete` results also remain in raw data and need human assessment. No new violation remains from the table scroll change.

| Page | Residual finding IDs | Desktop/mobile affected nodes |
| --- | --- | --- |
| /posts/radiometry-source-radiance-to-detector-signal/ | color-contrast | 375 px: 2, 1440 px: 2 |
| /posts/carrier-lifetime-bandwidth-rise-time/ | aria-prohibited-attr, color-contrast | 375 px: 3, 1440 px: 3 |
| /posts/photoconductor-noise-ratio/ | aria-prohibited-attr, color-contrast | 375 px: 6, 1440 px: 6 |
| /posts/how-to-read-photodetector-noise-spectrum/ | color-contrast | 375 px: 2, 1440 px: 2 |
| /posts/lock-in-noise-enbw/ | aria-prohibited-attr, color-contrast | 375 px: 12, 1440 px: 12 |
| /utilities/test-measurement-sim/ | color-contrast | 375 px: 0, 1440 px: 1 |
| /utilities/worksheet/ | color-contrast | 375 px: 1, 1440 px: 1 |

Article findings concern inverse metadata/caption contrast and existing equation-label ARIA semantics. Simulator has a slightly low-contrast hum status; worksheet has a low-contrast existing link. These need focused source/markup review later. Scientific SVGs/images and application visual identities remain unchanged.

## Technical SEO and links

- All **5/5** published `posts.json` entries appear as normal links in initial `/posts/` HTML; tested with JavaScript disabled, including navigation into radiometry. The runtime fetch was removed. `scripts/site_discovery.py --write` generates the committed directory and sitemap; `--check` detects drift.
- **34 HTML documents** checked for local href/src targets and fragments: zero missing targets or broken fragments. This covers report downloads and existing tool/legacy URLs. External URLs were not exhaustively recrawled; link validity is not a claim about third-party uptime.
- **16 sitemap entries**, each unique, present, canonical and indexable. All five article routes included; all three utilities retain their canonical URLs. Thank-you/confirmation/404 pages remain noindex and excluded. Robots still permits crawling and declares the sitemap.
- Legacy commercial/article `.html` redirect files retain canonical/noindex/meta refresh and query/hash-preserving script behavior. No claim of server-side 301 redirects is made. The app-owned MBE redirect remains unchanged.
- TechArticle JSON-LD now exists for all five articles. New blocks use existing page title/summary, visible publication date, explicit modification date and verified image; no invented author/person/ratings. Existing schema remains intact. Sitemap modification dates reuse explicit article metadata; unverifiable commercial dates are omitted.
- Existing social-preview validator passes all **5** 1200×630 PNGs and required metadata. Running the social sync and directory generator again leaves article/discovery bytes unchanged. No preview image was generated or altered by this task.
- No first-party GA/GTM/gtag, Plausible, Umami or Clarity code found in inspected HTML/JS. No new analytics added. Server-side/account instrumentation remains unverified.

## Functional and scientific protection

All [seven functional checks](evidence/functional-smoke.json) pass: native form validation/intercepted POST contract; worksheet edit/reload/export; MCT bias/chopper/preamp and I–V view; Foundry station/focus controls; no-JavaScript article discovery; 320 px keyboard/reduced motion; **36 seeded generated physics-worker comparisons** at 77/298/300 K and 0/0.5/1/1.5/3.5/4 V with covered/uncovered inputs. Worker outputs match baseline exactly. This is regression parity, not experimental model validation.

**78 scientific/asset files** are hash-identical; six article/case bodies match, allowing only the explicitly recorded radiometry table `tabindex` addition. All generated application bundles and numerical source remain untouched. Detailed reports, figures, reference lists and derivations remain intact. [Policy and changed-claim ledger](SCIENTIFIC-INTEGRITY.md) records the commercial case qualification and source-unit correction.

Contact still uses `https://formspree.io/f/xykjzoyz`, POST, the same named fields, native required/email validation, honeypot and `/thanks/` return value. Both inquiry anchors, direct email, response commitment and warning remain. The outgoing form contract was intercepted and fulfilled locally; **no live submission was sent**. Actual downstream email delivery requires Formspree dashboard evidence or separately authorized testing.

Foundry synchronization retains its build/check/test and host metadata restoration, and writes only the application directory; it cannot rewrite the refined Utilities copy. Case synchronization remains pinned and writes only reports/images. Social synchronization preserves head metadata automation and regenerates static discovery. New CI checks local discovery/links/contact/sync boundaries and existing preview integrity. The frozen scientific hash comparison is an explicit task check, so future authorized source synchronizations can establish a new reviewed scientific baseline rather than silently rewriting this historical one.

## Local checks

```text
python3 scripts/check_site.py --integrity
  PASS: 34 HTML documents, internal targets/fragments, 5 articles,
        16 canonical sitemap entries, legacy URLs, contact/sync contracts,
        scientific file/body hashes
python3 scripts/social_previews.py --check
  PASS: all five metadata/PNG previews
python3 scripts/social_previews.py --fix + site_discovery.py --write
  PASS: no further byte changes (synchronization idempotence)
node --check (accessibility adapter and QA scripts)
  PASS
git diff --check
  PASS
```

There is no repository frontend build or pre-existing general test suite; the production site remains buildless. QA npm dependencies are isolated in `scripts/qa` and never loaded by the website. No paid service or infrastructure was added.

## Lighthouse laboratory performance

Same machine, Chromium 156, Lighthouse 13.0.1, mobile 360×640 DPR 1, simulated default mobile throttling / 4× CPU slowdown, cold storage, **three runs per page**. Browser capture/interaction jobs finished before collection. External Google font requests remain live. Results are lab measurements, not Core Web Vitals field data or production traffic.

A local preview server stopped during collection. Those navigation errors (`CHROME_INTERSTITIAL_ERROR`) are explicitly excluded and rerun after restoring the same server/source; they are not reported as zero performance scores. The runner now fails on unavailable preview/runtime errors and can resume completed valid runs. [Excluded-run diagnostic](https://github.com/Kajin-0/brooks-photonics/blob/dcc70fa92ec3c107d5c5839a077c3511a38315cd/docs/refinement/evidence/lighthouse-invalid-runs.json).

[Before run settings/metrics](evidence/lighthouse-before.json), [after run settings/metrics](evidence/lighthouse-after.json).

| Page | Before performance runs | After performance runs | Median before → after | After accessibility / best practices / SEO |
| --- | --- | --- | --- | --- |
| / | 94, 95, 94 | 97, 97, 97 | 94 → 97 | 100 / 100 / 100 |
| /services/ | 90, 90, 90 | 94, 97, 96 | 90 → 96 | 100 / 100 / 100 |
| /about/ | 94, 94, 91 | 97, 97, 97 | 94 → 97 | 100 / 100 / 100 |
| /utilities/ | 94, 91, 91 | 94, 97, 94 | 91 → 94 | 100 / 100 / 100 |
| /contact/ | 90, 91, 94 | 100, 100, 96 | 91 → 100 | 100 / 100 / 100 |

No unexplained median performance regression. The same fonts are discovered earlier, which removes the measured import dependency; no scientific app is counted as a lightweight commercial page. Scores vary across runs, so the report includes all values rather than selecting a best score. All 30 full LHRs are included in [the compressed report archive](https://github.com/Kajin-0/brooks-photonics/blob/dcc70fa92ec3c107d5c5839a077c3511a38315cd/docs/refinement/evidence/lighthouse-full-reports.tar.gz). Utilities improved from a median 91 to 94, one point below the practical 95 target; its runs were 94/97/94 with live render-blocking Google Fonts variation. That remaining limit is disclosed rather than replacing runs with a best result.

## Unresolved and permission requirements

- Visual approval before merging/deploying; neither action is authorized by completion of automated checks.
- Residual serious accessibility issues listed above; automated checks do not certify conformance or all screen-reader/assistive-technology behavior.
- Case report/source-ref mismatch and the unchanged detailed-page unitless highlight; owner provenance review required before changing the pinned reports or detailed evidence.
- Historical article dates are existing assertions, not independently certified history.
- Search Console/analytics state, DNS ownership and downstream Formspree delivery require the narrowly scoped access documented in the [growth roadmap](ORGANIC-GROWTH-ROADMAP.md). They were not assumed.
- No live form, social post, outreach message, paid service, merge or deployment was performed.
