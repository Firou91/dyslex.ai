# Accessibility Guidance

`dyslex.ai` follows a function-first cognitive accessibility model:

- preserve meaning and technical detail;
- reduce working-memory and sequencing load when the task requires many steps;
- reconstruct likely intent without penalizing spelling or expression form;
- clarify only ambiguity that materially changes the result;
- protect commands, paths, package names, identifiers, URLs, numbers, and versions;
- make dates, units, and calculations explicit when ambiguity matters;
- avoid relying only on color, bold, italics, emoji, layout, or font claims;
- never claim that one font, color, or layout works for everyone;
- never diagnose a user.

## Scientific Model

The current rationale is documented in [DYSLEX.AI — Scientific Interaction Model](../research/scientific-interaction-model.md).

Dyslex.ai maps:

```text
functional difficulty
  -> cognitive mechanism
  -> human-AI friction
  -> adaptation strategy
  -> concrete agent behavior
```

The model is evidence-aware, but Dyslex.ai remains an accessibility tool. It is not a medical, diagnostic, therapeutic, or educational-treatment system.

## Profiles

- `minimal`: light changes and only important ambiguity warnings.
- `balanced`: default, with readable chunks and useful headings.
- `guided`: smaller steps, more context, explicit checks.
- `custom`: user-controlled settings.

## Related W3C Areas

The design aligns with cognitive accessibility guidance and relevant WCAG 2.2 areas such as readable content, headings and labels, error identification, labels or instructions, and consistent help.
