# Prevent recurring defects

Use when an error class occurred more than once, or one severe defect merits a durable guard. Find specific evidence and the invariant that was violated; distinguish stable project requirements from one-off preferences.

Prefer a canonical data source, simple architecture or invariant that removes the cause. Otherwise use a schema, unit check, targeted regression test or validation gate. Make failures actionable. Prove a new guard rejects a known bad fixture and accepts a good one.

Avoid broad refactors, global config changes, or permanent rules for unrelated tasks. If a previous guard failed, repair it instead of adding redundant prose. Eliminate rules when their errors are impossible by design. Document the evidence, guard location and legitimate exceptions. For subjective preference, review the actual output without manufacturing a rigid test.
