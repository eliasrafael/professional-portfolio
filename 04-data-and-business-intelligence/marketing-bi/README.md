# Marketing BI — paid and organic analytics

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

## Overview

An anonymized professional case covering the organization of daily paid and organic social media data for business reporting. The two original spreadsheet bases were inspected read-only: their metadata and selected header rows confirm daily facts, campaign/profile dimensions, objectives, indicators and execution logs. No production data rows were copied.

## Business problem

The business needed comparable indicators, consistent data granularity, visibility of goals and a controlled way to diagnose incomplete or failed data loads. Paid and organic measures have different meanings and must not be blindly combined.

## My role

My contribution covers integration and automation work, data modeling, reporting and operational validation with AI-assisted engineering. The final description of individual responsibilities remains subject to owner review.

## Solution and architecture

The project context describes daily ingestion through n8n from Meta Ads and organic Instagram/Facebook APIs, Google Sheets reporting bases, Supabase support and Looker Studio reporting. This review directly verified the spreadsheet structures only; workflow execution, database configuration and live dashboard behavior were not independently inspected. See the architecture for that distinction.

## Data quality and decisions

Daily keys, execution statuses, rejected-record counts and target/actual indicators are visible in the reviewed schema. The independent demo illustrates deduplication, invalid-row rejection, fail-closed conflicting keys, weighted ratios and explicit missing/zero targets. These demo rules are not claimed to be the original production implementation.

## Verified outcome

The verified outcome is a structured pair of reporting bases with paid and organic facts, dimensions and logs. No client figures, performance gains, completeness percentages or current service-level guarantees are asserted.

## Independent demonstration

A new, self-contained browser demo uses fictitious campaigns and profiles. Open demo/index.html locally after downloading the demo directory; no credentials, network calls or API access are needed. The demo is separate from the production pipeline. Automated logic assertions were executed in a JavaScript isolate; a browser visual test and Node CLI run remain pending.

## Status, security and limitations

No live n8n, Supabase or Looker access was performed. No production changes, exports, screenshots or actual records were included. The case is pending owner review and the final privacy and publication gate.

[Architecture](architecture.md) · [Data contract](data-contract.md) · [Demo and tests](demo/README.md)
