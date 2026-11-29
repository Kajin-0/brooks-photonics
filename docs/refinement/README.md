# Precision website refinement — review package

Feature branch: `refine/precision-website`, based on production/main **dc1f01536deb2a791f780765ed8111e6c6b6e37c**. The [baseline audit](BASELINE.md) was committed before website changes. **Visual approval is required before merge or deployment.** This PR has not been merged or deployed.

- [Before/after verification, SEO, accessibility and performance](VERIFICATION.md)
- [Scientific integrity policy, protected assets and claim provenance](SCIENTIFIC-INTEGRITY.md)
- [Separate organic growth roadmap and access requirements](ORGANIC-GROWTH-ROADMAP.md)
- [Reproducible checks](../../scripts/qa/README.md)

## Editorial changes

Counts exclude navigation, footer, form labels/values and the essential handling warning; include headings and link text. [Consistent count evidence](evidence/editorial-counts.json). Section counts are direct children of `main`, not nested article groupings.

| Page | Words before → after | Sections before → after | Editorial change |
| --- | --- | --- | --- |
| Home | 362 → 161 | 7 → 4 | Retained exact hero headline/style and consultation path. Removed metrics, trust strip, duplicate instructions and review method. Four sections: hero, capabilities, selected work/resources, contact invitation. |
| Services | 390 → 305 | 7 → 6 | Retained all six technical scope cards, input-data specifications, report/image links, 3–6 page document and 5–7 day turnaround. Removed repetitive eyebrows and closing/secondary consultation CTAs; corrected the case summary qualification and restored exact source units/value. |
| About | 190 → 107 | 5 → 3 | Removed deliverable cards duplicated on Services; consolidated purpose, assumptions and validation approach. |
| Utilities | 166 → 138 | 3 → 3 | Shortened introductions and card copy, removed empty card height, retained all eight Foundry stations and both scientific limitations. Links to measurement references. |
| Contact | 92 → 85 | 2 → 2 | Removed repeated form-introduction wording and an unnecessary eyebrow; endpoint, field names, native validation, compatibility anchors, one-business-day commitment and sensitive-data warning retained. |

Home copy is reduced 56%; the five commercial pages total 1,200 → 796 words (34% reduction). Services is five words over its approximate budget to retain technical scope and case evidence. Utilities' 138 words include exempt model/calibration qualifications; no qualification was removed to meet the copy guide.

Commercial sections now use 64 px desktop / 48 px mobile spacing, existing cards have less empty height, headings align with the existing hero reading axis, and footer spacing/duplicate consultation links are reduced. The seven requested viewport widths were checked. The 320 px header has a smaller logo/wordmark size and tighter gap solely to fit, with the same logo asset and font families. All brand color tokens, body and H1 fonts, H1 sizes, hero background and hero padding match the baseline at all seven widths across five commercial pages.

## Screenshots

Actual full-page captures at 375 and 1440 CSS px, device scale 1. Baseline production captures are also retained in `evidence/production/`. The technical screenshots show the actual published educational apps and article figures. They are not new experimental results.

