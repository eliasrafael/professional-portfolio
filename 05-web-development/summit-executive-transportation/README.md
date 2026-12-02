# Summit Executive Transportation — reliable lead acquisition and measurement

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

> Private portfolio draft. Client identification, website images and any external publication require the client's authorization. Historical evidence through 13 November 2026; no fresh production test.

## Context and business problem

A US executive transportation website required more reliable reservation requests, mobile usability, technical SEO, source-control governance and conversion measurement. Its earlier public snapshot was recovered into Git; this was modernization of an existing site, not a claim of authorship of the original design.

## My role

I conducted technical analysis, integration design, implementation and validation with AI-assisted engineering and human oversight. My contribution covered source recovery and versioning, responsive adjustments, form reliability, analytics instrumentation, consent behavior, packaging and operational documentation. Media campaign management and commercial outcomes are outside this case.

## Solution

The static HTML/CSS/JavaScript site was maintained using Git branches and pull requests. The reservation flow migrated from a failing external form provider to Formspree. The asynchronous submission distinguishes accepted, rejected, rate-limited and uncertain outcomes; it prevents duplicate submissions in a pending cycle and ignores late responses after timeout. A successful provider response is required before emitting a conversion event, and the event payload contains no passenger information. A native POST fallback remains available where JavaScript is unavailable.

## Architecture and measurement

The reservation form sends data to the form provider; a confirmed acceptance generates one event per successful submission cycle. Google Tag Manager routes the event to GA4 and Google Ads, subject to the applicable consent configuration. Phone and email clicks are separate interactions; they do not prove a completed call or reservation. Historical records describe a separate qualified-call conversion configuration, not verified ad-attributed calls. Cloudflare Workers serves static assets, with a manual deployment boundary distinct from GitHub and GTM. See the architecture document.

## Privacy, SEO and usability

The consent loader gates optional analytics and advertising scripts behind affirmative choice, avoids treating legacy analytics-only consent as advertising consent, and supports refusal and withdrawal. The code review and CI evidence support the implementation; they are not a legal compliance certification or independent verification of the live GTM configuration. Responsive layout, keyboard/focus behavior and status feedback were addressed. Technical SEO work included canonical metadata, robots.txt and sitemap.xml; no claim is made about ranking gains or sitemap submission.

## Engineering decisions and failure handling

Treat provider acceptance as the conversion boundary, not a URL parameter or button click. Distinguish a definite rejection from an uncertain timeout or server failure. Keep the form data intact in uncertain states. Keep the site ZIP, GTM publication and hosting deployment separate, allowing reviewed changes and coordinated rollback. Avoid passing personal reservation fields to the measurement event.

## Validation and outcomes

Historical project documentation records a real authorized form submission with confirmation and email notification on 30 October 2026, GA4 and Google Ads test events, and published GTM instrumentation. GitHub Actions on 13 November 2026 independently records a successful JavaScript syntax check, consent-template checks, asset packaging and a separate public deployment marker check for the updated static site. These are engineering outcomes, not advertising attribution or campaign performance. The deployment check fetched six public files and checked markers, not byte-for-byte equality as an acceptance gate. No current live form submission or advertising tests were performed for this portfolio.

## Limitations and publication

No CPL, ROAS, revenue, incremental leads, SEO ranking or eligible-call result is asserted. Current consent configuration in GTM, legal approval of the November policy and live campaign attribution were not independently verified. Original code, account IDs, form endpoint, tracking identifiers, customer records and private operational documentation are excluded. Two owner-selected screenshots are included for private review: the original public homepage capture and a Tag Manager preview with measurement identifiers masked. The homepage retains publicly displayed business contacts, testimonials and the chauffeur portrait; publication rights and privacy review remain pending. Public visibility remains blocked until client authorization and the final review.

## Stack

HTML · CSS · JavaScript · Git/GitHub · GitHub Actions · Cloudflare Workers Static Assets · Formspree · GTM · GA4 · Google Ads · technical SEO

[Architecture](architecture.md) · [Validation](validation.md) · [Visual evidence](screenshots/README.md)

## Visual evidence

[Website — desktop homepage](screenshots/README.md)

[![Google Tag Manager — preview](screenshots/tag-manager-preview.png)](screenshots/README.md)

The capture shows detected Google tags, fired initialization/consent tags and conversion-related tags that did not fire in the displayed event. It illustrates the configuration and observed preview state, not successful conversion delivery or legal compliance.
