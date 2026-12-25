# Engineering Paved Path

Reusable guidance for designing, implementing, reviewing, and testing software in Claude Code and Codex. Use its skills directly or through [SDD Engineering](../sdd-engineering/README.md) and [Architecture Reviewer](../architecture-review/README.md).

## Install

In a Claude Code session, use the one-step install command.

```text
/plugin install engineering-paved-path --marketplace 3anpaln/test-ai-marketplace
```

In Codex, add the catalog if needed and install the package. All six skills are available without project agent setup.

```text
codex plugin marketplace add 3anpaln/test-ai-marketplace
codex plugin add engineering-paved-path@test-ai-marketplace
```

## Choose a skill

| Skill | Use it for | Useful input |
| --- | --- | --- |
| [react-best-practices](skills/react-best-practices/SKILL.md) | Component behavior, state, effects, and accessibility | Component or diff, intended interactions |
| [nextjs-best-practices](skills/nextjs-best-practices/SKILL.md) | Routing, server and client boundaries, caching, and authorization | Route, router and framework version, freshness requirements |
| [fastify-best-practices](skills/fastify-best-practices/SKILL.md) | Routes, schemas, plugin boundaries, and error handling | Route or plugin, expected API contract |
| [architecture-guidance](skills/architecture-guidance/SKILL.md) | Component boundaries, dependencies, and failure paths | Proposed change and its constraints |
| [testing-guidance](skills/testing-guidance/SKILL.md) | Acceptance criteria, regression cases, and runnable checks | Intended behavior, current test harness |
| [defensive-security](skills/defensive-security/SKILL.md) | Validation, access control, and sensitive data handling | Affected entry point, protected data, and trust boundary |

In Claude Code, use a qualified command such as `/engineering-paved-path:fastify-best-practices`. In Codex, select the installed skill by name.

> Review this Fastify route for request validation and error handling. Use the current response contract and suggest focused checks for valid and invalid input.

Expect recommendations linked to the supplied files and a way to verify them. The skills can inspect the target workspace and apply changes when implementation is requested.

See the [changelog](CHANGELOG.md).
