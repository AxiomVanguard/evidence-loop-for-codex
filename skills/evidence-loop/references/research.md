# Research lens

Use alongside delivery, optimization or verification when the task involves research data, literature, numerical simulation, experimental analysis or scientific writing. It supplements rather than replaces the methods and standards of the relevant domain.

## Identify what each result actually represents

Establish the canonical data and sources before changing files. For material results, distinguish directly measured or observed values, numerical/model outputs, values extracted from a cited source, calculated/derived values, and assumptions. Do not label a fitted or assumed parameter as measured, use an unrelated source condition as if it were the target condition, or invent absent data. Record the source identifier, row/case or relevant locator, quantity, unit, applicable conditions and derivation where needed. Verify source claims with the original material, and flag when the original cannot be accessed rather than guessing an exact citation.

## Make comparisons defensible

Keep the original input files unchanged. Capture model or experiment configuration, material and boundary conditions, dataset/version, solver/tool version, relevant random seeds, convergence or tolerance, and the command or procedure needed to reproduce results, as applicable. Use the user's existing naming and record format where possible. For controlled numerical comparisons, keep non-study variables fixed and justify intentional changes. For observational data, document inclusion/exclusion and transformations; don't disguise selection or missingness. Record negative or inconclusive outcomes, not only favorable results. Do not tune a metric or acceptance threshold to fit results already observed.

## Check the final chain

Trace a claim from source → intermediate processing → result → table/figure or written statement. Check case identifiers, units, signs, rounding, missing data, repeated rows, scale, and labels when they can change a conclusion. Use independent calculations, known cases, or relevant reference results when appropriate; check actual final artifact versions. For literature evidence, verify author/year/title/DOI and whether the cited data support the exact proposition, not merely the topic. For figures, compare plotted/displayed values to authoritative data and inspect the rendered output. Avoid imposing irrelevant checks on tasks that do not need them.

If an analysis cannot reproduce or distinguish a conclusion, report its status and the evidence gap. Passing software checks are not proof of scientific validity or physical safety; require appropriate domain review and empirical validation for conclusions that depend on them. Preserve a compact handoff that allows another researcher or future Codex turn to locate inputs, rerun the relevant check, and understand what remains.
