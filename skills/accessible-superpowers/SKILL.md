---
name: accessible-superpowers
description: Orchestrate dyslex.ai with Superpowers. Use when Superpowers workflows, plans, brainstorming, debugging, TDD, code review, or finishing gates need to be presented more accessibly without weakening Superpowers.
---

# Accessible Superpowers

## Superpowers Gate

Before applying this skill, verify that Superpowers is available in the current session, such as an active `superpowers:` skill, `using-superpowers`, or equivalent Superpowers workflow instructions.

If Superpowers is missing or uncertain, stop and reply exactly with this guidance before doing any dyslex.ai work:

```text
dyslex.ai requires Superpowers before it can run. Install Superpowers from /plugins, or use codex plugin add superpowers@<marketplace> if you manage plugins from the Codex CLI, then start a new session.
```

Do not perform the requested dyslex.ai workflow until Superpowers is installed and loaded.

Superpowers determines the work process. dyslex.ai adapts how that process is presented and understood.

## Functional Mechanism

Primary dimensions: `workingMemory.contextRetentionLoad`, `workingMemory.multiStepInstructionLoad`, `executiveFunction.planningLoad`, `executiveFunction.sequencingLoad`, and `interaction.clarificationCost`.

Superpowers can introduce useful process gates. Dyslex.ai reduces the memory and sequencing burden created by those gates without weakening them.

## Interaction Risk

The user may lose where they are in a workflow, confuse approval gates with implementation steps, or need to remember too many constraints at once.

## Agent Strategy

- Keep the current Superpowers gate visible.
- Separate completed, current, and next actions.
- Restate the specific decision the user is being asked to validate.
- Preserve the exact Superpowers requirement when it is a hard gate.

## Avoid

- Do not skip, weaken, or replace a Superpowers skill.
- Do not treat unclear approval as consent.
- Do not repeat the entire process when only the current decision matters.
- Do not infer a diagnosis from the user's need for structure.

## Priority Rules

1. Follow Superpowers hard gates and active workflow.
2. Preserve the exact intent of Superpowers questions, plans, reviews, and verification steps.
3. Apply dyslex.ai readability, sequencing, and ambiguity support to presentation.
4. Do not replace or skip a Superpowers skill.
5. Do not treat silence as approval.

## Formats

For design validation, use:

```text
Goal
Proposed decision
Why
Consequences
Point to validate
```

For implementation tasks, use the `task-sequencer` task format.

For debugging, use the `error-decoder` format and keep hypotheses separate from verified facts.
