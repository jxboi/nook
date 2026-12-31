# Agent workflow

The same Builder → Verifier → Judge sequence is used by both harnesses. Use fresh independent context for each role; send the feature contract and exact revision, not the builder's verdict.

| Role | Codex | Claude Code |
|---|---|---|
| Default main | GPT-6.2 Sol (Medium) | Opus 5.6 (Medium) |
| Substantial UX/design/architecture | GPT-6.3 Astra (Medium) | Opus 5.6 (Medium) |
| Builder | GPT-6.2 Sol (Medium) | Opus 5.6 (Medium) |
| Verifier | GPT-6.2 Sol (Medium) | Opus 5.6 (Medium) |
| Judge | GPT-6.3 Astra (Medium) | Opus 5.6 (Medium) |
| Read-only scout/test-runner | GPT-6.2 Sol (Medium) | Sonnet 5.6 (Medium) |

Claude's main implementation stays on Opus. Sonnet gets straightforward read-only delegated work; not architecture, main implementation or taste judgments. Use named roles; don't recursively spawn the coordinator. Routing is instruction-based, not an automatic guarantee. Verify actual model before reporting. If unavailable, report the blocker rather than substituting silently.

## Change models later

Codex: `.codex/config.toml` for the default, `.codex/agents/*.toml` for role models/effort.
Claude Code: `.claude/settings.json` for the default, `.claude/agents/*.md` frontmatter for each role. If CLI overrides project settings, remove the override or start with the explicit project model. Restart a fresh session after edits and inspect the resolved model and effort.

No real model calls are required just to configure these files; test dispatch in a bounded session when desired. Configs are project-scoped.
