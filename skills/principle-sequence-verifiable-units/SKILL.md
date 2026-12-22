---
name: principle-sequence-verifiable-units
description: "Apply to multi-step work (sweeps, migrations, runs of similar edits) and to how you stack commits and PRs. Break work into small units that each end in a verifiable state, check each before the next, and order delivery so the sequence proves itself to a reviewer."
disable-model-invocation: true
---

# Sequence work into verifiable units

Start each unit from a known-good state. Make one change, run the check, and move on only when it passes. Run the check for every unit, even when a tool makes the edits.

Order commits so they show what changed and why it works. Show the failing test before the fix, the removal before the redesign, or the baseline before the change. Each commit stands on its own.

Use [Prove It Works](../principle-prove-it-works/SKILL.md) to choose each check and [Build the Lever](../principle-build-the-lever/SKILL.md) to make it repeatable.
