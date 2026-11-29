# Verified PR #70 production release

Production: https://brooks-photonics.com/

Merged/deployed source: **9d43176235948c0d47a7fd08312011023d6d43d1**

[GitHub Pages deployment](https://github.com/Kajin-0/brooks-photonics/actions/runs/46287978246): succeeded. All 125 public files match source byte for byte. Nine internal artifact paths return HTTP 404. Twelve real live desktop/mobile captures across six representative pages have no document overflow, page errors or critical axe findings. Seven live functional smoke checks pass, including a locally intercepted contact request; no live inquiry was sent. The generated worker matches all 36 seeded baseline cases; this is not physical model validation.

- `release-verified.json`: concise production revision/result/rollback record.
- `source-and-exclusions.json`: every public file's URL, SHA-256 and source comparison; exclusion responses and clean-URL comparisons.
- `browser/audit.json`: real live page headings, navigation, metadata, computed styles, accessibility and screenshots.
- `functional-smoke.json`: application/form/worksheet/no-JavaScript/keyboard checks.

Previous verified production / rollback revision: **dc1f01536deb2a791f780765ed8111e6c6b6e37c**. Revert the release merge for a history-preserving rollback. The owner-approved standing continuous deployment policy is committed in the release's `AGENTS.md`.

The original 111-file audit remains unchanged at immutable commit dcc70fa92ec3c107d5c5839a077c3511a38315cd. This production proof is stored on the archive branch rather than the production branch, and is not published by Pages.
