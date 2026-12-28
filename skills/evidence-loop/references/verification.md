# Real verification

Start with the output a user will actually use. Identify canonical data, acceptance criteria and observable side effects. Run existing project checks, or create a minimal repeatable check if it will be reused. For data and calculation, use independent recomputation or a reliable canonical source; check alignment, units, rounding, missing values and sign conventions as relevant. For documents/graphics, render and inspect both content and layout. For interactive software, exercise real user actions and compare visible results and side effects with authoritative data.

Before relying on a new checker, show sensitivity: use a known defect or safe synthetic wrong fixture, confirm rejection, then confirm the correct fixture passes. Never corrupt production data or overwrite originals. Capture sufficient expected/observed evidence, excluding secrets and unrelated private material.

Challenge the outcome against original requirements and counterexamples. A separate reviewer, if available and authorized, receives the task, actual artifact, original inputs and acceptance criteria, not your preferred answer. Otherwise perform adversarial self-review with a second evidence path. Verify any suggested issue; speculation is not a finding.

Fix confirmed mismatches, rerun affected checks and regressions, and verify the final versions. Explicitly distinguish failure, not tested, and tool unavailable. A successful process exit or screenshot alone does not prove numerical correctness. Do not silently downgrade failures to pass.
