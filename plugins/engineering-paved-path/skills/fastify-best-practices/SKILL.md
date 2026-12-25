---
name: fastify-best-practices
description: Apply Fastify guidance for routes and plugin boundaries.
---

Locate the route, plugin registration, installed Fastify version, and existing error handling. If they are unavailable, ask where the handler is registered.

- Validate route inputs and define response schemas where the project uses them. Keep shared decorations, hooks, and configuration in the appropriate encapsulation scope.
- Reuse the existing error contract and avoid returning internal exception details.
- Verify through the normal route entry point, using the project's test harness or Fastify injection. Cover valid input, invalid input, and the applicable error path.

Return scoped recommendations and verification steps. Apply changes only when requested.

For example, for a route adding a request field, verify a valid request and the established response to invalid input.
