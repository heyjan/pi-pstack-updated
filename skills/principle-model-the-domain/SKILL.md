---
name: principle-model-the-domain
description: "Apply when writing stateful logic, or when code branches a lot or repeats a shape assumption across files. Encode the domain in a structure instead of scattered conditionals."
disable-model-invocation: true
---

# Model the Domain

Encode the domain in a data structure instead of scattering its rules across conditionals. The right structure makes invalid states unrepresentable and removes branches.

Use a state machine instead of scattered booleans or phase checks, a typed model instead of loose parameters, or a reducer instead of ad hoc mutations. Replace branching across files with a map, registry, or discriminated union. Choose an index, queue, or normalized collection when the access pattern calls for it.

Keep the current structure when it is clear, local, and unlikely to grow. Avoid abstractions that add indirection without removing branches or invalid states.

Revisit the model when a feature adds another branch to an existing `if` chain or a second boolean that must stay in sync with the first.
