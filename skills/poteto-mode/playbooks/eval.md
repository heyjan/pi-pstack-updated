### Eval

**You own the experiment design. Plan, blind, run, synthesize.** Scale the eval to the change. Skip full evals for mechanical fixes and use only controls that could change the decision. Obtain explicit confirmation before external eval runs or other external or irreversible actions.

**Non-negotiables for blinding:**

- Keep labels such as `eval`, `test`, `judge`, `experiment`, `rubric`, `score`, `compare`, `benchmark`, `candidate`, and `arena` out of candidate-facing prompts and eval-created paths. Use names a user would choose.
- Ask for the work in the user's words. Do not tell candidates they are being evaluated or that other candidates exist.
- Do not ask which skills, principles, or files the candidate applied. Ask for ordinary design notes. Grade behavior from the artifact and observed file reads, not self-report.
- Show the judge sanitized artifacts and labels, never model names or which arm produced them.
- Compare variants with one judge and one scale. For pairwise judging, swap A/B order across two passes and count reversals as ties. Check whether winners are simply longer.

**Steps:**

1. **Frame and preregister.** Freeze variants, tasks, checks, the exclusion rule, and the threshold for promoting the change. Pair the variant with an unchanged control on identical `(task, model)` cells. Add a negative control when the edit could over-trigger or pad unrelated work. For a multi-part edit, test a minimal subset or remove one part at a time. Define deterministic checks first. Give the judge three to six criteria only for subjective qualities, and keep all grading criteria from candidates.
2. **Set up sanitized environments.** Give each candidate a separate working directory and the assigned variant. Include the project context and skills the task naturally needs. Keep setup identical within each pair except for the change under test. Arrange scoped transcripts or tool traces that record actual file reads before running. Pi's bundled `subagent` runs with `--no-session`; use fresh Pi runs with explicit session files when you need full transcripts. Keep traces and other arms out of candidate-visible paths.
3. **Write ordinary prompts.** Use what a user would type and do not reveal what you measure. Pilot the baseline once to catch tasks that are too easy or too hard before scaling up.
4. **Run fresh candidates** on the configured models per **arena** Phase B. Reuse the same prompt for each `(task, model)` cell across arms. Run at least two independent trials per cell when variation could change the verdict. Report the spread or the fraction of cells that pass every trial (`pass^k`). Call gaps within the noise inconclusive. Use bounded Pi batches of at most eight tasks and four concurrent children.
5. **Grade deterministically first.** If the checks decide the outcome, skip the judge. Otherwise use one blinded judge from another vendor per **arena** Phase C. Show only sanitized outputs and the subjective rubric. If no eligible judge is configured, state what remains ungraded.
6. **Check adherence and contamination from the scoped traces.** Read only each run's recorded transcript or tool trace. Use `$PI_SESSION_FILE` for the active parent session or `pstack_sessions` for current-project lookup. Never glob Pi's global session directory. Confirm the treatment opened the changed instructions and the control did not read sibling variants, revealing Git history, or another run. Distinguish an actual read from text included in the prompt. If traces are missing, report that you could not verify adherence or contamination. Report totals over all assigned runs before reporting results for only the runs that followed the protocol.
7. **Read every output yourself.** Compare against the judge when one ran. If you disagree, inspect the rubric and possible bias. For prose or judgment, include blinded baseline and variant pairs so the operator can assess quality directly.

**Reply:** variant under test, checks and rubric, per-run notes, judge's verdict if run, blinded pairs where relevant, and a recommendation to promote, trim, or reject the variant.
