# Bela — logical architecture and operational boundaries

[Case](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md)

The diagram summarizes documented responsibilities, not a verified live network topology or count of runtime agents.

```mermaid
flowchart TD
    Human["Human owner"] --> Bela["Bela / OpenClaw coordination"]
    Bela --> Research["Research"]
    Research --> Content["Content preparation"]
    Content --> Review["Editorial review"]
    Review --> Approval["Human approval boundary"]
    Approval --> Ops["Operations"]
    Ops --> Workflow["n8n workflows / integrations"]
    Workflow --> API["External services"]
    Workflow --> Data["Supabase persistence"]
    Data -.-> Bela
    Bela -.-> Data
```

| Layer | Responsibility |
|---|---|
| OpenClaw | Agent coordination, model-assisted research, generation and review |
| n8n | Explicit workflows, API calls and scheduling |
| Supabase | Operational persistence, audit, execution and cost records |
| Human governance | Review, authorization of sensitive changes and publication decisions |

The human approval boundary is a design constraint; this diagram does not certify enforcement in every existing workflow. Historical reports describe separate agent workspaces, controlled routing and a permission policy. The project is undergoing stabilization.

## Design choices

- Separate probabilistic model decisions from explicit workflow actions.
- Preserve operational state and evidence independently of conversational context.
- Limit tool permissions; avoid expanding shell authority as a response to an unresolved failure.
- Use read-only diagnosis, backup and recovery gates before maintenance.
- Treat new tools, models and external integrations as separate pilots rather than immediately expanding the production system.

## Future direction

Affiliate automation and video composition are backlog items. A proposed pipeline would pass a brief from Bela to an n8n job, use a replaceable rendering engine, run quality checks, persist evidence and obtain human approval before publication. No video engine integration or full affiliate pipeline is claimed.
