---
name: architecture-guidance
description: Assess component boundaries and design tradeoffs against explicit constraints.
---

Start with the proposed change, existing architecture, and constraints. If a consequential constraint is missing, record it as a question instead of assuming it.

- Trace callers, dependencies, data ownership, and where failures can leave inconsistent state.
- Prefer existing abstractions when they fit. Add a boundary when it establishes a concrete ownership, change, or operational benefit.
- Explain the main tradeoff, compatibility impact, and evidence that would validate the proposed direction.

Return a short recommendation, rationale, and verification steps. Apply changes only when requested.

For example, before moving writes into a separate service, check whether the existing transaction must remain atomic.
