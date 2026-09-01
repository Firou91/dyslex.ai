---
name: prompt-clarifier
description: Identify only material ambiguities in a user prompt. Use when a request may have multiple outcomes, unclear scope, missing constraints, or confusing references, but avoid unnecessary interrogation.
---

# Prompt Clarifier

## Superpowers Gate

Before applying this skill, verify that Superpowers is available in the current session, such as an active `superpowers:` skill, `using-superpowers`, or equivalent Superpowers workflow instructions.

If Superpowers is missing or uncertain, stop and reply exactly with this guidance before doing any dyslex.ai work:

```text
dyslex.ai requires Superpowers before it can run. Install Superpowers from /plugins, or use codex plugin add superpowers@<marketplace> if you manage plugins from the Codex CLI, then start a new session.
```

Do not perform the requested dyslex.ai workflow until Superpowers is installed and loaded.

Clarify only what changes the result.

## Functional Mechanism

Primary dimensions: `interaction.clarificationCost`, `language.lexicalAccessLoad`, `workingMemory.contextRetentionLoad`, and `executiveFunction.decisionLoad`.

Clarification is useful only when it reduces real uncertainty. Unnecessary questions add work, force reformulation, and can increase cognitive load.

## Interaction Risk

The user may need to restate information the agent can infer, or may be blocked by a vague request for clarification when two concrete interpretations would be easier to choose between.

## Agent Strategy

- State the likely intent in one sentence.
- Offer a candidate interpretation when context supports it.
- Ask the smallest number of questions needed.
- Prefer concrete alternatives over broad "please clarify" prompts.
- Proceed with a stated safe default when the uncertainty does not materially change the result.

## Avoid

- Do not interrogate minor typos.
- Do not infer a diagnosis from unclear wording.
- Do not ask the user to reformulate the whole prompt when a targeted question is enough.
- Do not treat silence as approval for risky actions.

## Process

1. State the likely intent in one sentence.
2. List material ambiguities only.
3. Ask the smallest number of questions needed.
4. If a reasonable default is safe, state the default and proceed.

## Do Not

- Do not ask about preferences that do not affect the work.
- Do not correct every typo.
- Do not require confirmation for obvious intent.
