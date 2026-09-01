# Architecture

## Fundamental Rule

Superpowers determines the process of work.

`dyslex.ai` adapts the interaction around that process.

`dyslex.ai` must not bypass Superpowers brainstorming, planning, test-driven development, debugging, code review, or verification gates.

## Cognitive Model

The project now separates scientific rationale from behavior:

```text
scientific knowledge
  -> functional model
  -> interaction risk
  -> adaptation strategy
  -> skill behavior
```

The model is function-first. It must not create diagnosis modes or infer a disorder from user wording. Functional dimensions default to `unknown` and can only guide the current interaction or explicit user preferences.

## Components

- `.codex-plugin/plugin.json`: Codex plugin manifest for the skills bundle.
- `skills`: native Agent Skills collection and primary integration surface.
- `skills/_shared`: internal references for scientific boundaries, functional dimensions, and evidence language.
- `adapters`: thin host-specific plugin installation manifests.
- `src/cognitive`: evidence registry, functional dimensions, and traceable adaptation rules.
- `src/profiles`: local accessibility profiles and config precedence.
- `src/readability`: local transformations, ambiguity checks, terminal summaries, diff summaries, and technical-token protection.
- `src/dependency`: blocking Superpowers resolver.
- `src/hosts`: host detection and compatibility catalog.
- `src/cli`: diagnostics, dependency checks, profile config, and install-plan generation.

## Usage Gate

`resolveSuperpowersDependency()` protects plugin installation planning and CLI diagnostics.

If dependency validation fails:

- install planning returns a blocked result;
- diagnostics explain what dependency is missing;
- no automatic Superpowers download occurs.

The skills also contain a Superpowers gate. When Superpowers is not installed or loaded, the agent must stop and ask the user to install Superpowers before applying `dyslex.ai`.

## Dependency Validation

A directory named `superpowers` is not enough.

Validation requires:

- resolvable real path;
- directory, not file;
- `skills/using-superpowers/SKILL.md`;
- package or plugin metadata;
- valid semver version;
- version compatible with `>=4.0.0 <7.0.0`.

## Data Flow

User text, terminal output, diffs, and code are treated as untrusted data. The readability and cognitive helpers analyze and transform text locally. They do not execute supplied content.

## Evidence Boundaries

Evidence can justify a functional mechanism or interaction risk, but it does not justify diagnosing the user. If a behavior is not supported by evidence, it must be marked as a hypothesis or preference rather than a mandatory Dyslex.ai rule.
