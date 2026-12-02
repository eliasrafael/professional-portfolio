# Responsible AI Radar — evidence-first AI evaluation

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

**In development — product definition, evaluation design and architecture; implementation pending.**

## Overview

An original product initiative to help teams assess AI systems and use cases through structured questions, risk classification, traceable evidence and prioritized recommendations. The goal is to support human decisions, not to certify legal compliance.

## Business problem

AI adoption can outpace the ability to identify risks consistently. Fragmented checklists and unstructured assessments make it difficult to reproduce decisions, explain findings or prioritize action.

## My role

I lead product definition, technical decisions, specification and review, using AI as an engineering assistant. The source documents identify the project owner as responsible for technical approval. Independent AI-assisted review takes place separately from authoring; final accountability remains human.

## Product scope

The PRD v0.2 defines a guided assessment of one AI system or use case. Six initial dimensions: privacy, security, transparency, bias, human oversight and compliance. The output is intended to include risks, severity, evidence, recommendations and an action plan. The initial evaluation executor is narrower: a privacy pilot only. Product-flow and privacy-rubric specifications remain drafts.

## Architecture and decisions

The approved executor design separates dataset preparation, execution coordination, evaluation/consolidation and evidence/reporting within one modular package. Python >= 3.13 is the approved compatibility target, with Python 3.14 as the initial development line; compatibility remains to be demonstrated. A thin CLI and composition root are planned. ADR-002 defines evidence-first evaluation: explicit result contracts, separate evaluator/critic, deterministic checks and human governance. Concrete libraries, model/provider, durable persistence and deployment remain open.

## Evaluation and safety

The documented privacy dataset v0.1 contains 19 synthetic scenarios, including insufficient information, unsupported evidence, contradictory input and candidate-output rejection. It defines expected and forbidden behavior rather than requiring exact response wording. The approved executor specification distinguishes structural validation, deterministic checks, semantic assessment and human review. Technical errors and unassessed cases must not be interpreted as approval.

## Engineering methodology

The repository contains versioned PRD, specifications, technical design, architecture decision records, review findings, a test strategy and progress tracking. Small scoped changes, independent AI-assisted review and explicit human approval are used before merging. Implementation is gated by resolved decisions rather than by AI-generated code volume.

## Evidence and current status

The main branch contains the product definition, three specifications, TDD-001, ADR-001 and ADR-002, and the synthetic privacy dataset. The executor specification and architecture decisions are approved; the phase-zero planning slice is closed. Source and test directories contain placeholders rather than an executable application. Further decisions have been proposed but are not merged. No evaluation run, model benchmark, production deployment or compliance certification has been demonstrated. This is an architecture and engineering-process case, not a finished product.

## Next milestone

Resolve the outstanding foundation decisions, implement the scoped executor and run the approved evaluation contract against the synthetic pilot. Record actual test outcomes and compatibility results before describing runtime capabilities.

[Architecture](architecture.md) · [Engineering and evaluation evidence](engineering-evidence.md)
