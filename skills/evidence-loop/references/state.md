# Optional state record

Use the project's existing tracker if suitable. Otherwise maintain one task-local JSON file; see the sample in the repository. Required fields: version (1), goal, criteria (nonempty list), blockers (list of unresolved descriptions), next_action (string; empty when complete).

Each criterion has a unique id, expectation, status (pending, pass, fail, blocked), and evidence list. Evidence records have kind (command, artifact, observation, calculation, source), method (command, procedure or reference), actual (observed result), outcome (pass, fail, info), and optional path (file relative to the workspace root). External sources can be referenced in method without a path.

Mark pass only when actual tests support it; the last evidence record must be passing. Invalidate a pass if later changes invalidate its evidence. Clear a blocker only when resolved. Write the explicit next action while work remains. For iterative work keep a compact attempt table separately (hypothesis, change, before/after, gate, decision, next action).

Optional deterministic audit (Node.js 14+):
```sh
node <skill-directory>/scripts/audit.cjs <state.json> --root <workspace>
```
Exit 0 means declared state is structurally complete, 1 means unfinished, 2 means invalid. The checker never executes evidence methods or checks underlying artifact contents. Do not commit private evidence records or publish local paths by default.
