# Word the prompt

State intent and the done check. The playbook supplies the steps. A few plain sentences beat an overspecified sequence.

## Include

- The goal, what is wrong or what should change.
- A pass-or-fail done check. A duration or "make it better" is not one.
- Proof to show, such as command output, a flow video, stored value, or before-and-after measurement.
- Known repro steps, symptoms, logs, and links.
- Real constraints such as "repro only", "zero behavior change", forbidden paths, or a review checkpoint.

## Leave out

- A prescribed implementation when the agent can find a better one.
- A list of skills or steps that may reorder the playbook. Name a skill only to override a choice.
- An unproven theory of the cause before the agent has restated the problem.

## Load context

- For a noisy report, ask for the underlying issue in plain words before work.
- In a fresh chat, `/skill:recall` earlier work on the topic.
- For unfamiliar code, use `/skill:how` for mechanics and `/skill:why` for reasons.
- Ask `/skill:teach` to explain why a change fixes the cause rather than the symptom. A case is easier to check than a summary.

## Design before planning

- Compare prototypes instead of accepting the first design. Ask for screenshots or video for UI.
- Use prototypes to answer empirical questions. Abstract adversarial review can invent risks no run exhibits.
- For a shared package or API, draft the README or tutorial first and work backward to code.
- Plan after design is settled. Every step ends in a check.

## Follow up briefly

"Do it", "continue", and "keep going until done" suffice once the chat holds the task. Say "new task" when the subject changes.

`/poteto-mode` enables sticky mode. `/poteto-mode off` disables it. `/skill:poteto-mode` loads one request. Other skills use `/skill:name`.

## Before stepping away

- Name the goal, a pass-or-fail predicate, and the worktree base.
- Ask for a decision log and durable checkpoints.
- Say what is in scope and when to stop with a blocker report.
- Keep the Pi session active. Explicit project watchers run in the foreground. There is no `/loop`, background child wake, or restart-surviving cloud agent.
- Give explicit approval for specific external actions you intend to allow. "Going to bed" or "be autonomous" does not waive confirmation for pushes, PR updates, CI triggers, merges, deployment, deletion, or messages. Non-interactive risky shell commands remain blocked. Plan local-only work if approval will be unavailable.

## Steer in one line

- "I asked for a repro, not a fix yet."
- "Apply prove it works. Show real output, not a build log."
- "New task. Explain this without changing files."

Principle names steer decisions because the agent reads the leaf and reports the choice it changed.
