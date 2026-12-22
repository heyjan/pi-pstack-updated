---
name: principle-fix-root-causes
description: "Apply when debugging. Trace each symptom to its root cause and fix it there; reproduce first, ask why until you reach it, resist nil-check guards that silence crashes."
disable-model-invocation: true
---

# Fix Root Causes

Fix the first place the system did something wrong or failed to handle a state it should handle. That may not be where the symptom appeared.

- Reproduce the problem first. Ask why at each step until you find the first wrong decision. When stuck, instrument the code and read the actual error and state.
- If the state is valid, handle it where the code broke. If it should never exist, find what produced it. Guards, retries, swallowed errors, clamped values, and discarded state can hide the fault.
- Fix every instance of the same fault, not only the one you reproduced.
- If the deciding fact was hard to find, propose an inexpensive check or signal that would have shown it sooner.
