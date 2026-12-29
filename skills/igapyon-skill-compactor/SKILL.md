---
name: igapyon-skill-compactor
description: Use when the user explicitly asks to use or apply igapyon-skill-compactor, or asks to compact, slim, prune, or restructure a specific Agent Skill while preserving behavior. A name mention, explanation, review, or maintenance of this compactor does not activate compaction by itself. Generic token-efficiency discussion and ordinary documentation edits do not activate it.
---

# igapyon-skill-compactor

Reduce the cost of recurring Agent Skill operations. Preserve the behavior the user relies on and make failures detectable and recoverable.

## 1. Establish the comparison

Use the December 2026 model baseline for model-assisted compaction. Make adjustments with GPT-6.2 Sol Low or an equivalent, and verify behavior in independent GPT-6 Luna Medium or equivalent sessions. Follow explicit model overrides and record the actual model and reasoning effort.

Identify the target, user-authorized edit scope, frequent operations, and costly failure cases. Record the starting revision or file digests, including relevant uncommitted changes. Keep a baseline and a writable trial copy separate when testing competing changes. An explicit proposal-only request stays read-only.

Identify what must survive: activation and non-activation, outputs and exact examples or commands when contractual, data and paths, required approvals, validation, error handling and recovery. Use the smallest inventory that catches losses in the chosen change. Ask only when a necessary change would alter intent, behavior, or scope the user has not authorized.

## 2. Find the cost in a real operation

Use existing traces or run representative prompts with the current skill. Look for whole documents or sections reread, commands repeated, large output carried back into context, existing content regenerated, unnecessary questions, and retries. Separate protocol overhead from the work itself. Count bytes as bytes. Compare model tokens only with the recorded runtime and comparable prompts.

## 3. Try a small reversible change

Choose a change tied to an observed cost or failure. Change one cause at a time where possible.

- Keep short trigger, decision, and safety cues at the point they are needed. Put routine steps together. Move rare procedures behind a direct reference only if doing so reduces normal reading.
- Use shared terminology for this compactor and for the target only where the intended model applies it reliably. Give essential unfamiliar terms a short definition. Route occasional detail to the authoritative section. Keep target-specific requirements explicit, and compare extra reads and misunderstandings with the cost of inline text.
- Merge instructions only when they have the same scope, timing, and effect. Preserve exact material whose details determine behavior.
- Use a short prompt addition for a known misunderstanding when it is enough. For deterministic repeated work, consider a small tool using the target's existing runtime. Reuse existing validation. Do not treat a new tool call as a saving until the trace supports it.
- For a wrong write or external action, validate the target and the operation before mutation. Prefer controls independent of the model's interpretation where available. On failure, preserve state, report the evidence, and let the next attempt start from a fresh read. Do not blindly retry an uncertain write.

For a substantial change or more than one candidate, use [trial design](references/trials.md) to select the measurement and recovery cases. For a narrow change, the steps here are sufficient.

## 4. Compare and decide

Aim for repeatable success on ordinary runs and safe recovery when a run goes off course. Keep short instructions that prevent observed mistakes. Before adding more instructions to prevent a rare error, check whether you can detect it, contain its effects, and correct course at lower cost. Preserve required safeguards.

Repeat the same operation with the baseline and candidate in comparable fresh sessions. Check the actual result and changed files, not only the final reply. Include cases for deliberate failures when the change touches a safeguard. A missing baseline or unavailable live test is a limitation; label the candidate or the conclusion accordingly.

Evaluate prompt and tool changes using input, cached input and output tokens, tool calls, elapsed time, and incorrect or repeated work where observable. Watch for cost shifting into additional references. Preserve required behavior, retain low-cost prevention and recovery that the evidence supports, and decline a simplification that adds cost or loses behavior. No change is a valid outcome.

Report what actually changed, what was kept or rejected, how it was checked, and what remains uncertain. Read [tests/INDEX.md](tests/INDEX.md) only when testing the compactor itself. The compactor's own docs and tests are maintenance assets; do not load them for the target's ordinary operations.
