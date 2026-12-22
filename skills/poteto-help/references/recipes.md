# Prompts worth copying

Replace placeholders with real paths and done checks. `/poteto-mode` is the sticky Pi extension. Other skills use `/skill:name`. PR writes, pushes, CI triggers, merges, deployment, and deletion require explicit confirmation even during autonomous work.

## Understand

- `/poteto-mode read <thread>. restate the underlying issue in plain english before work.`
- `/poteto-mode investigate <symptom>. show what we know, the evidence, and best hypotheses. don't change code.`
- `/skill:how explain <subsystem>.`
- `/skill:why find why <regression> happened.`
- `/skill:recall my work on <topic> from last week, then read <issue>.`
- `/skill:teach explain why this fixes the cause rather than the symptom and what it trades off.`
- `/poteto-mode take over this branch. read the decision log and continue pending work without redoing finished work.`
- `/skill:sharpen <the prompt you're about to send>`
- `/skill:reframe <what you're building, in your own words>`

`in-your-own-words` is upstream-only, not an installed Pi command. Use the plain-word prompt above or read its public reference from the help map.

## Build

- `/poteto-mode <symptom>. reproduce first, then fix and verify on the same surface.`
- `/poteto-mode reproduce <bug> with the project's verify-<app> skill. if present on trunk, fix and record proof.`
- `/poteto-mode reproduce <bug>. use tdd if a cheap local test path exists. fix and rerun.`
- `/poteto-mode add <behavior>. <current output> must stay byte-identical. verify both.`
- `/poteto-mode move <code> into one module with zero behavior change. record current output and prove equivalence.`
- `/poteto-mode <operation> takes <time> on <fixture>. trace and fix the measured cause. vet and show before and after.`

## Design and plan

- `/poteto-mode prototype a few options for <feature>. capture screenshots or video to compare.`
- `/poteto-mode design <feature> with an architect checkpoint. answer empirical questions with prototypes. let me review before code.`
- `/poteto-mode write a tutorial for <new package> first, then explain why it beats the current one.`
- `/skill:arena give a second opinion on this brief and approach.`
- `/poteto-mode turn this design into small verifiable PRs. write the plan and stop before implementation.`
- `/poteto-mode plan the migration from <library> to <target>. preserve original behavior exactly, including bugs.`

## Review and ship

- `/skill:interrogate review the whole branch skeptically. no edits or nitpicks without a real regression.`
- `/skill:no-prose audit <dir or repo>. show which rules we can enforce with checks and which prose needs a blinded comparison.`
- `/skill:swarm check each package under <dir> with its check script. separate local worktrees and one report.`
- `/poteto-mode prepare a PR with small ordered commits and evidence. ask before external writes.`
- `/poteto-mode babysit PR <number> to merge-ready. ask before pushes, thread replies, or CI triggers.`
- `/poteto-mode check on PR <number>. anything outstanding? status only.`
- `/poteto-mode verify and land the stack. preserve every approval gate.`

## Away and back

- `/poteto-mode work locally on <goal> in a fresh worktree off <base>. done means <checks>. keep a decision log. no pushes, PR writes, CI triggers, merges, or deletion while i'm away. stop and document a genuine blocker.` Keep the session active; there is no built-in background wake loop.
- `/skill:show-me-your-work catch me up on the run.` Read its Attention section first.
- `/skill:ketchup catch me up since my last message and list every decision waiting on me.`
- `/poteto-mode plan full autopilot for this independent queue. state the protocol and wait for my go.`
- `/poteto-mode autopilot these changes, but don't merge. i'll land them. ask before external writes.`
- `/skill:reflect capture lessons that change a future decision.` Approve only useful edits.
- `/skill:bro` restates the last reply in plain words.
