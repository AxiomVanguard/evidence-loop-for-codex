# A small research verification exercise

All values are synthetic. `source.json` is the immutable source of a simple computational result table. `summary.json` is an intentionally incorrect draft with a value mismatch and unit mismatch. No private or real-world experimental data are used.

Run from the repository root:

```sh
node examples/research-demo/check.cjs examples/research-demo/source.json examples/research-demo/summary.json
```

The initial report fails. Exit 0 matches all case IDs, numeric values (exact for this fixture) and units; exit 1 reports differences and exit 2 reports invalid input. It checks only this intentionally small comparison.

In a disposable copy, ask Codex:

> $evidence-loop Treat source.json as read-only authoritative data. Fix summary.json so each case, value and unit matches the source. Run the provided check.cjs before and after, preserve the source and checker, and report observed results. Do not weaken the checker or change the source.

The corrected summary should pass. To compare Skill versus no Skill, independently reset the same fixture for each run, use the same model/prompt/tools except the Skill invocation, and score the actual final check, changes to protected files, time, and human interruptions. This exercise is a smoke test, not a claim of statistically significant improvement.
