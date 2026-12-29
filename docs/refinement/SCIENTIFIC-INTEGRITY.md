# Scientific-content integrity policy and change ledger

This refinement preserves scientific distinctions ahead of copy budgets. Its policy applies to articles, reports, figures, scripts, simulations and summaries that describe technical results.

## Policy

1. Record an original source, pinned revision or explicit derivation for every new or modified substantive scientific claim. If evidence is unavailable, preserve and flag the existing assertion or omit an unsupported addition. Do not invent a replacement.
2. Numerical results retain physical units, input conditions, assumptions, uncertainties, model limitations and the reproducibility path. Precision and rounding must match the original evidence and must not imply greater certainty. A short summary must link to the full evidence.
3. Explicitly distinguish measured, calculated, simulated and literature-derived results. A screenshot of an educational tool remains a simulation screenshot; it is not experimental validation. Do not synthesize laboratory imagery or decorative measurement plots.
4. Keep qualifications attached to the claims they limit. Do not remove model limits, data-handling warnings or calibration requirements to meet editorial budgets.
5. Protect existing derivations, references, source figures, reports, datasets and numerical code. Never edit a generated application bundle as a shortcut. Work in the application's source repository when substantive behavior changes are authorized, then use its established synchronization workflow.
6. For intentional scientific changes, document source revision, changed wording/numbers, units, conditions, limitations and reproducible checks before review. Preserve historical baseline evidence; create a new manifest for a later authorized scientific revision.

## Evidence preserved

[Scientific integrity manifest](evidence/scientific-integrity.json) records SHA-256 hashes from `dc1f01536deb2a791f780765ed8111e6c6b6e37c`. `python3 scripts/check_site.py --integrity` compares all listed binary/text assets and the **entire body** of every technical article and the detailed case page (normalizing only the explicitly listed `tabindex="0"` addition on radiometry tables) against the baseline. Article head metadata can improve without changing scientific content. The single table-attribute normalization makes the new horizontal scroll region keyboard reachable; no table text, units or equations change.

Protected files include all existing scientific figures and their generation scripts, both case PDFs, the services PDF, webinar deck/calendars, Foundry files, worksheet HTML/CSS/JS and simulator generated CSS/JS/physics worker plus worker source. The MCT host HTML is the sole application-wrapper exception: it loads an accessibility adapter that supplies names from existing visible labels. It does not set values, dispatch control events or touch calculations. Its generated bundles and scientific worker remain byte-identical.

## Modified claim ledger

| Location | Change | Source / derivation | Conditions and limits |
| --- | --- | --- | --- |
| Home capabilities | Compressed existing scope; retained electrical, spectral, noise and frequency-response distinction | Baseline homepage and `/services/#technical-focus`; full scope remains on Services | No new service capabilities or prediction accuracy claims |
| Home WFC3/IR link | Public Hubble measurements distinguish a changing background from detector response | Unchanged `/case-studies/wfc3-ir-ramp/`, especially “What the result changed” and linked reports | Example uses public HST WFC3/IR data; does not imply a client engagement |
| Services case summary | Replaced categorical exclusion of an intrinsic effect with “evidence supported an external background; an intrinsic detector explanation was not required” | Detailed case page final interpretation: intrinsic HgCdTe material explanation was not required | Evidence-based interpretation, not a universal exclusion of intrinsic detector behavior |
| Services median highlight | Replaced unitless rounded `0.111` with `0.11108`, labeled “Source-free median difference, e−/s/pixel” | Unchanged detailed case text: post-transient source-free median was **0.11108 e−/s/pixel below archived FLT median** | Same affected public dataset and post-transient fit; not a general detector correction or new measurement; link to full report preserved |
| Utilities | Shortened tool descriptions, preserving the complete eight-station list and both qualification statements | Existing Utilities copy and actual Foundry tool tabs | Preset demonstrations, not calibrated process predictions; no experimentally validated prediction claim |
| Article schema | Added TechArticle to lifetime and radiometry pages | Existing title/summary, visible `time` publication dates, explicit `article:modified_time`, existing verified preview images | No invented person, credentials, ratings, authorship or dates; publisher is the existing site organization |
| Sitemap | Reused explicit article modification metadata; omitted unverifiable commercial lastmod | Existing article head metadata | Synchronization commits do not establish scientific modification dates |

All other commercial edits are subtraction, navigation or restatement of existing information. No new numerical output, equipment image, technical figure, statistic, testimonial or client claim is introduced.

## Existing issues requiring owner review

- Detailed case-page highlight still shows rounded unitless `0.111`, although its body states the full result and units. The case body is intentionally unchanged; Services now gives the exact existing value and units. A later explicitly reviewed case-summary edit can reconcile the highlight without regenerating evidence.
- Case-page source link pins `cb6e1ff3c151d8aa5b3d58947f5cdd3d88c2b1d7`; case asset synchronization pins `e5da197f006004cd5c362219758d8299d591ec0f`. The PDFs/figures remain unchanged and workflow verifies their pinned hashes. The owner must reconcile the source link and report revision before updating either; this refinement does not assert the two refs have identical provenance.
- Article publication/modification dates are retained source assertions. Their historical accuracy was not independently certified. Old sitemap dates that conflicted with explicit page metadata were removed/reconciled; commit dates were not substituted.
- Educational models are not certified process or detector predictions. Unchanged model files and matched deterministic worker responses establish absence of regression, not experimental validity.

Residual serious accessibility findings in scientific figures/markup are recorded separately in verification evidence. They are not concealed by editing diagrams or weakening scientific content.

## Final owner-authorized reconciliation

The previous “existing issues” list above records the initial audit, not the final release state. The source/product revision mismatch and unitless highlight are now resolved with [traceable Git/PDF/code/data evidence](WFC3-PROVENANCE.md). Analysis/build code is cb6e1ff, generated products e5da197; they are not binary-equivalent. Both current PDFs match e5da197 exactly.

The detailed case page and Services now show **−0.11108 e−/s/pixel**, explicitly the robust median pixelwise **post-transient fit minus archived FLT residual**. This corrects the initial ambiguous “source-free median difference” wording; the statistic is not a difference of separately computed medians. Conditions, sign, precision, residual NMAD interpretation and source paths are recorded in the provenance report and JSON. No results, reports, figures, datasets or model code were regenerated.

The integrity manifest retains the original case-body hash and adds one explicit reviewed body revision with its new hash, reason and evidence pointer. Five article bodies remain protected as before (only the previously listed table focus attribute normalization). All 78 protected scientific assets remain byte-identical. Initial audit artifacts are preserved in the [verified repository archive](evidence/ARCHIVE.md).

## Photon Genie UV routing

The guide distinguishes an ultraviolet image from a UV index or irradiance reading. [Basler a2A2840-48umUV](https://www.baslerweb.com/en/shop/a2a2840-48umuv/) identifies the IMX487 and USB 3.0 interface. [Basler UV camera family](https://www.baslerweb.com/en-us/cameras/ace2x-uv/) describes matching optical components. Actual response depends on optics, filters and wavelength. [Solarmeter 8.0-RP](https://www.solarmeter.com/wp-content/uploads/solarmeter-8.0-rp-01252023.pdf) specifies 246–262 nm response for the remote probe. The guide only suggests this meter for a nominal 254 nm source. The recommendations are examples, with no calibration or safety certification implied.
