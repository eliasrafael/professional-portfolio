# Validation and evidence boundaries

[Case](README.md)

| Evidence | Status | Scope |
|---|---|---|
| Authorized live reservation test, 30 Oct 2026 | Historical documentation | UI confirmation and email notification recorded |
| GA4 / Ads instrumentation, 30 Oct 2026 | Historical documentation | Test event and technical Ads hit; not ad attribution |
| JavaScript syntax, 13 Nov 2026 | GitHub Actions success | Reviewed main commit |
| Legacy consent-template checks, 13 Nov 2026 | GitHub Actions success | Scripted regression checks |
| Full consent-template and notice checks, 13 Nov 2026 | GitHub Actions success | Scripted regression checks |
| Essential assets and candidate ZIP, 13 Nov 2026 | GitHub Actions success | Full static package and review artifact; no auto-deploy |
| Public static deployment marker check, 13 Nov 2026 | GitHub Actions success | Six public files fetched; markers checked in homepage, measurement script and privacy page |
| Current runtime and end-to-end tracking | Not retested | No fresh consent sessions, form submissions, advertising traffic or GTM panel inspection |

Source inspection on 2 Dec 2026 included source HTML, consent loader, operational dossier, deployment guide, CI workflow definitions and historical job conclusions. The public check printed hashes/byte comparisons but only required expected markers, so its successful status is not a byte-equality guarantee. Earlier architecture and progress notes contain superseded configurations; dates are used to distinguish historical from later evidence. No client data or internal evidence identifiers are copied.

Commercial attribution, legal review of the November policy, and public portfolio asset rights remain outside the verified scope. No new test of production was performed.

## Owner-supplied visual evidence

Two original screenshots were added for private review. The homepage image is the unmodified original WebP; the Tag Manager preview is a PNG with opaque identifier replacements. Both Git blob hashes were compared with the prepared local files. The preview shows the Google initialization/consent tags fired and conversion-related tags not fired in the displayed event; it does not establish a successful conversion or new production verification. Client authorization and rights/privacy review of the public-facing homepage content remain pending.

[Gallery](screenshots/README.md)
