---
name: testing-guidance
description: Choose focused tests that verify acceptance criteria through normal entry points.
---

Look for acceptance criteria, changed behavior, and the existing test harness. Reuse the repository's test conventions. If expected behavior is unclear, ask for a concrete observable outcome.

- Map each criterion to a check and expected result. Exercise normal entry points and include failure, legacy-data, or retry cases where they would catch a concrete regression.
- Prefer deterministic fixtures and assertions on externally visible outcomes. Keep cases focused on the changed contract.
- Report checks as run, failed, or pending with the reason when they could not run.

Return a concise verification plan or actual evidence if checks were requested.

For example, for a validation change, exercise both an accepted value and the rejected value through the public request path.
