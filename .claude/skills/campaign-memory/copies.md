# Separate copies

A separate copy of the project is a Git worktree on its own branch. Make one only in the two cases "Working
together" names, after telling Jafar in one line why. From the main folder:

```bash
git worktree add .worktrees/<name> -b <branch> main
ln -s "$PWD/node_modules" .worktrees/<name>/node_modules
```

Link every other `node_modules` folder the work needs the same way, such as `phone-app/node_modules`. The links
borrow main's libraries instead of copying them, so the copy holds only the project's own files. Work that adds or
changes a library skips the links and runs `npm ci` in the copy, so the main folder's libraries stay as they are.
Claim the task from inside the copy (release any claim you made for it in the main folder first).

- Resuming a copy: update it from main first.
- Merging: from the main folder, claim `--area main-integration` (one merge at a time). Update the branch from
  main, keep both sides of any Memory-note conflict, run the checks the combined change needs, then merge.
- Merged: in the same session, delete the copy (`git worktree remove .worktrees/<name>`) and its branch
  (`git branch -d <branch>`), then release both claims.
- Merge failed: keep the copy and tell Jafar what remains.
