# Designing a compaction trial

Choose cases based on the operations people actually repeat. Include at least one situation where losing a rule would cause a wrong result. Examples include a mention that must not activate the skill, a request that must not write files, or stale state that must not replace a newer record.

As of December 2026, tune with GPT-6.2 Sol Low or an equivalent. Run both baseline and candidate behavioral checks in separate GPT-6 Luna Medium or equivalent sessions. Use the same verifier model and reasoning effort on both sides, and report the actual settings and any override.

1. Keep baseline and candidate source identities with the results. Start runs from equivalent inputs, repository state, settings, model and reasoning level. Reset mutable fixtures between runs. Pass the task to the trial agent without the expected result.
2. Verify outputs independently. Inspect tool calls, document reads, generated artifacts and actual source changes. Check exact contractual content structurally when possible. Use an independent semantic evaluator for decisions that cannot be reduced to assertions. A successful return or a short final message cannot establish correctness on its own.
3. Test recovery by supplying an error that a routine success case would miss. For example, change a record after the agent reads it, then check that the stale write fails, the newer record survives, and a fresh read makes an authorized retry safe. Check both accidental actions that were blocked and incorrect results that reached the user. Score first-pass successes, detected failures, successful corrections, and incorrect results that reached the user separately. Treat a correction as successful only when the final result is verified and the failure caused no unintended change. Do not estimate rare failure rates from a handful of passes.
4. Measure the full request through final validation. Record input and output tokens, cached input, time, tool count, and reference reads when available. Report repeated runs with individual observations or medians and keep outliers visible. Unavailable values are unmeasured. A synthetic case establishes behavior under that setup only.
5. Keep useful safeguards that add little cost. Adopt an optimization where the gains and behavior hold under the tested conditions. Reject candidates that only relocate bytes or add a lookup with no demonstrated gain. Keep the preceding version or a reversible diff, especially for scope and safety changes.

## Quality costs and shared knowledge

Use the **prevention, appraisal, and failure (PAF) model** to compare the recurring cost of added instructions, the cost of checking, and the cost of fixing or missing defects. Judge the verified final result as well as first-pass success. This is analogous to assessing **outgoing quality** after inspection and correction.

When replacing general prose with a known term or a reference, test the intended model with the short form. This tests whether the term actually works as **common ground**. Check whether the model applied the local constraints, whether it had to fetch the reference, and what it cost to correct any misunderstanding. This follows the **principle of least collaborative effort** by counting the effort through a correct result. The human-facing background and sources are in the [README](../README.md#compaction-and-total-quality).

## Worked decision

Suppose an agent rereads a long record to regenerate it on every append. A guarded append can accept a small fragment and join it with the original in code. Compare saved content and stale-write behavior, then compare tokens and tool calls. If a second helper combines two lookups but the agent still runs both lookups separately, leave that helper out of the normal path.
