---
name: sdd-discovery
description: Turn an unclear feature request or proposed solution into a brief for Spec Creator. Use for pre-spec brainstorming, comparing approaches, or a focused requirements interview.
---

## Purpose

Identify who needs what outcome and how to recognize success. Treat a suggested mechanism as a hypothesis unless required. Preserve explicit constraints. If the goal is missing and changes which options make sense, ask one outcome question first. Stop asking why once the answer guides a choice.

## Propose

Reuse prior answers. Check only relevant docs, tests or code for facts that could change the decision. Search before opening files, read narrow excerpts and stop when evidence suffices. Flag unavailable evidence. Never invent measurements.

Lead with the smallest viable recommendation and its main trade-off. Include one credible alternative only if it competes, including doing nothing when appropriate. If evidence is missing, propose the cheapest discriminating check. Label reversible defaults as assumptions.

## Targeted grill

Skip the interview when the brief is clear. Ask only about unresolved choices that change scope, observable behavior, risk or costly commitments. Never ask the user to retrieve facts you can inspect.

- Ask the highest-impact question first. Group independent choices, at most three per turn. Defer dependent questions. Count the purpose question toward a soft limit of five total.
- Give a recommended answer and consequence where justified. Never assume consent for data loss, permissions or other consequential decisions.
- After each answer, update only what changed. Stop when remaining details can safely wait. At the limit, list unresolved blockers and their impact instead of starting another round automatically.

## Handoff

Return one brief for Spec Creator, aiming for 150 words. Include outcome, proposed scope and exclusions, assumptions, one or two observable acceptance examples, and any blockers. Omit empty sections. If the proposal already covers these, give only the delta or confirm readiness. Mark blocked briefs provisional.

Keep discovery in chat unless asked to save it. Reuse an existing brief when saving. End at discovery unless the user requested further work. A proposal never grants plan approval.
