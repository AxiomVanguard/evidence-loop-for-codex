# Controlled iteration

1. Reproduce the issue using a representative case. Fix the primary metric, baseline inputs, model/data version, constraints, tolerances and meaningful change threshold. If the metric is noisy, use repeated observations rather than the best run.
2. Form an explanatory hypothesis. Change one factor per attempt unless an interaction is the intended experiment. Save a reversible baseline using available project tools; no automatic commit, upload or destructive cleanup.
3. Measure before/after using the same workload and rerun correctness gates. Record hypothesis, change, measurements, gate outcomes and decision. Keep only supported improvements that preserve controls; reject or isolate unsuccessful attempts and record why.
4. On a plateau, reassess the measurement and mechanism before switching hypotheses. Do not weaken a target or discard adverse evidence. Stop at agreed target, justified budget boundary, genuine blocker, or diminishing returns when the goal is exploration rather than a strict target.
5. Revalidate the final configuration against the original baseline and relevant independent cases. Report baseline, final, uncertainty/tolerance, preserved constraints and whether the target was met.

For numerical simulation, check relevant assumptions, units, boundary conditions, mesh/convergence and actual solver outputs. No valid model can be established solely by this workflow; use domain expertise and measured or sourced data. Do not invent inputs to obtain a desired outcome.
