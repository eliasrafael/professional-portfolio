# Architecture and design decisions

[Back to case](README.md)

The following diagram is a new, high-level summary of the reviewed implementation. It is not a deployment topology and does not expose environment details.

```mermaid
flowchart TD
    WP["WordPress plugin lifecycle"] --> Bootstrap["Plugin bootstrap"]
    Bootstrap --> Core["Core"]
    Bootstrap --> Brand["Branding layer"]
    Bootstrap --> Gate["Dependency readiness checks"]
    Core --> Config["Central brand configuration"]
    Core --> Admin["Admin landing and guarded routing"]
    Core --> Login["Native login identity hooks"]
    Config --> Admin
    Config --> Login
    Config --> Brand
    Brand --> Assets["Local visual assets and scoped styles"]
    Gate -->|Elementor initialized| Elementor["Optional Elementor integration"]
    Gate -->|Yoast initialized| Yoast["Optional Yoast integration"]
    WP --> Caps["Native capability checks"]
    Caps --> Admin
    Caps --> Elementor
    Caps --> Yoast
    Caps --> Brand
```

## Boundaries

| Module | Responsibility |
|---|---|
| Bootstrap | Load the core and branding; load optional integrations after dependency readiness checks. |
| Configuration | Single source of brand name and institutional destinations. |
| Admin | Register and render the landing screen; redirect ordinary dashboard visits with exclusions. |
| Login | Customize identity through WordPress filters without replacing native authentication. |
| Branding | Render branded content and scope local CSS/assets; capability-aware shortcuts. |
| Elementor | Limit global administration surfaces for users without the relevant capability, preserving page-level editing as a design goal. |
| Yoast SEO | Respect the native global management capability and adjust related navigation shortcuts. |

## Key trade-offs

- Reconstruct agreed behavior instead of copying an implementation whose licensing provenance is uncertain.
- Prefer platform capabilities and hooks over a new permission system.
- Keep optional integrations separate; dependency behavior and plugin-version-specific mappings require regression checks when upgraded.
- Keep presentation separate from authentication and authorization.
- Leave uncertain or internal requests untouched rather than applying a broad redirect.
- Package through an allowlist and checksum rather than distributing the full repository.

## Limitations

This is a conceptual view based on code and documentation review. It does not show all hooks, request paths or compatibility cases. Menu removal does not replace authorization. No independent penetration testing or current runtime compatibility verification was performed.
