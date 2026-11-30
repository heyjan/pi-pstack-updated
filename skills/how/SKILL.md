---
name: how
description: "Use for \"how does X work\", code walkthroughs before changing something, and placement / ownership / layering questions (\"where should this live\", \"which package owns this\", \"is this the right layer\"). Explains subsystem architecture, runtime flow, onboarding mental models. Use why for motivation."
---

# How

Explore the codebase to answer "how does X work?" questions.

If the scope is ambiguous, state your interpretation and explore. The user can redirect.

If explicitly asked to critique architecture, including legacy "How Critique mode" requests, explain first, then route the explanation and relevant files to `/skill:interrogate`.

## 1. Explain

Spawn one delegate with Pi's `subagent` tool and `agent: "poteto-agent"`. Omit `role` and `model` so it inherits the parent model. It explores and explains in one pass. Give it the user's question and this brief:

> TASK: This is a bounded read-only explanation task. Do not edit files, change external state, spawn subagents, or run nested playbook orchestration. You are writing an architectural explanation for a senior engineer. Explore the codebase and write an explanation that a senior engineer unfamiliar with this area could read and walk away with a solid mental model. They should understand the architecture well enough to start working in it confidently.

The brief is a process instruction, not a read-only sandbox.

## 2. Present

Present the delegate's output. Light edits for clarity or context from the conversation are fine. Do not substantially rewrite it.
