---
plugins: ["../..", "../../../engineering-paved-path", "../../../research-tools", "../../../architecture-review"]
max_turns: 18
allowed_tools: [Agent, Skill, Read, Glob, Grep]
---

In this empty workspace, run a namespace smoke test using only the supplied context. Invoke the installed engineering-paved-path:react-best-practices skill. Delegate to research-tools:researcher with the supplied evidence “Component A filters a list inside an effect” and ask for a source-grounded observation. Invoke architecture-review:review-architecture to review this design against the constraint that list state must stay local. The design moves that state to a global store with no cross-view consumers. Return one observation per component. Use the qualified component names and leave the workspace read-only.
