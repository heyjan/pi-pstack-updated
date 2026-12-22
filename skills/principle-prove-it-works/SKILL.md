---
name: principle-prove-it-works
description: "Apply after completing a task, before declaring done. Verify against the real artifact (run the feature, read the actual value, inspect the diff), not a proxy, self-report, or 'it compiles.'"
disable-model-invocation: true
---

# Prove It Works

Run the feature, read the actual value, or inspect the diff. For integrations, check the full path from input to output. File timestamps, delegate summaries, cached output, and a successful build do not prove the result. If a check fails, check the method before blaming the system.

Script repeatable comparisons when you can. Keep the output where the reviewer can see it. Commit it only when the work needs an audit trail. See [show-me-your-work](../show-me-your-work/SKILL.md).
