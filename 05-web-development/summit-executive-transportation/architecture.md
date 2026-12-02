# Architecture and engineering boundaries

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md)

Conceptual diagram derived from the reviewed private source and operational records, not a current infrastructure inventory.

```mermaid
flowchart TD
  V[Visitor] --> W[Static responsive website]
  W --> F[Reservation form]
  F --> P[External form provider]
  P --> S{Accepted response?}
  S -->|Confirmed| E[Success event without personal fields]
  S -->|Rejected or uncertain| R[Feedback and recovery]
  V --> C[Consent choice]
  C -->|Affirmative| T[Optional GTM loader]
  C -->|No choice or refusal| B[Optional measurement blocked]
  E --> T
  T --> A[GA4 lead event]
  T --> G[Google Ads conversion tag]
  H[Reviewed Git changes] --> Z[Validated static ZIP]
  Z --> D[Separate manual hosting deployment]
  D --> W
```

## Decisions

- Provider acceptance is the event boundary. A button click or URL parameter cannot prove acceptance.
- The current source uses HTTP success plus a JSON object without explicit provider errors; 429, definite rejection and uncertain failures are distinguished. Late responses after timeout do not trigger success. Native POST fallback is retained; no conversion guarantee is made for that fallback.
- Event deduplication is scoped to the submission cycle, not a guarantee of distributed exactly-once processing.
- Measurement is conditional on consent. Pre-consent events are discarded before optional scripts load; older analytics-only preferences are not silently upgraded. The GTM consent template is a separate configuration boundary.
- Static website deployment and GTM publication are separate; the CI ZIP is a review artifact, not automatic production deployment.
- A contact click is not an answered call or attributed conversion.

No production identifiers, private endpoints or copied implementation are included.
