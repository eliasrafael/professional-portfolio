# Architecture — approved design, not deployed software

[Case](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md)

## Product concept

The product PRD defines a guided assessment of a single AI system. The initial executor design concerns evaluation of privacy outputs, not implementation of all six product dimensions.

## Executor boundaries (TDD-001)

```mermaid
flowchart TD
    CLI["Thin CLI / composition root"] --> Dataset["Dataset and preparation"]
    CLI --> Coordinator["Execution coordination"]
    CLI --> Evaluation["Evaluation and consolidation"]
    CLI --> Evidence["Evidence, results and reporting"]
    Dataset --> Coordinator
    Coordinator --> Evaluation
    Evaluation --> Evidence
    Coordinator -.-> Evidence
```

These are logical responsibilities within a single package, not independently deployed microservices. The diagram summarizes the design rather than a runtime trace. Authoritative facts have a designated writer; consumers use explicit contracts.

## Evidence-first evolution (ADR-002)

```mermaid
flowchart LR
    Data["Dataset"] --> Run["Executor"]
    Run --> Contract["Result contract"]
    Contract --> Critic["Evaluator / critic"]
    Critic --> Evidence["Evidence"]
    Evidence --> Gate["Policy gate"]
    Gate --> Verdict["Verdict"]
    Human["Human governance"] -.-> Gate
```

The second diagram represents an approved architectural direction, not a completed pipeline. The implementation sequence remains governed by specifications and phase gates.

Deterministic rules should be evaluated outside the language model where feasible. Semantic judgment is separate from generation; uncertainty and technical errors must remain visible. Reviewers retain responsibility for critical decisions. The pilot calibrates behavior rather than certifying regulatory compliance or authorizing production use.

## Technology decisions

Python >= 3.13 is the compatibility contract; the initial development line is 3.14. A thin CLI is planned. Concrete dependency selection, model integration, durable storage and deployment are not yet established. No compatibility test suite is present in the inspected source.
