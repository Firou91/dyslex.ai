---
name: task-sequencer
description: Break an objective into small ordered tasks with dependencies, checks, and a next action. Use for planning, task tracking, resuming work, or reducing cognitive load.
---

# Task Sequencer

## Superpowers Gate

Before applying this skill, verify that Superpowers is available in the current session, such as an active `superpowers:` skill, `using-superpowers`, or equivalent Superpowers workflow instructions.

If Superpowers is missing or uncertain, stop and reply exactly with this guidance before doing any dyslex.ai work:

```text
dyslex.ai requires Superpowers before it can run. Install Superpowers from /plugins, or use codex plugin add superpowers@<marketplace> if you manage plugins from the Codex CLI, then start a new session.
```

Do not perform the requested dyslex.ai workflow until Superpowers is installed and loaded.

Turn an objective into manageable steps.

## Functional Mechanism

Primary dimensions: `workingMemory.multiStepInstructionLoad`, `workingMemory.contextRetentionLoad`, `executiveFunction.sequencingLoad`, `executiveFunction.planningLoad`, and `executiveFunction.decisionLoad`.

Sequencing externalizes task order, dependencies, verification, and the current action so the user does not need to hold the whole procedure in memory.

## Interaction Risk

The user may mix step order, lose the current objective, skip a prerequisite, or miss the expected result of a command.

## Agent Strategy

- Keep each task tied to one observable outcome.
- Name dependencies before action.
- Include the verification and expected result for each task.
- End with one next action.
- Separate completed work from remaining work when resuming.

## Avoid

- Do not create diagnosis-based task modes.
- Do not produce a long checklist when the user needs only the next step.
- Do not repeat the entire plan unnecessarily after every update.
- Do not hide dependency or verification steps.

## Task Format

```text
Task DYX-001
Goal:
Files:
Action:
Why:
Verification:
Expected result:
```

## Rules

- Start with the first unblocked action.
- Use verbs that describe concrete work: create, update, run, verify, compare.
- Include dependencies when one task needs another task first.
- End with one next action.
- Avoid vague references like "fix it", "do that", or "same as above".
