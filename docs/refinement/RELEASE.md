# Final refinement and production release — PR #70

The owner authorizes autonomous continuous deployment; visual review follows release. `AGENTS.md` records the standing workflow and rollback requirements. This report supersedes the initial candidate's visual-approval gate. Deployment completion is recorded in the PR release report after live verification; a passing candidate check alone is not a successful release.

## Focused changes

Homepage sections are now **Technical capabilities** and **Technical resources**, with a single concise capability introduction. Resource links use existing branded treatments, permanent underlines and normal keyboard focus. The Utilities hero is **Photonics tools and simulators**. Its existing cards form a balanced three-column row at ≥1200 CSS px; smaller screens retain the previous responsive grid. No new palette, font, equipment imagery or application interface is introduced.

| Main content | Original production | Initial PR | Final | Original → final sections |
| --- | ---: | ---: | ---: | --- |
| Home | 362 | 161 | 140 | 7 → 4 |
| Services | 390 | 305 | 306 | 7 → 6 |
| About | 190 | 107 | 107 | 5 → 3 |
| Utilities | 166 | 138 | 132 | 3 → 3 |
| Contact | 92 | 85 | 85 | 2 → 2 |

Five-page total **1,200 → 770 words** (36% reduction). Counts exclude navigation/footer/form labels and essential handling warnings. Scientific qualifications are preserved; restrictive commercial budgets do not apply to the clarified case evidence. [Counting evidence](evidence/final-editorial-counts.json).

## Representative screenshots

| Page | Original mobile | Final mobile | Original desktop | Final desktop |
| --- | --- | --- | --- | --- |
| Home | [375](evidence/before/home-375.png) | [375](evidence/final/home-375.png) | [1440](evidence/before/home-1440.png) | [1440](evidence/final/home-1440.png) |
| Utilities | [375](evidence/before/utilities-375.png) | [375](evidence/final/utilities-375.png) | [1440](evidence/before/utilities-1440.png) | [1440](evidence/final/utilities-1440.png) |

## Scientific provenance and integrity

[Reconciliation](WFC3-PROVENANCE.md): cb6e1ff is the analysis/build source; e5da197 is the generated-products child. The two website PDFs match e5da197 byte for byte. Code, data and the two PNG figure inputs are identical between revisions; PDF binaries differ. The technical report identifies cb6e1ff. Links now identify the published products and explain both roles.

The detailed page and Services show **−0.11108 e−/s/pixel**, the robust median pixelwise post-transient-fit-minus-FLT residual for icqtbbbxq, not the difference of separately reported medians. Source-free/DQ selection, clean fit start (read 7, 702.934448 s), NMAD scatter and precision are documented. Reports, figures, datasets and numerical code were not regenerated.

The manifest preserves all 78 original file hashes and the five article bodies. Its explicit, evidence-linked case-body revision covers the corrected source links, signed residual and explanation. This proves asset preservation and traceable wording changes; it is not a new experimental validation.

## Focused verification

- All four changed pages (home, Utilities, Services, case) at 320, 375, 390, 768, 1024, 1440 and 1920 px: **28 checks**, zero document overflow, zero page errors, preserved brand tokens and font families, zero critical axe findings at desktop/mobile. [Evidence](evidence/final-browser-checks.json).
- All seven functional smoke checks pass: native form validation/intercepted POST, worksheet persistence/export, MCT controls and expanded labels, Foundry controls, no-JavaScript discovery, keyboard/reduced motion and **36** deterministic physics-worker comparisons. No live contact inquiry is sent. Parity does not establish physical model validity.
- Static checks cover 34 HTML pages, all internal targets/fragments, 5 initial-HTML articles, 16 canonical sitemap URLs, existing social previews, sync ownership and scientific hashes. No unrelated comprehensive Lighthouse rerun; the initial 30 laboratory runs remain archived and are not field data.
- The official GitHub Pages build is checked against the complete public inventory: every public file must remain byte-identical and no internal file may be emitted. In particular, `assets/docs` and all application assets must survive; root `docs`, `scripts`, QA dependencies and archives must not be deployed.

## Repository and deployment hygiene

The initial evidence tree had **111 files / 72,285,231 bytes**. Every original file was verified before cleanup against immutable commit dcc70fa92ec3c107d5c5839a077c3511a38315cd and the fetched remote archive branch. [Accessible archive and inventory](evidence/ARCHIVE.md). Shared history remains intact. Git now retains concise reports, provenance manifests, tests, summaries and representative screenshots; raw duplicates/full audits/Lighthouse archive are outside the active tree.

The existing GitHub Pages branch build now uses `_config.yml` exclusions instead of `.nojekyll`, solely as a static passthrough/filter. There is no frontend framework or hosting migration. CI verifies the real emitted inventory, not just the configuration text. The root exclusion `docs` is separate from `assets/docs`.

## Production verification and rollback

Previous verified production revision: **dc1f01536deb2a791f780765ed8111e6c6b6e37c**, freshly compared byte for byte before release. [Rollback observation](evidence/pre-release-production.json). Final merged SHA, Pages run, live byte/hash comparison, representative browser checks and exclusion probes are recorded in the completed PR report and production-verified Git ref after deployment. Revert the release merge to restore the previous public source; do not reset shared history.

## Remaining limits and next priority

Pre-existing serious article metadata/caption contrast/ARIA findings and one simulator/worksheet contrast issue remain documented in the historical audit. No complete WCAG conformance is claimed. Historical article dates remain source assertions. Downstream Formspree delivery and Search Console/analytics account state require the separate scoped access in the growth roadmap; this release neither sends a live inquiry nor creates instrumentation.

Next priority: establish measured Search Console discovery/query baselines, then distribute the existing verified technical resources. Validate demand and numerical assumptions before building one narrowly scoped engineering calculator. Do not start another redesign or implement the entire content roadmap.
