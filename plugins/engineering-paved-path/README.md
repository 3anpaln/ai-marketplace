# Engineering Paved Path

Reusable engineering guidance for Claude Code and Codex. Install `engineering-paved-path@test-ai-marketplace` from the [marketplace](../../README.md). The package is also an SDD Engineering dependency.

Use the one-step install command in a Claude Code session.

```text
/plugin install engineering-paved-path --marketplace 3anpaln/test-ai-marketplace
```

| Skill | Use it for |
| --- | --- |
| `react-best-practices` | Component behavior, state, effects, and accessibility |
| `nextjs-best-practices` | Routes, rendering boundaries, caching, and authorization |
| `fastify-best-practices` | Routes, schemas, plugins, and error handling |
| `architecture-guidance` | Component boundaries, dependencies, and failure paths |
| `testing-guidance` | Acceptance criteria, regression cases, and runnable checks |
| `defensive-security` | Validation, access control, and sensitive data handling |

In Claude Code, use a qualified command such as `/engineering-paved-path:react-best-practices`. In Codex select the installed skill or ask for it by name. Provide the affected files and the intended behavior. For example, ask `fastify-best-practices` to review a route's schema and error contract. Skills can inspect the supplied workspace, and apply changes when implementation is requested.

See [SDD sources](../../docs/sdd-sources.md) and the [changelog](CHANGELOG.md).
