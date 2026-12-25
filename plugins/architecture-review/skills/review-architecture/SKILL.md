---
name: review-architecture
description: Review a design or implementation using the Architecture Reviewer agent.
---

Resolve the design, plan, or diff and any constraints or review focus. Ask for the artifact if its path or revision is unclear.

Load the installed Engineering Paved Path skill `architecture-guidance` for every review. In Claude Code use `/engineering-paved-path:architecture-guidance`. In Codex select `architecture-guidance` from the installed Engineering Paved Path plugin. If the shared skill is unavailable, report the missing dependency and pause the review.

Load additional Engineering Paved Path skills when the artifact warrants them. Use `react-best-practices` or `nextjs-best-practices` for UI and rendering boundaries, `fastify-best-practices` for server routes and plugins, `testing-guidance` for verification gaps, and `defensive-security` for trust boundaries. Apply the guidance in read-only review mode.

In Claude Code delegate to `architecture-review:architecture-reviewer`. In Codex delegate to the project role `architecture-reviewer`. Provide the artifact, project constraints, relevant workspace context, and applicable shared guidance. Return prioritized findings, evidence, and open questions. If the role is unavailable, state the missing setup.

## Examples

- Review a proposed service boundary against a requirement to keep one transaction. Report where a split could compromise consistency and how to verify it.
- When no design or diff is available, identify the artifact needed to start the review.
