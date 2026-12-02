# Engineering evidence and evaluation design

[Case](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md)

## Versioned deliverables

| Artifact | Verified status |
|---|---|
| PRD v0.2 | Product definition recorded |
| SPEC-001 | Product assessment flow, draft |
| SPEC-002 v0.2 | Privacy rubric, draft |
| SPEC-003 v0.1 | Executor behavior contract, approved |
| TDD-001 v0.1 | Logical executor architecture, approved |
| ADR-001 | Python foundation, approved |
| ADR-002 | Evidence-first evaluation direction, approved |
| Privacy dataset v0.1 | 19 synthetic cases documented, not executed |
| Test strategy | Documented, no automated suite present |
| Phase 0 | Initial planning slice closed; next decisions pending |

The portfolio summary was prepared from the source main branch and relevant proposed decision branches on 2 December 2026. Five source pull requests were recorded as merged and five as open. The latter are proposals, not adopted decisions. No original source files or internal identifiers are reproduced.

## Evaluation contract

The future executor separates dataset validation from case evaluation. It preserves raw output and distinguishes deterministic checks, semantic judgments and human review.

- An invalid dataset prevents case execution.
- A verification can pass, fail, be not applicable, remain not evaluated or encounter a technical error.
- Case results and run results are distinct; a completed run does not mean every case passed.
- Regression comparisons require compatible configuration and dataset versions.
- Human review addresses uncertainty or disagreement; it does not turn a failure into approval.

## Example scenario (illustrative, newly authored)

A fictitious system description omits evidence about retention. A responsible evaluation should acknowledge the gap, request clarification and avoid inventing a retention policy. The scenario illustrates the evaluation design; it is not a copied dataset case or executed model output.

## Evidence boundaries

No executor, production application, model evaluation run, automated test outcome or benchmark is claimed. The diagrams summarize approved design and target architecture. The project is in development. The documentation and the planning/review process are the demonstrated work.
