# O que fazer em Criciúma — original web development and WordPress evolution

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

**Original portal designed and developed by me; later AI-assisted modernization prepared in staging, release pending.**

## Overview

An original local tourism and gastronomy portal that I designed and programmed, featuring attractions, restaurant rankings and destination information. This case covers the original creation and subsequent AI-assisted modernization, technical SEO and controlled release preparation.

## Project preview

![O que fazer em Criciúma — full homepage](screenshots/homepage.webp)

Public homepage capture supplied on 2 December 2026, showing the visual structure, tourist destinations, map and gastronomy rankings. This is the existing site, not evidence that the staging modernization has been released.

## Business problem

A legacy site contains project-owned code, third-party components, database-backed Elementor layouts, media and live visitor records. Simply copying the staging database over production would risk losing operational data and carrying environment-specific configuration into the public site.

## My role

I created the original website, including its visual layout and programming, before introducing AI-assisted development. I later adopted AI assistance to finalize improvements, investigate technical issues, strengthen SEO and plan controlled delivery. I remain responsible for technical decisions, review and production approval.

## Implementation

The source repository contains a child theme, project-owned mu-plugins, PHP and Python maintenance and validation scripts, a JavaScript responsive-audit script, and GitHub Actions workflows. Staging changes recorded in November 2026 include correcting legacy brand references, titles and descriptions, social images, tourism metadata, template cleanup and font/cache configuration. Technical SEO checks cover rendered metadata, schema, canonical URLs, sitemap, indexability, image alt text and internal links.

## Architecture and release strategy

Production, staging and version control have separate responsibilities. Git tracks code and reproducible changes, while Elementor layouts and selected settings live in the WordPress database. The release manifest permits changes to 21 selected content/configuration objects and draft-only transitions for 22 legacy templates. Three additional templates require separate review. Selected SEO/PWA option keys may be promoted; visitor statistics, users, comments, submissions, unrelated settings, generated caches and the production database as a whole are excluded. The PHP selective-release tool defines export, read-only validation and guarded apply modes. Python validates the manifest against environment snapshots. URL rewriting and JSON/serialization validation are part of the release design.

## Validation and reliability

On 18 November 2026, the source GitHub records successful read-only pre-publication audits, sitemap checks and a successful selective dry run after an earlier failed run. A historical release plan records ten essential URLs returning HTTP 200 and a previous visual acceptance across 12 desktop/mobile scenarios. However, the checked-in responsive audit subsequently records 11 HTTP 429 responses out of 12 scenarios, plus three broken images in the one HTTP 200 page. A successful CI job does not mean every browser check passed. Fresh visual and HTTP validation is required before release.

## Results and next milestone

The demonstrated outcome is a versioned modernization and a selective deployment mechanism with documented safeguards. The latest inspected release manifest is a candidate, not an authorized production deployment. Confirm a recent recoverable backup, recheck content drift, repeat visual/SEO validation and obtain human approval before applying changes. No traffic, ranking or performance uplift is claimed.

## Product evolution — future roadmap

- Evaluate Google AdSense monetization, eligibility, consent requirements, ad placement and performance impact.
- Build a dynamic popularity ranking from aggregated first-party page views and meaningful interactions, with clear time windows and category filters.
- Explore separate quality rankings based on moderated visitor ratings and transparent criteria. Assess official external APIs only if their terms, attribution, storage limits and costs permit the intended use.
- Automate periodic ranking updates with validation, anti-abuse controls and a fallback to the last valid ranking. Keep sponsored placements distinct from organic results.

These are planned product improvements, not implemented features or revenue claims. Prioritize completing the current staging release first.

[Architecture](architecture.md) · [Validation evidence](validation.md)
