---
name: campaign-memory
description: Guide multi-session work from planning through design, building, verification, and handover. Use to start, resume, save at session end, pause, defer, or finish a campaign, when Jafar says to read Memory and continue, or to check a project's agent setup. Clear single-session tasks take the short path.
---

# Campaign Memory

A **campaign** is work too big for one session. Its plan holds what Jafar agreed, opening with a short **core**
every agent reads. `Memory/` holds where the work stands, so a fresh agent can continue without the old chat.

## Start or resume

1. Read `Memory/INDEX.md` and the claim board (`list`). With no `Memory/` folder, or when asked to check the
   setup, read [setup/checklist.md](setup/checklist.md). A small, clear task needs no campaign: just finish
   it.
2. Pick the campaign Jafar named, or the one covering his goal. If he names none, take the only campaign with
   unclaimed work that can move now; if several can, ask which, naming those waiting on him. Never pick by file
   order, recent changes, or another chat.
3. New campaign: read [planning.md](planning.md). Otherwise read its `NOW.md`, the plan's core it points to, and
   the note or roadmap line of the part to work on. With no part named, take a started, unclaimed part that waits
   on nothing, then the next part in `NOW.md`, then any ready part that touches no claimed code or service. If
   nothing can move, say what it waits for.
4. Claim the part before changing files or outside services. Take over only the unfinished files the part's note
   names. Then read the plan topics and sources the part names, and nothing more.
5. Check the saved position against the real code, approvals and the result of any outside action; settle a
   contradiction from the evidence. Before acting, know the goal, agreed behaviour, stage, what is done, blockers,
   next step and done-check. When a result is unknown, or a fix would change agreed behaviour, ask Jafar, and keep
   doing work that does not depend on it.

## Saving Memory

Save `Memory/` once, at the end of the session, after asking Jafar.

- When you finish the session's assigned task, when Jafar asks to pause or stop, or when told to continue in a new
  session, ask Jafar: "Shall I update the campaign memory now?" On "not yet", carry on and ask again at the next
  stop.
- On yes, save as [handover.md](handover.md) says. Work after a save makes Memory stale: ask again before stopping.
- Code commits go ahead as usual; `Memory/` changes wait for the save. Other guides say what goes into Memory; this
  section says when.

## Choose the next action

Do what is missing, not every step every time. Starting a campaign gives permission to choose skills, not to make
product decisions or act outside the project.

- Facts or how mature products do it → `proven-development`; `research` for large reading.
- Product choices → `grilling`; add `grill-with-docs` when names or lasting decisions need recording.
- Planning, writing the plan, or cutting it into parts → [planning.md](planning.md).
- A screen or interaction to agree, building, or proving → [delivery.md](delivery.md) and the project's skills.
- An outside action that would cause harm if done twice → [handover.md](handover.md) first.

Reuse settled research, plans and designs.

## Where a new decision goes

For each new decision, ask: would a later agent go wrong, or ask again, without knowing this?

- **Yes, about what users see or do:** the plan topic it belongs to. A real choice goes to Jafar first, and his
  answer also goes into the meeting notes. The core changes only with his yes.
- **Yes, about how it is built:** a decision record in `docs/adr/` when it is hard to undo or would surprise a
  later reader (format in `domain-modeling`); otherwise the code shows it. Decide these yourself.
- **No:** the part's note.

## Where things live

```text
docs/plans/<feature>/   plan.md (core, then topics), topic files, meeting-notes.md
Memory/INDEX.md         one row per campaign
Memory/campaigns/<campaign>/
  NOW.md                goal, pointer to the core, stage, current and next part, blockers
  ROADMAP.md            parts: topics read, waits, done-check, state (stages/ when it grows)
  parts/<part>.md       unfinished work, what to read, the exact next step
Memory/deferred/        postponed work: INDEX.md and one note per task
```

Read [plan-files.md](plan-files.md) before writing or changing a plan. Make each file from its
[template](templates/). Each fact lives in one place; other files link to it, and to proof instead of copying logs.

Word limits: `NOW.md` 200 · roadmap and stage file 800 · part note 500 · deferred note 150 · index row 50 · plan
files as in [plan-files.md](plan-files.md) · this skill's `SKILL.md` 800 and other guides 700. Before each
commit, run `python3 .claude/skills/campaign-memory/scripts/check_memory.py` (`--all` checks every file).
