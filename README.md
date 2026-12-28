# Evidence Loop for Codex

[![Test audit helper](https://github.com/zhangzhenmeng67-prog/evidence-loop-for-codex/actions/workflows/test.yml/badge.svg)](https://github.com/zhangzhenmeng67-prog/evidence-loop-for-codex/actions/workflows/test.yml) · [中文说明](README.zh-CN.md)

**A research-oriented adaptation of [poteto (Lauren Tan)'s pstack](https://github.com/cursor/plugins/tree/main/pstack), built for Codex.**

pstack brings rigorous engineering workflows to coding agents. Evidence Loop adapts those ideas to computational research and academic work: traceable inputs, reproducible iterations, evidence-based acceptance, and resumable tasks. The goal is research you can independently check, not another instruction to "think harder."

## Why researchers might want it

- **Trace every result to its source.** Distinguish measured data, simulated outputs, literature values and assumptions. Compare tables, figures, and reports against the original data, including units and identifiers.
- **Change one thing, measure the difference.** Preserve a baseline and correctness gates; keep or reject changes based on real results, including negative findings.
- **Stop babysitting complex tasks.** Define observable completion criteria, fix verified discrepancies before delivery, and preserve checkpoints when work is interrupted.
- **Turn repeated mistakes into checks.** Add a narrowly scoped test or invariant instead of relying on repeated reminders.

Works with specialist tools and skills for research, simulation, code, data and document work. No Cursor commands, model router, mandatory subagents or background daemon. It also works for non-research complex tasks.

## Try it in five minutes

The [synthetic research demo](examples/research-demo/README.md) contains a small original dataset and an incorrect result summary. A deterministic checker detects mismatched values and units. Ask Codex to repair the summary using the skill, then run the checker yourself. The example uses no external data, API or private research files.

```sh
node examples/research-demo/check.cjs examples/research-demo/source.json examples/research-demo/summary.json
```

The starting fixture **intentionally fails**; a correctly repaired file passes. This demonstrates the evidence/check workflow, not a claimed benchmark improvement over ordinary Codex.

## Install and use

Copy the whole `skills/evidence-loop` directory into the Codex user skills directory (`$CODEX_HOME/skills` if configured, otherwise `~/.agents/skills`) or a project's `.agents/skills/`. Open a task and mention `$evidence-loop` or choose the skill from the picker. If necessary, restart to refresh the skill list. See [official skills docs](https://learn.chatgpt.com/docs/build-skills).

Try:

- `$evidence-loop Verify my result tables and figures against the source dataset. Fix discrepancies, rerun relevant checks, and preserve the data provenance.`
- `$evidence-loop Optimize the simulation runtime without altering model parameters, convergence tolerances or the baseline inputs.`
- `$evidence-loop Review the research evidence. Distinguish empirical observations, model results and inferred assumptions. Preserve the verified source for each material claim.`
- `$evidence-loop Resume yesterday's analysis from its last verified checkpoint. Keep original requirements and recheck only invalidated or failing criteria.`

## How it works

| Workflow | Purpose |
| --- | --- |
| Deliver and resume | Complete multi-step deliverables without losing constraints |
| Optimize | Compare a measured result against a fixed baseline |
| Verify | Test actual artifacts against real inputs and expected behavior |
| Correct | Prevent demonstrated recurring mistakes |
| Research lens | Preserve provenance, controls, reproducibility and evidence boundaries across relevant modes |

For long or interrupted tasks, optionally maintain a JSON state record using `examples/state.example.json`. The standalone audit helper (Node.js 14+) checks declared criteria, evidence records, unresolved blockers and local artifact presence:

```sh
node skills/evidence-loop/scripts/audit.cjs examples/state.example.json --root .
node tests/audit.test.cjs
node tests/research-demo.test.cjs
```

Audit exit codes: 0 structurally complete, 1 unfinished, 2 invalid record. The checker does not execute recorded commands or establish scientific truth. The skill itself requires no Node.js installation. Actual evidence and domain verification remain essential.

[Behavioral evaluation plan](examples/evaluation-cases.md) · [Upstream attribution](NOTICE.md) · MIT license. Independent adaptation, not an official product of Cursor or OpenAI.
