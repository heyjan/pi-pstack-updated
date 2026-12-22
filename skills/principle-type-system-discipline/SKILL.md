---
name: principle-type-system-discipline
description: "Apply when designing types, reviewing a function signature, or writing code in any statically-typed language. Make illegal states unrepresentable, brand semantic primitives, parse external data at boundaries, refuse to lie to the compiler, exhaust variants, derive from authoritative schemas."
disable-model-invocation: true
---

# Type System Discipline

Make the compiler reject impossible states, mismatched primitives, and unhandled variants.

- **Build types from valid states.** Use a union for variants instead of optional fields that can contradict each other. Use a head and a tail for a non-empty list. Require the stronger type only when the operation needs it. `head` needs a non-empty list, but `sum` does not.
- **Brand semantic primitives.** If two values share a primitive type but mean different things, give each its own type. Validate once at creation.
- **Parse external data at the boundary.** Return the typed model from a parser. Validate or narrow instead of using a cast to bypass the compiler. See [Boundary Discipline](../principle-boundary-discipline/SKILL.md).
- **Match exhaustively.** Make the compiler flag matches that miss a variant when you add one.
- **Derive types from authoritative schemas.** If a schema owns the shape, derive the type from it rather than maintaining a copy. See [Encode Lessons in Structure](../principle-encode-lessons-in-structure/SKILL.md).

For TypeScript syntax, see [typescript-best-practices](../typescript-best-practices/SKILL.md).
