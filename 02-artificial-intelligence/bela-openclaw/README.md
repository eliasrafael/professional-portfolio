# Bela — agent orchestration and content automation

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Portfolio](../../README.md)

**In development — agent infrastructure operational in historical checks; end-to-end stabilization pending.**

## Overview

Bela is a project for coordinating AI-assisted research, content preparation, editorial review and operational workflows. It combines OpenClaw for agent coordination, n8n for integrations and deterministic workflow execution, and Supabase for operational data and traceability. The aim is to move from isolated model interactions to a controlled, repeatable process.

## My role

I lead the project architecture, configuration decisions, integration planning, operational diagnosis and approval of changes, with AI-assisted implementation and review. I prioritize bounded autonomy, evidence and human control over unrestricted agent execution.

## Architecture

Bela acts as coordinator. The documented logical roles cover research, content, editorial review and operations. Operational responsibilities include publication, analytics and infrastructure. These are responsibilities, not a claim that every named persona is an independently deployed runtime agent. The planned lifecycle connects research, content, review, approval, execution and feedback.

## Integration and persistence

Historical project reports describe n8n workflows for discovery, content preparation, media generation, publication and metrics. OpenClaw handles model-assisted work; n8n handles explicit API calls and scheduled jobs; Supabase is the persistence layer for content, execution records, audit and costs. Media generation was reported validated in June 2026. A full production pipeline and all publishing channels were not independently verified.

## Security and operations

The approach uses isolated workspaces, bounded tool permissions, explicit agent routing, approval for sensitive actions and read-only diagnosis before changes. Historical audits identified executor timeouts and resource pressure. A later maintenance phase was stopped when a verifiable backup was unavailable. Stopping rather than widening privileges or proceeding with an uncertain recovery path was an intentional operational decision.

## Evidence and status

October 2026 operational reports record a successful gateway and direct agent response check. November reports describe read-only inventory and diagnosis, with maintenance blocked by backup and execution reliability requirements. These are historical project reports, not a new inspection of live infrastructure. A separately documented conceptual data model and governance work do not imply that every contract has been physically implemented.

## Next milestone

Stabilize the runtime and verify recoverable backups, permissions and end-to-end workflows before expanding autonomy. The affiliate content MVP and video automation are planned extensions. API access alone does not establish a validated integration; the video roadmap explicitly separates research, sandbox pilots and approval from deployment.

[Architecture](architecture.md) · [Engineering and operational evidence](engineering-evidence.md)
