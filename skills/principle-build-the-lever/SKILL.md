---
name: principle-build-the-lever
description: "Apply to any non-trivial work, not just bulk work: edits, migrations, analyses, checks. Build the tool that does it or proves it (codemod, script, generator, or a skill your subagents follow) instead of working by hand. The tool is the artifact a reviewer can rerun."
disable-model-invocation: true
---

# Build the Lever

Build a codemod, script, generator, or rerunnable check instead of working by hand. A one-off still earns a tool if it makes the work checkable. Skip the tool only for trivial work, such as a couple of obvious edits.

- Do the first unit by hand. Build the tool, run it on that unit, and diff the results. Make it safe to rerun.
- Prefer one deterministic tool to multiple delegates doing the same work by hand. When you need delegates, put the recipe, verification checks, and write limits in one skill and keep it outside their write scope.
- Leave the tool or delegate skill as an artifact. Commit it when the work outlives the session.
- Build the smallest tool that does or proves the job, not a framework. See the [Laziness Protocol](../principle-laziness-protocol/SKILL.md).

See [Prove It Works](../principle-prove-it-works/SKILL.md) for rerunnable checks and [Encode Lessons in Structure](../principle-encode-lessons-in-structure/SKILL.md) for durable checks on recurring work.
