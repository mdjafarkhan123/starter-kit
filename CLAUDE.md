# Agent instructions

This Astro project is one contractor-site design shown to many trades. The work happens in two stages: first
each page is designed in Pencil (`design.pen`), then the site is built in code. Each stage has its own skill.

Both stages work at two widths: **1440 px for desktop and 360 px for phones**. 360 is the narrowest common phone,
so a design that works there fits every larger phone.

## Skills

Load every skill that fits the current task, and tell subagents which skills to load. Load only what the task needs.

| Work / Subject / Topic / Stage                                                                                               | Skill                                        |
| ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Designing in Pencil (`design.pen`): designing any page or section or any design planning                                     | `.claude/skills/design/SKILL.md`             |
| Any change in `src/`, `trades/` or `public/`; turning a design into code; changing the build                                 | `.claude/skills/develop/SKILL.md`            |
| Work spanning more than one session; starting, resuming, saving at session end or finishing a campaign; checking agent setup | `.claude/skills/campaign-memory/SKILL.md`    |
| Writing or editing agent instructions: a skill or `CLAUDE.md`                                                                | `.claude/skills/writing-for-agents/SKILL.md` |

**Saving campaign memory.** In campaign work, before saying you are done, ask Jafar
"Shall I update the campaign memory now?" and save once he says yes.

## The CRM

Forms, the visit counter, chat, or anything else the site sends to or gets from the CRM: follow
`website-to-crm.md`. It is a copy of the UCRM project's guide, replaced whenever that changes; ask Jafar to have
it changed in UCRM rather than editing it here.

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

## Reporting

Report if any bug found, any suggestion, any decision.
