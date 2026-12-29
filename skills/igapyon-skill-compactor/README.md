# igapyon-skill-compactor

This Agent Skill improves frequent operations by measuring where the agent spends context and time, trying scoped changes, and comparing the result against a fixed baseline.

The workflow starts with representative operations and observable failures. It uses short instructions to prevent common mistakes and checks that can stop unsafe actions and support recovery. A document split, a script, or a rewrite is a candidate until it improves the operation under comparable tests. The result can be no change.

- [SKILL.md](SKILL.md) is the runtime procedure and activation contract.
- [Trial design](references/trials.md) covers larger experiments and fault cases.
- [Prompt tests](tests/INDEX.md) include activation checks, reusable fixtures with hidden expectations, and a runner that separates the agent from the evaluator.

For a harness check, run `node --test tests/harness-lib.test.mjs` in this directory. The prompt test index describes dry runs and model-backed tests. When changing the compactor itself, test the source in an isolated copy before installing it.

## Compaction and total quality

Compaction starts by reducing what the model reads on every run. Too much removal can weaken expected behavior, and the same prompt can yield different results across runs. Keep a short instruction when it measurably improves behavior. Use checks to detect remaining deviations and correct the result when needed. Judge a change by the quality of the delivered result and the total cost of getting there, including checks and rework.

The prevention, appraisal, and failure (PAF) model gives us a way to account for those costs. Instructions added to prevent errors carry a recurring context cost. Tests and result checks are appraisal costs. Fixes before delivery are internal failure costs, and defects that reach the user are external failure costs. Compare alternatives against the required final quality and the time, tokens, and rework they consume. Include the cost of unnecessary checks or retries when they occur. [ASQ, Cost of Quality](https://asq.org/quality-resources/cost-of-quality/)

Manufacturing's average outgoing quality is a useful analogy for evaluating what leaves the process after inspection and correction. For an Agent Skill, measure first-pass correctness, defects caught and corrected, and defects that escape. The analogy does not assume that agent outputs are production lots or that checks catch every defect. [NIST, Average Outgoing Quality](https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc243.htm)

## Shared knowledge and references

Clark and Brennan's **common ground** describes the knowledge participants can rely on when they communicate. Their **principle of least collaborative effort** counts the work on both sides, including the effort to resolve misunderstandings. In information theory, **compression with side information** is a related analogy. Information available to the receiver can reduce what must be sent. A model's familiarity with a term cannot guarantee that it will apply the intended meaning. [Clark and Brennan, Grounding in Communication](https://www.cs.cmu.edu/~illah/CLASSDOCS/Clark91.pdf) · [MIT, Information Theory, chapter 7](https://www.ocw.mit.edu/courses/6-441-information-theory-spring-2016/pages/lecture-notes/)

**For this compactor**, the runtime text carries the decisions needed in each run. This README holds the rationale, including PAF and average outgoing quality above. The trial reference holds details needed for larger comparisons. We keep a short explanation near an instruction when a term alone does not give the intended behavior.

**For a target skill**, use a standard term if the intended model reliably applies it. Otherwise give a short definition or point to the authoritative edition and section when that material is needed only sometimes. Keep target-specific values, exceptions, output requirements, and checks explicit. DITA's **content reference** is an established example of maintaining common text at a single source. For a skill, compare the cost of reading a reference against the cost of keeping a small explanation inline. [OASIS DITA, Content inclusion](https://docs.oasis-open.org/dita/v1.1/OS/archspec/conref.html)

## Maintenance model baseline

As of December 2026, adjust this skill with a model equivalent to GPT-6.2 Sol at Low reasoning effort. Verify behavior in independent sessions with a model equivalent to GPT-6 Luna at Medium reasoning effort. Record the model and reasoning effort actually used with the results.
