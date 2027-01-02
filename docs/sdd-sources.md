# SDD source references

The packages adapt the workflows in the local DevDigest checkout at revision `9ec6d37352f465500a2b8b3fc298cbad3cbf6f99`. The upstream repository includes an MIT license. Package instructions were rewritten for use across projects. [DevDigest revision](https://github.com/3anpaln/dev-digest/tree/9ec6d37352f465500a2b8b3fc298cbad3cbf6f99) · [Upstream license](https://github.com/3anpaln/dev-digest/blob/9ec6d37352f465500a2b8b3fc298cbad3cbf6f99/LICENSE)

| Package | DevDigest references |
| --- | --- |
| SDD Engineering | `.claude/agents/{spec-creator,implementation-planner,implementer,plan-verifier}.md`, `.claude/skills/implement/SKILL.md`, and `.agents/skills/workflow-retro/SKILL.md` |
| Engineering Paved Path | `.claude/skills/{react-best-practices,next-best-practices,fastify-best-practices,onion-architecture,unit-testing,security}/SKILL.md` |
| Research Tools | `.claude/agents/researcher.md` |
| Architecture Reviewer | `.claude/agents/architecture-reviewer.md` |

The marketplace's `run-plan` is the reusable workflow corresponding to the upstream `implement` skill. Its retrospective takes a completed workflow report as input.

The plugin READMEs adapt the role and permissions tables from the upstream `.claude/agents/README.md` and `.codex/agents/README.md`, and the skill catalog from `.claude/skills/README.md`. Runtime instructions take workspace paths, review artifacts, and project constraints as inputs.

## A3 and PDCA design references

- [Qmarkets A3 process](https://qmarkets.net/resources/article/a3-process/) informed the problem, measurable target, action and follow-up sequence. The [A3 problem solver listing](https://lobehub.com/pt-BR/skills/a5c-ai-babysitter-a3-problem-solver) informed owner prompts and the separation of diagnosis from action.
- [Lean Institute Ukraine](https://lean.org.ua/blog/kajdzen/czykl-pdca-shho-cze-take-i-yak-vprovadyty-v-kompaniyi-pokrokovo/) informed bounded pilots, ownership, review cadence and standardization. The [PDCA skill listing](https://lobehub.com/skills/popup-studio-ai-bkit-claude-code-pdca) informed phase status, planned-versus-actual checks and iteration decisions.

These are design references only. The plugin does not install the listed skills, submit data, automatically remediate findings or adopt an external pass threshold.
