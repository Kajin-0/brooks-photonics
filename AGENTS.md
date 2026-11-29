# Brooks Photonics: standing engineering and deployment policy

Owner authorization recorded 29 November 2026. For all Brooks Photonics website improvements:

**IMPLEMENT → VERIFY → COMMIT → MERGE → DEPLOY → VERIFY PRODUCTION → REPORT**

Always deploy completed, technically verified improvements. Continuous production deployment is authorized. Do not ask for routine visual approval, merge authorization or deployment confirmation. Visual review is a post-deployment activity. Subjective design decisions, minor cosmetic imperfections and marginal laboratory Lighthouse differences are not release blockers.

Scientific inaccuracies, unsupported claims, functional regressions, security issues and failed deployment verification block the affected changes. Isolate them and deploy independently verified improvements where possible. Never label a release successful before verifying https://brooks-photonics.com/ against the intended merged source. Record the merged revision, deployment evidence and last verified production revision for straightforward rollback. If a production regression cannot be safely corrected promptly, restore the last verified state without rewriting shared Git history.

Preserve existing colors, IBM Plex/Montserrat typography, logo, visual identity, scientific qualifications and application interfaces. Refine rather than redesign. Never fabricate measurements, plots presented as measurements, equipment imagery presented as authentic, results, citations, dates, credentials, client engagements or testimonials. Educational models are not experimentally validated predictions. Record traceable sources/derivations, units, sign, conditions, precision and limitations for modified substantive claims in the scientific change ledger. Never edit generated application bundles as a shortcut.

Run focused existing checks: `python3 scripts/check_site.py --integrity`, `python3 scripts/social_previews.py --check`, and `python3 scripts/site_discovery.py --check`. Use `scripts/qa` for changed-page rendering and functional checks. Numerical parity is not experimental validation; automated accessibility checks are not WCAG certification. Avoid repeated comprehensive audits for trivial changes. Never send live contact inquiries without specific authorization; intercept the Formspree request in tests.

Keep QA code, dependencies, documentation and audit archives out of production. Deployment uses GitHub Pages' existing branch/Jekyll build only to copy public static files; `_config.yml` excludes internal roots, and `scripts/verify_public_build.py` verifies the complete emitted public inventory byte for byte, including `assets/docs` reports and applications. Preserve all public URLs and Foundry, case and social synchronization workflows. Unique evidence must have a verified durable archive before active-tree removal. Do not rewrite shared history.

Separate authorization is required for new financial commitments, sensitive account access, destructive infrastructure changes, external communications and unsupported expansion of scientific claims. Routine editorial/CSS/layout/navigation/SEO/accessibility/bug fixes, GitHub merges and verified production deployments are already authorized.

After this refinement, prioritize measurable traffic acquisition and scientifically validated engineering resources. Do not implement the entire growth roadmap or begin another substantial redesign without a new task.
