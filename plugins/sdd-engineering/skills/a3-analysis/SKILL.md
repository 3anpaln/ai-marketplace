---
name: a3-analysis
description: Investigate an observed performance gap, regression or recurring failure with A3. Compare causal explanations before choosing a countermeasure.
---

Work read-only. Reuse supplied findings. Inspect only relevant evidence. If the symptom is unclear, ask one question that determines what to investigate.

1. Gap. Identify affected users, baseline, current result and target. Check populations, denominators and time windows before comparing. Flag unknowns.
2. Causes. Separate observations from hypotheses. Cite supplied or inspected evidence. Consider a plausible rival. Coincidence alone cannot establish cause.
3. Test. Choose the cheapest safe check that distinguishes explanations. State which result favors each and what remains ambiguous. Never invent results.
4. Decision. Tie countermeasures to evidence. When uncertain, propose investigation before costly action. Define a follow-up metric and review window.

Return a compact finding: gap, evidence, hypotheses, next check and conditional action. Mark unresolved causes provisional. If called from another workflow, return only missing findings to the caller. Never invoke the caller, execute changes or assume approval.
