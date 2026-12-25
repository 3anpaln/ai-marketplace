---
name: nextjs-best-practices
description: Apply Next.js guidance for routing and server or client boundaries.
---

Identify the installed Next.js version and whether the affected route uses App Router or Pages Router. Keep the project's router and deployment constraints in view. If version or router information is unavailable, state it before making version-specific claims.

- In App Router, keep server work on the server and add client boundaries at interactive leaves. Protect server-only data at boundaries.
- Verify caching and revalidation for the installed version and the freshness the feature requires. Treat personalized responses explicitly.
- Check authorization, input validation, failure states, and relevant navigation behavior at the affected route.

Return recommendations mapped to files and checks. Apply changes only when requested.

For example, for an account page, keep user data server-side and test that responses remain scoped to the requesting account. If the route cannot be found, ask for its path.
