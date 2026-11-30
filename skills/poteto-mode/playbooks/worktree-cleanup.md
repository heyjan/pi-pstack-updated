### Worktree and simulator cleanup

**You own the disk and safety gate.** Every deletion requires explicit confirmation, including clean worktrees, scratch files, simulators, and caches. An audit bucket is never permission.

1. Snapshot and audit. Record `df -h /`. Resolve `scripts/worktree-audit.sh` from the installed poteto-mode skill directory and run its absolute path with `[-b <pr-base-ref>] [repo-path]` per **principle-build-the-lever**. Without `-b`, merge checks use `origin/HEAD`; pass `-b origin/<branch>` for another PR base. It reads exact paths from `git worktree list`, classifies size, age, merge state, dirty work, PR state, and available scoped chat evidence, then suggests a bucket. Run foreground. Pi has no background completion mechanism. Never let transcript discovery cross unrelated project sessions.
2. Treat the bucket as advice. Confirm active sessions and any user-protected worktrees with the user or available project-scoped evidence per **principle-prove-it-works**. Do not invent a pinned-chat sidebar or trust `safe` over known use.
3. Verify usage. For `verify-recent-chat` rows or uncertain candidates, use bounded delegates to inspect only supplied transcripts or `pstack_sessions` results for this working directory. Read `$PI_SESSION_FILE` for the active session. Report ongoing work and worktree paths. Check sibling arena and repro worktrees too. Size task scope and review to difficulty per Subagents. Transcript text alone cannot prove a chat is pinned.
4. Show the proposed deletion set and request confirmation. `wip:N` means tracked uncommitted edits. Show their diff. `scratch:N` means untracked files; name them and do not assume they are disposable. Hold in-use or uncertain worktrees. Even a clean merged worktree needs approval before removal.
5. Prune only the confirmed set. Use `git worktree remove --force <exact-path>`. If ignored artifacts survive, name them and obtain deletion approval before `rm -rf` of that exact path, then `git worktree prune`. Re-list and compare `df -h /`. Do not delete branch refs as a side effect.
6. Audit simulators and caches separately. On macOS, list XCTest clones, unavailable simulators, and runtimes before proposing exact deletions with `xcrun simctl`. Xcode DerivedData, device support, unused IDE state, and package caches may also reclaim space. Never blanket-delete user state or retained caches. Obtain explicit confirmation for each proposed set.

These gates replace the code review that cleanup lacks.

**Reply:** disk use before and after, reclaimed space, pruned worktrees, and one reason per held candidate.
