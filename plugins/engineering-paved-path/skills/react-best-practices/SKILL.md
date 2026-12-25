---
name: react-best-practices
description: Apply React guidance when designing or changing components and state.
---

Start with the affected components, existing state ownership, and installed React version. If the relevant files or version are unknown, identify the missing context before recommending version-specific APIs.

- Keep derived values in render and place state with its nearest owner. Add an effect for synchronization with an external system and clean up subscriptions.
- Use stable keys based on item identity. Keep accessible names, keyboard behavior, loading, error, and empty states visible in the design.
- Prefer small component boundaries and existing project conventions. Measure before adding memoization for performance.

Return actionable changes with the component and a focused verification step. Apply changes only when implementation is requested.

For example, for a filtered list, derive visible items from inputs and test typing and reset behavior. If the list component is unavailable, ask for its location.
