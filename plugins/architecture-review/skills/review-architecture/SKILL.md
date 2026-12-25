---
name: review-architecture
description: Review a design or implementation using the Architecture Reviewer agent.
---

Resolve the design, plan, or diff and any constraints or review focus. Ask for the artifact if its path or revision is unclear.

In Claude Code delegate to `architecture-review:architecture-reviewer`. In Codex delegate to the project role `architecture-reviewer`. Provide the artifact, constraints, and relevant workspace context. Return prioritized findings, evidence, and open questions. If the role is unavailable, state the missing setup. The review is read-only.

## Examples

- Review a proposed service boundary against a requirement to keep one transaction. Report where a split could compromise consistency and how to verify it.
- When no design or diff is available, identify the artifact needed to start the review.
