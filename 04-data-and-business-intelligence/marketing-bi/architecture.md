# Architecture and evidence boundaries

[Case](README.md)

## Professional project — conceptual overview

Based on the August 2026 case report and the December 2026 read-only reporting-base schema review. The arrows are conceptual; exact deployment topology, scheduling, API versions and database paths were not verified in this review.

```mermaid
flowchart TD
    Paid["Meta Ads API"] --> ETL["n8n orchestration and transformation"]
    Organic["Instagram / Facebook organic APIs"] --> ETL
    ETL --> PaidBase["Paid reporting base — Google Sheets"]
    ETL --> OrganicBase["Organic reporting base — Google Sheets"]
    ETL -.-> Support["Supabase support — reported context"]
    PaidBase --> BI["Looker Studio — reported context"]
    OrganicBase --> BI
    ETL --> Logs["Execution and quality logs"]
```

**Directly verified:** the two spreadsheet schemas, including daily paid summaries, campaign/account dimensions, organic reporting by profile and content, objectives, execution logs and BI indicators. Some historical GA4 tabs exist; this case does not claim an active GA4 pipeline.

**Historical report and screenshots:** the August case describes the five responsibilities of collection, orchestration, transformation, persistence and consumption, with configurable load windows, independent modules, normalization, deduplication and consolidation. It includes Google Ads and GA4 in the historical scope and records 30 published workflows at that time. The screenshots in the [redacted gallery](screenshots/README.md) show examples of modular workflows and executive/analytical views. The broader August scope is not a claim about current active sources or workflow count.

**Not independently revalidated here:** live n8n orchestration, Meta API connectivity, Supabase configuration, Looker Studio availability, data reconciliation and reprocessing behavior. No live source-system access or production checks.

## Independent demonstration — implemented for this portfolio

```mermaid
flowchart LR
    Synthetic["Synthetic records"] --> Validate["Validate fields"]
    Validate --> Dedup["Deduplicate daily keys"]
    Dedup --> Aggregate["Aggregate separate channels"]
    Aggregate --> Report["Local browser dashboard"]
    Validate --> Quality["Quality counters"]
    Dedup --> Quality
    Quality --> Report
```

The example is intentionally offline and small. It does not imitate actual provider payloads, connect to clients, or represent a production ETL deployment.
