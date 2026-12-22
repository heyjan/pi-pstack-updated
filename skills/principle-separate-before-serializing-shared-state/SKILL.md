---
name: principle-separate-before-serializing-shared-state
description: "Apply when concurrent actors might write to the same file, branch, key, or state object. Eliminate the sharing first; serialize structurally only when one shared writer is a real invariant."
disable-model-invocation: true
---

# Separate Before Serializing Shared State

When concurrent actors might write to the same file, branch, key, or object, ask whether they need one shared object or publish independent facts. By default, give each actor its own write target and merge the facts only when reading them. Two workers updating different fields in one `state.json` still share a write target.

If the design requires a single shared target, serialize access with a lockfile, a single writer, sequential phases, or compare-and-swap. Instructions do not prevent concurrent writes. Check whether you can separate the targets before adding a lock.
