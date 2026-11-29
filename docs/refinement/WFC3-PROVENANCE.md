# WFC3/IR case provenance reconciliation

Verified on 29 November 2026 against the actual Git objects of [BrooksPhotonics/brooks_photonics_cases](https://github.com/BrooksPhotonics/brooks_photonics_cases). The old Kajin-0 URL redirects to that repository. [Machine-readable evidence](evidence/wfc3-provenance.json) contains original/current report hashes, figure hashes, derived results and archived FITS manifest.

## Two revisions with distinct roles

- **cb6e1ff3c151d8aa5b3d58947f5cdd3d88c2b1d7** pins the analysis/report-build code and its typography workflow. The nine-page technical PDF identifies build source **cb6e1ff3c151**. The six-page client edition does not expose a source SHA in extracted text.
- **e5da197f006004cd5c362219758d8299d591ec0f** is its direct generated-products child. Both website PDFs match this revision **byte for byte**, and differ from the PDFs stored at cb6e1ff. The revisions are not treated as interchangeable binary products.
- Exact Git comparison confirms that analysis code, raw inventory, derived numerical data and the two PNG inputs used for website figures are unchanged between those revisions. Differences are ten generated SVG files and the two PDF binaries. The website WebPs remain unchanged from the original website baseline; their PNG input hashes match the synchronization workflow's verified hashes. No images or reports were regenerated here.
- The website source/product links now pin e5da197 and explain that its reports were built from cb6e1ff. The asset synchronization workflow stays pinned to e5da197 and its existing report/PNG integrity checks.

## The signed 0.11108 result

The traceable key is `clean_read_vs_flt.median_residual_e_s` in [flt_reconstruction_metrics.json](https://github.com/BrooksPhotonics/brooks_photonics_cases/blob/e5da197f006004cd5c362219758d8299d591ec0f/cases/001_wfc3_ir_ramp_anomaly/data/derived/flt_reconstruction_metrics.json): **−0.11108159197966738 electrons s⁻¹ pixel⁻¹**, displayed as **−0.11108 e−/s/pixel**, matching the existing report's five decimal places while retaining sign and units.

`_robust_map_residual` in [advanced.py](https://github.com/BrooksPhotonics/brooks_photonics_cases/blob/e5da197f006004cd5c362219758d8299d591ec0f/src/brooks_cases/advanced.py) forms `candidate[valid] - reference[valid]`, then estimates its robust location and NMAD. Candidate is the independent post-transient ramp slope; reference is the archived CALWF3 FLT for **icqtbbbxq**. The source-free comparison also requires FLT DQ=0 and finite archived/all-read/clean-read values. The free-intercept, DQ-aware fit starts at positive-time read index **7**, **702.934448 s**, after common-mode interval 6.

The scalar is a **median pixelwise residual**, not a subtraction of separately computed image medians (0.8933724312 and 1.0029588938 e−/s/pixel). The initial website text and first PR summary were ambiguous about this distinction. Detailed-page and Services highlights now state **“Median fit − FLT residual, e−/s/pixel”**, with the negative value. The detailed explanation identifies the input exposure, fit start and interpretation. Residual NMAD **0.05243 e−/s/pixel** describes scatter and is not a confidence interval.

The reports show the absolute residual magnitude with “lower than archived FLT” wording; that communicates direction and is consistent with the signed JSON. They remain untouched. No detector-wide correction factor or intrinsic detector-quality claim is inferred.

## Limits

The four FITS product identifiers, archived sizes and source-reported SHA-256 values are preserved in the evidence record. This website task did not download those FITS files again or rerun the underlying scientific analysis. It establishes traceable provenance of the existing products and correct interpretation of their existing result, not a fresh experimental validation.
