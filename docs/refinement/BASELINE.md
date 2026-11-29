# Exact-source baseline — 29 November 2026

> Historical initial PR #70 audit. The owner’s later continuous-deployment instruction supersedes its visual-approval gate. See [final refinement and release](RELEASE.md) and [verified evidence archive](evidence/ARCHIVE.md).

Captured and committed before implementation. Scope is incremental refinement of the existing static GitHub Pages website, with no framework or hosting change.

## Source and deployment

- Latest fetched `origin/main`: **dc1f01536deb2a791f780765ed8111e6c6b6e37c**, committed 2026-11-13 15:37:47 UTC, “Sync social preview metadata”.
- Feature branch: `refine/precision-website`; isolated worktree. The older local main checkout was left untouched.
- Production: https://brooks-photonics.com/ — HTTP 200, GitHub Pages, Last-Modified 2026-11-13 15:43:02 GMT. [Response headers](https://github.com/Kajin-0/brooks-photonics/blob/dcc70fa92ec3c107d5c5839a077c3511a38315cd/docs/refinement/evidence/production-headers.txt).
- Public Actions run [43454530078](https://github.com/Kajin-0/brooks-photonics/actions/runs/43454530078), “pages build and deployment”, completed successfully for this exact SHA. [API snapshot](https://github.com/Kajin-0/brooks-photonics/blob/dcc70fa92ec3c107d5c5839a077c3511a38315cd/docs/refinement/evidence/deployment-workflows.json).
- All 13 principal HTML documents, `posts.json`, sitemap and robots matched production **byte for byte**, not just visually. [Hashes, headers and comparison results](https://github.com/Kajin-0/brooks-photonics/blob/dcc70fa92ec3c107d5c5839a077c3511a38315cd/docs/refinement/evidence/deployment.json). The authenticated Pages settings API was unavailable; build evidence and direct response comparison establish the observed deployment state, without claiming access to hosting settings.
- Previous social validation run failed on the earlier SHA; current `python3 scripts/social_previews.py --check` passes all five previews.

## Captures and method

[Production capture data](https://github.com/Kajin-0/brooks-photonics/blob/dcc70fa92ec3c107d5c5839a077c3511a38315cd/docs/refinement/evidence/production/audit.json) and [exact-source capture data](https://github.com/Kajin-0/brooks-photonics/blob/dcc70fa92ec3c107d5c5839a077c3511a38315cd/docs/refinement/evidence/before/audit.json) include desktop and mobile screenshots for **16 pages**: home, services, about, utilities, contact, article directory, classes, WFC3/IR case, all five articles, MCT simulator, worksheet and Foundry. Screenshot filenames use route words joined by underscores plus `-375.png` or `-1440.png`; home is `home`.

The exact source was served unmodified from a separate archived checkout on loopback. Chromium 156.0.0.0, device scale 1, 900 px height; 320, 375, 390, 768, 1024, 1440 and 1920 CSS px. Fonts and page network idle were awaited. Animations were allowed to settle. Screenshots are actual browser captures, including real educational application output. No new scientific imagery or plotted data was generated.

Principal-page examples: [home desktop](evidence/before/home-1440.png), [home mobile](evidence/before/home-375.png), [services desktop](https://github.com/Kajin-0/brooks-photonics/blob/dcc70fa92ec3c107d5c5839a077c3511a38315cd/docs/refinement/evidence/before/services-1440.png), [services mobile](https://github.com/Kajin-0/brooks-photonics/blob/dcc70fa92ec3c107d5c5839a077c3511a38315cd/docs/refinement/evidence/before/services-375.png). Production images are in `evidence/production/` with the same naming convention.

## Existing identity and styles

Computed values, including each viewport's font, colors, spacing, motion and component borders, are recorded in the capture JSON. Source cascade: `style.css`, `refinement.css`, `motion.css`, with services/content/case styles as applicable. Later declarations deliberately override older base values; do not flatten this cascade speculatively.

| Token / element | Observed value |
| --- | --- |
| Background / surface / soft surface | `#f4f3f5` / `#ffffff` / `#f8f7f9` |
| Ink / secondary ink | `#19161d` / `#5d5862` |
| Purple / dark purple / light purple | `#6a2e8e` / `#4d1f6b` / `#eee7f2` |
| Border | `#d9d5dc` |
| Hero / muted section / footer | `#17131b` / `#ebe9ed` / `#111015` |
| Container | 1160 px, 56 px desktop / 36 px mobile total gutter |
| Fonts | IBM Plex Sans 400/500/600/700; Montserrat 800/300 wordmark |
| Body | 17 px, line-height 1.58; 16 px at ≤640 px |
| Desktop home h1 | 78.4 px / 84.672 px, weight 700, max-width 850 px |
| Desktop home hero | 92 px top / 84 px bottom padding |
| Section spacing | 82 px desktop / 64 px mobile |
| Cards | Flat white surface, 1 px border, 3 px radius; feature min-height 238 px |
| Tools | Minimum 360 px height, 66 px heading top margin |
| Buttons | 47 px minimum height, 3 px radius, 14 px bold text |
| Footer | 68 px top, 54 px grid bottom, 70 px bottom bar |

Motion: 260 ms page entrance with 50–190 ms stagger; links/buttons/cards use 140–180 ms transitions. Native details mobile navigation, sticky header, visible focus outline, skip link and reduced-motion overrides already exist. These behaviors must remain.

## Copy, sections and hierarchy

[Source inventory](https://github.com/Kajin-0/brooks-photonics/blob/dcc70fa92ec3c107d5c5839a077c3511a38315cd/docs/refinement/evidence/source-baseline.json) records full main copy and H1–H4 hierarchy for every HTML page with a main landmark. Counts use parsed source text nodes joined with spaces, Unicode word tokens with internal hyphens/slashes retained, and exclude scripts, styles, navigation, footer, form labels/values, and `.form-note` (essential handling warning). Counts intentionally include section titles and link text. Utilities qualifications are included in the total, but exempt from editorial restrictions. Browser `words` fields predate this corrected text-node counting method and concatenate some adjacent tags; use the **source inventory** for editorial comparisons. Mathematics counts are not editorial targets.

| Page | Main words | Direct main sections |
| --- | ---: | ---: |
| Home | 362 | 7 |
| Services | 390 | 7 |
| About | 190 | 5 |
| Utilities | 166 | 3 |
| Contact | 92 | 2 |
| Article directory (initial HTML) | 159 | 2 |
| Classes | 90 | 3 |
| WFC3/IR case study | 466 | 9 |

The earlier working estimate of eight home sections counted one extra; the parsed source has seven. Home repeats “independent / physics-based” in hero metrics and trust strip; “bring the measurement and question” in introduction and closing CTA; and review methodology on home, Services and About. The home technical-scope links repeat three times. About's deliverable cards repeat Services. Contact's introductory form sentence repeats its hero.

Navigation: Home, About, Services, Classes, Utilities, Posts, **Request a review**. Mobile duplicates this route set inside native `details`. Primary consultation URL: `/contact/#inquiry-form`; compatibility anchor `#review-form` is present. Home contains three review buttons plus Services and example/report/article links. Header/footer consultation links repeat site-wide. Services also repeats the consultation invitation after the example and at the bottom. Exact heading and CTA lists are in capture data. Each principal commercial page has one H1, with section H2 and card H3 beneath it.

## Accessibility and layout

axe-core 4.11.0 WCAG 2 A/AA and 2.1 A/AA at 375 and 1440 px; all violations and incomplete automated checks are preserved in capture JSON. This is an automated audit, not a conformance certification.

- Shared footer copyright contrast 4.07:1 (required 4.5:1): serious violation on commercial pages.
- MCT simulator: **six critical unlabeled input violations**; one existing serious contrast issue on the hum status. Foundry has no violations in these automated default-state captures.
- Technical articles have existing serious contrast and some ARIA role issues. Do not repaint scientific figures merely to improve a score. Record residuals after focused fixes.
- 320 px shared header overflows on every shared-header principal page; radiometry also overflows at 375, 390 and 768 px, lifetime at 375 px, and noise-spectrum article at 768 px. Tool pages have no document overflow in tested default states.
- No page JavaScript errors in the captured default states.

## Performance baseline

[Lighthouse run summaries, settings and metrics](evidence/lighthouse-before.json). Lighthouse 13.0.1, Chromium 156, headless Linux, mobile 360×640 DPR 1, simulated standard mobile throttling / 4× CPU slowdown, fresh storage; **three sequential cold runs per page on loopback with browser captures finished**. These are laboratory tests, not real-user metrics. No production score is inferred. External Google font requests remain live and introduce variation. Full LHRs are also retained in the [before/after archive](https://github.com/Kajin-0/brooks-photonics/blob/dcc70fa92ec3c107d5c5839a077c3511a38315cd/docs/refinement/evidence/lighthouse-full-reports.tar.gz); summaries include configuration, FCP, LCP, speed index, TBT and CLS for each run.

| Page | Performance runs | Median | Accessibility runs |
| --- | --- | ---: | --- |
| / | 94, 95, 94 | 94 | 96, 96, 96 |
| /services/ | 90, 90, 90 | 90 | 96, 96, 96 |
| /about/ | 94, 94, 91 | 94 | 95, 95, 95 |
| /utilities/ | 94, 91, 91 | 91 | 95, 95, 95 |
| /contact/ | 90, 91, 94 | 91 | 96, 96, 96 |

Lighthouse identifies a render-blocking font import dependency (two Google Fonts imports discovered through stylesheets). Preserve families and weights while testing earlier discovery. The audit also shows the existing LCP delay; do not report an estimated saving as an observed result.

## SEO, analytics and protected content

- All 5 published articles exist in `posts/posts.json`, but only **4** appear in the directory's initial HTML. Radiometry is added by a runtime fetch. All 5 are in the 16-entry sitemap. Make the committed static directory generated and test it in CI.
- Canonical routes use trailing slash directories; legacy `.html` files contain noindex/follow, canonical, meta-refresh and a script retaining query/hash. Keep these files. `/index.html` uses a history replacement to `/`. This is client handling, not an HTTP 301 claim.
- Robots permits crawling and references the canonical sitemap. Confirmation pages remain noindex and absent from sitemap. No broken local links or fragments in the initial static inventory.
- Article social previews pass the existing PNG/metadata integrity check. Three articles already have TechArticle JSON-LD; radiometry and lifetime lack it. Their existing visible publication dates and `article:modified_time` provide source evidence; do not invent author credentials or replace dates with synchronization times.
- Sitemap dates conflict with article modification metadata (radiometry sitemap August 30 vs page September 7; lifetime sitemap August 28 vs page August 27). Historical dates are site assertions, not independently certified publication history. Reuse explicit dates or omit unverifiable lastmod.
- No GA/gtag, GTM, Plausible, Umami or Clarity instrumentation found in the inspected first-party HTML or application assets. This does not establish absence of server-side analytics. Search Console, DNS settings, analytics accounts and Formspree dashboard access are not available or assumed.
- Scientific assets: five complete article derivations/references, generated source SVGs and scripts, pinned case study PDFs/figures, services PDF, webinar deck, calendar files, simulator bundles/worker source and worksheet storage/export code. [SHA-256 baseline](https://github.com/Kajin-0/brooks-photonics/blob/dcc70fa92ec3c107d5c5839a077c3511a38315cd/docs/refinement/evidence/source-baseline.json) inventories 85 files under articles, figures, reports and applications; broader immutable coverage will be enforced by regression checks.
- Case summary says the transient was “not an intrinsic detector effect”; detailed evidence says an intrinsic explanation “was not required”. Align the commercial summary with the qualified evidence. The rounded `0.111` count-rate highlight lacks units; detailed case text gives **0.11108 e−/s/pixel**, post-transient source-free median below archived FLT median. Record any precise correction explicitly.
- Case source link pins `cb6e1ff3…`; asset workflow pins `e5da197f…`. This mismatch needs provenance reconciliation by the owner before claiming both refer to the same source revision. Do not repin or regenerate reports without that review.
- Foundry synchronization copies only generated app files plus literal edits to Utilities. Remove its ownership of editorial Utilities text while retaining app build/validation/metadata restoration. Case synchronization writes report/image directories only. Social synchronization writes article head metadata and preview assets. Preserve those boundaries and validate discovery after future syncs.

No live form was submitted. No deployment or merge was performed.