| Page | Mobile before | Mobile after | Desktop before | Desktop after |
| --- | --- | --- | --- | --- |
| Home | [375](evidence/before/home-375.png) | [375](evidence/after/home-375.png) | [1440](evidence/before/home-1440.png) | [1440](evidence/after/home-1440.png) |
| Services | [375](evidence/before/services-375.png) | [375](evidence/after/services-375.png) | [1440](evidence/before/services-1440.png) | [1440](evidence/after/services-1440.png) |
| About | [375](evidence/before/about-375.png) | [375](evidence/after/about-375.png) | [1440](evidence/before/about-1440.png) | [1440](evidence/after/about-1440.png) |
| Utilities | [375](evidence/before/utilities-375.png) | [375](evidence/after/utilities-375.png) | [1440](evidence/before/utilities-1440.png) | [1440](evidence/after/utilities-1440.png) |
| Contact | [375](evidence/before/contact-375.png) | [375](evidence/after/contact-375.png) | [1440](evidence/before/contact-1440.png) | [1440](evidence/after/contact-1440.png) |
| Article directory | [375](evidence/before/posts-375.png) | [375](evidence/after/posts-375.png) | [1440](evidence/before/posts-1440.png) | [1440](evidence/after/posts-1440.png) |
| Classes | [375](evidence/before/class-375.png) | [375](evidence/after/class-375.png) | [1440](evidence/before/class-1440.png) | [1440](evidence/after/class-1440.png) |
| WFC3/IR case | [375](evidence/before/case-studies_wfc3-ir-ramp-375.png) | [375](evidence/after/case-studies_wfc3-ir-ramp-375.png) | [1440](evidence/before/case-studies_wfc3-ir-ramp-1440.png) | [1440](evidence/after/case-studies_wfc3-ir-ramp-1440.png) |
| Radiometry article | [375](evidence/before/posts_radiometry-source-radiance-to-detector-signal-375.png) | [375](evidence/after/posts_radiometry-source-radiance-to-detector-signal-375.png) | [1440](evidence/before/posts_radiometry-source-radiance-to-detector-signal-1440.png) | [1440](evidence/after/posts_radiometry-source-radiance-to-detector-signal-1440.png) |
| Lifetime article | [375](evidence/before/posts_carrier-lifetime-bandwidth-rise-time-375.png) | [375](evidence/after/posts_carrier-lifetime-bandwidth-rise-time-375.png) | [1440](evidence/before/posts_carrier-lifetime-bandwidth-rise-time-1440.png) | [1440](evidence/after/posts_carrier-lifetime-bandwidth-rise-time-1440.png) |
| Two-frequency noise article | [375](evidence/before/posts_photoconductor-noise-ratio-375.png) | [375](evidence/after/posts_photoconductor-noise-ratio-375.png) | [1440](evidence/before/posts_photoconductor-noise-ratio-1440.png) | [1440](evidence/after/posts_photoconductor-noise-ratio-1440.png) |
| Noise spectrum article | [375](evidence/before/posts_how-to-read-photodetector-noise-spectrum-375.png) | [375](evidence/after/posts_how-to-read-photodetector-noise-spectrum-375.png) | [1440](evidence/before/posts_how-to-read-photodetector-noise-spectrum-1440.png) | [1440](evidence/after/posts_how-to-read-photodetector-noise-spectrum-1440.png) |
| ENBW article | [375](evidence/before/posts_lock-in-noise-enbw-375.png) | [375](evidence/after/posts_lock-in-noise-enbw-375.png) | [1440](evidence/before/posts_lock-in-noise-enbw-1440.png) | [1440](evidence/after/posts_lock-in-noise-enbw-1440.png) |
| MCT simulator | [375](evidence/before/utilities_test-measurement-sim-375.png) | [375](evidence/after/utilities_test-measurement-sim-375.png) | [1440](evidence/before/utilities_test-measurement-sim-1440.png) | [1440](evidence/after/utilities_test-measurement-sim-1440.png) |
| Worksheet | [375](evidence/before/utilities_worksheet-375.png) | [375](evidence/after/utilities_worksheet-375.png) | [1440](evidence/before/utilities_worksheet-1440.png) | [1440](evidence/after/utilities_worksheet-1440.png) |
| Foundry | [375](evidence/before/utilities_lpe-reactor-375.png) | [375](evidence/after/utilities_lpe-reactor-375.png) | [1440](evidence/before/utilities_lpe-reactor-1440.png) | [1440](evidence/after/utilities_lpe-reactor-1440.png) |

## Intentionally preserved

- Existing palette, IBM Plex typography, Montserrat wordmark, logos, dark heroes, button/card vocabulary and restrained motion; native menu, keyboard focus, skip links and reduced-motion support.
- Original homepage headline and consultation URL; existing production and legacy URLs.
- Every scientific article's substantive body, equations, figures, sources and qualifications. Radiometry tables gain only keyboard focusability; long equations/tables/figures scroll within their containers.
- All reports, datasets, scientific figures, figure-generation scripts, webinar deck/calendar files; both case PDFs and unchanged detailed case body.
- Entire Foundry and worksheet files. MCT generated bundles, physics source and styles unchanged; its host adds an accessible-name adapter only.
- Case asset sync and social preview source/verification; Foundry build/check/test/metadata restoration. Foundry sync no longer rewrites editorial Utilities copy.
- Contact provider/endpoint, required/optional fields, honeypot, confirmation URL, email and data-handling warning. No live inquiry was sent.

## Remaining review and access requirements

Visual approval remains outstanding. Existing **serious** article contrast/ARIA issues and one simulator/worksheet contrast issue are explicitly recorded; automated checks find zero **critical** violations. This is not a full accessibility conformance certification. The case source-pin mismatch, old unitless detailed-case highlight, historical date verification and unverified downstream form delivery are documented in [verification](VERIFICATION.md) and [scientific policy](SCIENTIFIC-INTEGRITY.md). No speculative numerical correction was made to reports or applications.

Search Console/analytics reporting, DNS ownership verification if needed, Formspree delivery review and any distribution/outreach require the specific permissions described in the [separate roadmap](ORGANIC-GROWTH-ROADMAP.md). No account or DNS access was assumed and no new instrumentation was added.
