# Setup check

Run it when the project has no `Memory/` folder, or when Jafar asks to check the setup. For each item, look first
and add only what is missing; leave existing text as it is. When existing text contradicts an item, show Jafar
both and let him choose. `<skill>` stands for `.claude/skills/campaign-memory`.

1. **Git.** `git rev-parse --show-toplevel` prints the project folder; otherwise ask Jafar before
   `git init -b main`. `git config user.email` prints an author; otherwise ask Jafar which name and email to save
   under, and set them for this project. `git branch --show-current` prints `main`; a project with no saves yet
   renames its branch with `git branch -m main`, and one with saves asks Jafar.
2. **Instruction files.** `CLAUDE.md` (Claude) and `AGENTS.md` (Codex) exist in the project folder. Create a
   missing one with the project folder's name as its `#` heading.
3. **Campaigns rule.** Each instruction file tells agents when to load `campaign-memory`, as a rule or a skills
   table row; otherwise append [campaigns-rule.md](campaigns-rule.md).
4. **Save rule.** Each instruction file contains `Shall I update the campaign memory now?`; otherwise append
   [save-rule.md](save-rule.md).
5. **Claim rules.** Each instruction file contains `<skill>/scripts/agent-work.py`; otherwise append
   [working-together.md](working-together.md).
6. **Ignored folders.** `git check-ignore .agent-work/x .worktrees/x tmp/x` prints all three paths. For each one
   missing, add its line to `.gitignore`: `/.agent-work/` (the claim board), `/.worktrees/` (separate copies),
   `/tmp/` (scratch output).
7. **Claim board.** `python3 <skill>/scripts/agent-work.py list` runs without an error. Claim the check itself now:
   `claim standalone setup-check --owner <session-label> --mode write --area agent-setup`.
8. **Memory.** `Memory/INDEX.md` and `Memory/deferred/INDEX.md` exist; make a missing one from
   [INDEX.md](../templates/INDEX.md) or [deferred-INDEX.md](../templates/deferred-INDEX.md), without the sample
   row. Plans will live in `docs/plans/<feature>/`, shaped as [plan-files.md](../plan-files.md) says.
9. **Copy clean-up.** The project folder sits directly in `~/Projects/`, where Jafar's computer deletes finished
   copies every three days. Anywhere else, tell Jafar the project lacks that safety net.

**Done when** a second pass finds items 1–8 in place, one commit holds the changes (and `<skill>` itself when Git
did not have it yet), the claim is released, and Jafar has heard what was already there and what you added.
