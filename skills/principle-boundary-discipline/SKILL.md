---
name: principle-boundary-discipline
description: "Apply when wiring validation, error handling, or framework adapters. Concentrate guards at system boundaries (CLI, config, network, external APIs); trust internal types and keep business logic in pure functions."
disable-model-invocation: true
---

# Boundary Discipline

Validate once where data crosses a system boundary, such as a CLI, config file, network, or external API. Handle errors there and narrow raw data into domain types. Keep transport and framework types out of the domain's public interface. Trust internal types without repeated validation or redundant null checks. Put business logic in pure functions and keep the code that calls them thin.

Ask two questions. Is the data crossing a boundary? If not, the validation is redundant. Can the shell call a pure function instead? If so, extract it.
