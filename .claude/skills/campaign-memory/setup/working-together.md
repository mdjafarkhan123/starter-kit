## Working together

Several agents work in the main project folder, on `main`, at the same time. Claims keep them apart; manage
them with `python3 .claude/skills/campaign-memory/scripts/agent-work.py <command>`:

1. Before changing files, run `list` and pick a task nobody has claimed.
2. Claim it: `claim <campaign-or-standalone> <task-id> --owner <session-label> --mode write --area <area>`
   (`--mode read` for research). `--area` names everything the task changes that another task could also
   change: a feature, a shared component, the database or migrations, an outside service. Repeat `--area` for
   each.
3. A refused claim means another agent holds that task or area: pick another task. When Jafar asked you to
   continue that exact task, its old session has ended: release that claim and claim the task yourself.
4. Commit only the files you changed, staged by name at commit time. Unsaved files you did not make belong to
   other agents.
5. When the task is finished and committed, run `release <id>`.

When another agent's claim covers files you must change, or your change would leave the app broken while half
done, work in a separate copy as `.claude/skills/campaign-memory/copies.md` says.
