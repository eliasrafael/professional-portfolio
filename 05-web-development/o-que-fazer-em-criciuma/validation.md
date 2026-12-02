# Validation and engineering evidence

[Case](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md)

Source review: 2 December 2026, read-only inspection of the original repository, release manifest, scripts, historical audit artifacts, PR metadata and workflow conclusions.

| Evidence | Observed outcome |
|---|---|
| Relevant objects in historical prepublish inventory | 117; no additions/removals in the reviewed comparison |
| Manifest-selected promotion objects | 21 |
| Legacy templates designated draft-only | 22 |
| Additional templates requiring review | 3 |
| Tourism metadata updates | 12 entries recorded in staging |
| Prepublication read-only audits, 18 Nov | Successful CI conclusions |
| Selective release dry run, 18 Nov | Earlier failed run followed by successful run; source PR merged |
| Sitemap audit, 18 Nov | Successful CI conclusion |
| Historical HTTP check in release plan | 10 essential URLs returned HTTP 200 |
| Earlier visual acceptance in release plan | 12 desktop/mobile scenarios recorded as accepted |
| Checked-in responsive audit JSON | 11 of 12 scenarios returned HTTP 429; one HTTP 200 with three broken images |
| Backup | Historical complete backup availability recorded; restoration of the current snapshot was not independently tested |
| Production release | Candidate only; not authorized in inspected manifest |

## Interpretation

A workflow can exit successfully after collecting adverse diagnostic results. The browser audit must be interpreted from its actual observations, not just the CI conclusion. HTTP 429 responses prevent complete assessment of the pages and assets; they are not evidence of valid rendering. The source documents contain results from different audit runs, so the earlier visual acceptance cannot supersede later adverse observations without a fresh successful check.

No new requests to production or staging, WordPress writes, deployment, restoration or performance tests were made during this portfolio review. Original audit screenshots include captures from incomplete runs; they have not been copied into this case. A full-page capture of the public homepage supplied by the owner on 2 December 2026 is now embedded in all three case narratives. It is the original WebP (591 × 2047, 103158 bytes), with matching Git blob hash. It documents the visual presentation of the existing site, not a fresh runtime or staging acceptance test. Review third-party photography and map usage rights before public release.
