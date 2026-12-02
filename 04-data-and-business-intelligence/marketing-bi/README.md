# Marketing BI & Data Automation — from API to reliable indicator

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

**A real, anonymized professional case: integration, orchestration, validation and observability.**

## Overview

The project originated from the need to monitor paid media, organic content and digital acquisition without manual reconciliation across platforms. The August 2026 case report documents an end-to-end data ecosystem. In December 2026, a read-only review of the two reporting spreadsheets directly confirmed the presence of daily fact tables, campaign/account/profile dimensions, objectives, metrics, aggregation fields and execution logs. No production rows were copied.

## Business problem

Fragmented sources and different grains created risks of duplication and incorrect calculations. The objective was to provide comparable indicators and multiple levels of analysis while preserving the meaning of each metric.

## My role

I led the technical work from requirements and solution design through integration, implementation, testing, incident investigation, user validation and recurring operational improvements. AI supported analysis, implementation, review and documentation; decisions, numerical validation and responsibility for delivery remained human. This description is based on the August case report and was approved by the portfolio owner.

## Solution and architecture

The historical architecture separated collection, orchestration, transformation, persistence and consumption. Sources included Meta Marketing API, organic social data, Google Ads and GA4; n8n organized workflows, global configuration, configurable load windows and daily routines; transformation included normalization, business rules, deduplication and consolidation; Google Sheets supported operational reporting and Supabase larger-volume persistence; Looker Studio delivered executive and analytical views. This is the documented August 2026 scope, not a claim that every source is still active today. The current review directly inspected only the paid and organic spreadsheet schemas.

Separation of processing, storage and visualization helped isolate failures, reprocess data and evolve individual layers without rebuilding the entire ecosystem.

[Architecture](architecture.md)

## Real project — historical visual evidence

The August 2026 report describes 30 published workflows at that time. A historical screenshot shows examples of modular workflows; the original report also shows five dashboard views. These are authentic historical captures with identifying names, logos and labels masked or replaced by generic labels where applicable. Historical financial/performance figures and chart shapes are retained, not synthetic. The owner approved this version for private portfolio review; permission to disclose the underlying commercial figures publicly remains unverified. The number of workflows is historical, not a current inventory. Screenshots are in Portuguese and captions are translated.

![Modular workflow orchestration](screenshots/01-workflow-orchestration.png)

*Independent collection modules and publication status.*

| Meta Ads — executive overview | Organic — executive overview |
|---|---|
| ![Meta Ads — executive overview](screenshots/02-paid-executive.png) | ![Organic — executive overview](screenshots/03-organic-executive.png) |
| Delivery, traffic, conversion, efficiency, investment and temporal/area analyses. | Followers, reach, impressions, engagement, content formats and daily/monthly evolution. |

- **Insights and opportunities:** Highlights scale, efficiency and optimization opportunities.
- **Audience and distribution:** Compares conversion across age, gender, location, placement and device.
- **Content and publications:** Connects publication volume, reach, engagement, categories and formats.

[Open the complete gallery of six historical captures](screenshots/README.md)

## Engineering in practice — when failures occurred

- **Limits and volume:** HTTP 429 responses, extensive payloads and spreadsheet cell limits required shorter load windows, lower load and separate destinations.
- **Authentication:** Expired tokens interrupted collection; diagnosis focused on the failing step and credential validation.
- **Reprocessing:** Interrupted executions were resumed in stages, preserving valid work and avoiding duplication.
- **Consistency:** Metrics were reconciled with source platforms; summation, latest-value snapshots and calculation rules received explicit treatment.

## Data quality

The current schema confirms daily keys, execution statuses, rejected-record counts and target/actual indicators. The offline demonstration illustrates deduplication, invalid-row rejection, fail-closed conflicting keys, weighted ratios and explicit missing/zero targets. Its rules are independent examples, not copies of production workflows.

[Data contract](data-contract.md)

## Documented outcome

The historical report records recurring and historical collection, documented business rules, executive and analytical reporting, and validation across source, consolidated base and final visualization. The December read-only review confirms the reporting structures still exist; the actual current workflow count, source activation, dashboard availability and data accuracy were not independently checked. The gallery retains historical figures from the supplied report, not independently revalidated; no unmeasured business improvements are asserted.

## Independent demonstration

A separate offline HTML/CSS/JavaScript demo uses entirely fictitious campaigns and profiles. Open demo/index.html locally after downloading the demo directory. No credentials, network or APIs are required. Eleven logic assertions passed in a JavaScript isolate; a browser interaction/visual test and Node CLI run remain pending.

[Demo and tests](demo/README.md)

## Status, security and limitations

No live n8n, Supabase or Looker access was performed in this review. The original PDF, raw screenshots, client names, account identifiers, data exports and production workflows are excluded. The owner approved this case for private integration on 2 December 2026. PUBLICATION BLOCKER: verify authorization for the historical commercial figures and residual reidentification risk before public visibility. If authorization cannot be established, replace the figures with synthetic visuals and remove restricted material from all publicly reachable Git history before publication.
