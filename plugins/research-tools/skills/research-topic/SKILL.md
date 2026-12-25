---
name: research-topic
description: Investigate a technical question using the Researcher agent and cite the evidence.
---

Require a question and any workspace, sources, or access limits the user specifies. Identify the scope before delegation.

In Claude Code delegate to `research-tools:researcher`. In Codex delegate to the project role `researcher`. Give the role the question, scope, supplied sources, and a read-only brief. Return its findings with citations and any uncertainty. If the role is unavailable, state the missing setup. If a source is unavailable, retain the source gap in the result.

## Examples

- Ask whether the repository's current HTTP framework supports a lifecycle callback. Return the installed version, the relevant source or documentation, and any discrepancy.
- If the user only says “research this” without an identifiable subject, ask for the question.
