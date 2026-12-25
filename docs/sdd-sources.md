# SDD source references

The packages adapt the workflows in the local DevDigest checkout at revision `9ec6d37352f465500a2b8b3fc298cbad3cbf6f99`. The upstream repository includes an MIT license. Package instructions were rewritten for use across projects. [DevDigest revision](https://github.com/3anpaln/dev-digest/tree/9ec6d37352f465500a2b8b3fc298cbad3cbf6f99) · [Upstream license](https://github.com/3anpaln/dev-digest/blob/9ec6d37352f465500a2b8b3fc298cbad3cbf6f99/LICENSE)

| Package | DevDigest references |
| --- | --- |
| SDD Engineering | `.claude/agents/{spec-creator,implementation-planner,implementer,plan-verifier}.md`, `.claude/skills/implement/SKILL.md`, and `.agents/skills/workflow-retro/SKILL.md` |
| Engineering Paved Path | `.claude/skills/{react-best-practices,next-best-practices,fastify-best-practices,onion-architecture,unit-testing,security}/SKILL.md` |
| Research Tools | `.claude/agents/researcher.md` |
| Architecture Reviewer | `.claude/agents/architecture-reviewer.md` |

The marketplace's `run-plan` is the reusable workflow corresponding to the upstream `implement` skill. Its retrospective takes a completed workflow report as input.
