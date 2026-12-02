# Selective WordPress modernization architecture

[Case](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md)

```mermaid
flowchart TD
  Prod["Production — live content and operational data"] --> Audit["Read-only drift and inventory audit"]
  Stage["Staging — theme, Elementor, SEO"] --> Audit
  Git["Git — code, scripts, manifest"] --> Validate["Manifest validation and selective dry run"]
  Audit --> Validate
  Validate --> Gate["Backup, fresh validation and human approval"]
  Gate --> Release["Selective promotion — planned"]
  Release --> Prod
  Release --> Check["Post-release checks / rollback if required"]
```

This diagram represents the documented release process. The dry run is evidenced; the production promotion and post-release checks remain pending.

## Engineering decisions

| Decision | Rationale |
|---|---|
| Separate databases and environment-specific configuration | Protect live operational records and avoid copying staging settings. |
| Git only for project-owned code and reproducible artifacts | WordPress content, Elementor layouts and plugin options are not automatically represented by a code commit. |
| Manifest-based promotion | Limit the release to explicitly selected fields, metadata, option keys and draft transitions. |
| Read-only validation and drift checks | Detect changes since the baseline rather than blindly overwriting live content. |
| Context-aware URL handling | Validate Elementor JSON and preserve structured WordPress option values during environment changes. |
| Regenerate derived assets | Avoid copying stale generated CSS, cache and index artifacts. |
| Human release and recovery gate | Require recent backup, drift verification, rollback plan and explicit authorization before production writes. |

## Technologies

WordPress, PHP, WP-CLI, Elementor, Yoast SEO, JavaScript, Python, Git and GitHub Actions. The release plan also covers PWA identity, indexing controls and font/cache behavior.

No raw database, identifiers, private environment addresses, backup payloads or operational logs are reproduced in this portfolio.
