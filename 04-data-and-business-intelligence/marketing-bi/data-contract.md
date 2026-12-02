# Demonstration data contract and metric semantics

[Case](README.md)

All fields and values below belong to a newly written, fictitious example. No actual source data or client identifiers are included.

| Field | Rule |
|---|---|
| channel | paid or organic |
| date | Valid ISO calendar date |
| entity | Fictional campaign or profile name |
| impressions | Nonnegative integer, both channels |
| clicks, spendCents, leads | Paid only; nonnegative integers; money in EUR cents |
| engagements, posts | Organic only; nonnegative integers |
| target | Organic engagement target; null = missing, 0 = zero target |

Grain: channel + date + entity. Exact duplicate normalized rows are ignored; conflicting rows with the same key fail closed rather than silently overwrite. Malformed rows are rejected and counted. Replaying a batch does not double-count accepted records in this in-memory example; durable database upserts are not implemented.

| Metric | Definition |
|---|---|
| CTR | sum(clicks) / sum(paid impressions) |
| CPC | sum(spend EUR) / sum(clicks) |
| CPL | sum(spend EUR) / sum(leads) |
| CPM | 1000 × sum(spend EUR) / sum(paid impressions) |
| Organic engagement rate | sum(engagements) / sum(organic impressions) |
| Target attainment | engagements on rows with positive targets / sum(positive targets) |

Zero denominators yield null (displayed as N/A). Missing and zero targets are tracked separately and excluded from target attainment. No cross-channel reach sum, follower snapshot sum, or average of daily percentages. This demo defines its own metric semantics, not an assertion about platform-specific reporting definitions. Counts use small synthetic safe integers; production scale, currency conversion, attribution and overflow handling are out of scope.
