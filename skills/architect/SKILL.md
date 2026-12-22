---
name: architect
description: "Settle types, signatures, and module boundaries before coding. Compare two designs and use arena for large or contested choices. Use for /skill:architect or 'design this'."
disable-model-invocation: true
---

# Architect

Before writing code, trace the systems the change touches. Start from how callers use the code. Sketch two structurally different designs with types, signatures, and module boundaries. For a large or contested design, use **arena** instead of sketching alone.

Choose the design that gives each piece of state one owner, provides one clear way to do each task, and requires callers to know the least. Give the chosen shape, the tradeoff that ruled out the alternative, and an observable check that would prove the design works.

If the user asks for a checkpoint or a design only, stop after presenting the design. Otherwise, proceed only when the task already authorizes implementation. Keep Pi's explicit confirmation gates for external or irreversible actions.

While implementing, revisit the design if the same workaround or boundary leak shows up in more than one place. Redesign the boundary instead of adding another exception.
