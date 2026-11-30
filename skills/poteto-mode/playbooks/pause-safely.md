### Pause safely

**You own a clean stop. Leave a checkpoint a cold-start agent can resume.** On "keep going", "going to bed, keep going", or "don't stop", continue instead.

1. Stop at a safe boundary. Finish the current atomic step or back it out. Start nothing new. Cancel child work only through available controls; Pi has no child-message or hold API. If cancellation is unavailable, wait for the bounded call to return and reconcile its result before calling the pause complete.
2. Take no irreversible action to pause. An earlier PR or push does not authorize a new external write. Obtain explicit confirmation for any such action.
3. Make work durable. If commits are allowed, commit the scoped edits as one clear `wip:` commit. If the tree is broken, say so in the body. If commits are forbidden, preserve the files and record their paths without committing.
4. Write an off-context resume note with intent, progress, verification, current state, next steps, key files, and gotchas. For compaction, use a file such as `/tmp/<slug>-resume.md`. Link an existing **show-me-your-work** trail instead of duplicating it.

**Reply:** loop position, what is on disk versus still in context, paths, any commits and tree state, and the first resume action. This is a pause, not a final report.
