# Publishing

Do not publish until the owner explicitly approves.

## Prerequisites

- Confirm GitHub repository URL.
- Confirm plugin name and marketplace namespace.
- Ensure the repository is public.

## Names

Plugin name:

```text
dyslex-ai
```

## Validation

```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm lint
pnpm skills:validate
pnpm plugin:validate
pnpm test
pnpm build
npm pack --dry-run
pnpm submission:zip
```

## npm

The npm package is no longer updated: its last version is 0.3.9. Users install from the OpenAI plugin directory or from this repository.

Version tags do not publish anything. The release workflow stays available for a manual run only, should npm be needed again.

## Plugin Publication

For Codex, publish or register the plugin through the configured plugin marketplace. The plugin artifact must include:

- `.codex-plugin/plugin.json`;
- `skills/`;
- host adapter plans;
- docs.

For other agents, use each agent's plugin marketplace or documented local plugin installation path. If no marketplace exists, ship a static adapter install plan and document the manual installation.

## Plugin Requirements

For plugin publication:

- `.codex-plugin/plugin.json` version must match `package.json.version`;
- plugin `skills` must point to `./skills/`;
- every adapter must be `plugin-first`;
- adapters should only describe plugin installation metadata.

## Failure Procedure

If a validation fails:

1. stop publication;
2. record the command, exit code, and output;
3. fix the issue in source;
4. rebuild the submission ZIP;
5. repeat the validation before publishing.

Superpowers remains external and is not bundled in the plugin.
