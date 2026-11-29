# Verified evidence archive

The initial PR #70 candidate contained **111 evidence files / 72,285,231 bytes**. Before any active-tree removal, every file was compared byte for byte with commit **dcc70fa92ec3c107d5c5839a077c3511a38315cd**, and the same SHA was fetched from the durable remote branch `archive/pr70-verification-20261129`.

- [Complete archive on GitHub](https://github.com/Kajin-0/brooks-photonics/tree/dcc70fa92ec3c107d5c5839a077c3511a38315cd/docs/refinement/evidence)
- [Per-file paths, sizes and SHA-256 inventory](archive-inventory.json)
- [All 30 original Lighthouse reports](https://github.com/Kajin-0/brooks-photonics/blob/dcc70fa92ec3c107d5c5839a077c3511a38315cd/docs/refinement/evidence/lighthouse-full-reports.tar.gz)

No shared Git history was rewritten. The archive ref and immutable commit retain all original screenshots, full raw capture reports, source/deployment snapshots and Lighthouse diagnostics. Current Git retains concise summaries, manifests, regression tests and representative home/Utilities before-and-after screenshots. The original full screenshot gallery remains accessible through the archive links in the reports.

GitHub Pages excludes the root `docs` and `scripts` trees, owner instructions, dependencies and QA output. Public scientific reports remain under **assets/docs**, a separate path verified in the Pages build inventory. The repository archive is accessible on GitHub; it is not part of the production website.
