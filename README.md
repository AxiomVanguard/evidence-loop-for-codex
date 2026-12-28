# Evidence Loop for Codex

An independent Codex-native adaptation of [Lauren Tan's pstack](https://github.com/cursor/plugins/tree/main/pstack). It helps agents finish complex tasks with observable acceptance criteria, controlled iteration, real verification, and durable corrections.

## What changes

| Workflow | Use it for |
| --- | --- |
| Deliver and resume | Complete a complex output without losing constraints across turns |
| Optimize | Compare a measured outcome against a fixed baseline |
| Verify | Check real artifacts against their inputs and expected behavior |
| Correct | Prevent a demonstrated recurring mistake |

The entrypoint routes to one or more focused references rather than loading the whole playbook. No Cursor commands, model router, background daemon, mandatory subagents, Git commits or quota bypass. It works with existing project skills and tools.

## Install and use

Copy the entire `skills/evidence-loop` folder into your Codex user skills directory (for a configured `CODEX_HOME`, its `skills` directory; otherwise `~/.agents/skills`) or a project's `.agents/skills` directory. Open a new task and mention `$evidence-loop` or select the skill from the picker. If necessary, restart to refresh the skill list. See [official skills docs](https://learn.chatgpt.com/docs/build-skills).

Examples:

- `$evidence-loop Finish this report. Compare each plotted value to the source table and inspect the rendered document before delivery.`
- `$evidence-loop Reduce this simulation's runtime 15% without changing the input, numerical tolerances or correctness gates.`
- `$evidence-loop Resume yesterday's task from its state. Keep the original criteria, invalidate stale checks, and don't redo verified steps.`

For a longer task, optionally maintain a JSON state record using `examples/state.example.json`. The standalone audit helper (Node.js 14+) checks declared criteria, evidence records, unresolved blockers and optional local artifact presence. It does **not** run recorded commands, validate artifact contents or establish scientific truth.

```sh
node skills/evidence-loop/scripts/audit.cjs examples/state.example.json --root .
node tests/audit.test.cjs
```

Exit code 0 means the declarations are structurally complete; 1 means work remains; 2 means the record is invalid. The sample intentionally returns 1. The skill itself requires no Node installation.

[中文说明](README.zh-CN.md) · [Behavioral smoke-test plan](examples/evaluation-cases.md) · [Attribution](NOTICE.md) · MIT license.
