# pnpm

Check the declared manager and owning lockfile. If dependency resolution is not part of the change, fail on unintended lock drift rather than rewriting the lock. For a deliberate dependency update inspect the exact diff and verify a packed consumer without local workspace overrides. Keep release publication separate.

## Scope, evidence and decisions

- General behavior: [pnpm 10 install](https://pnpm.io/10.x/cli/install) documents that `--frozen-lockfile` does not update the lock and fails when an update is needed; workspace install can cover multiple projects (checked 2026-12-08). This is resolution evidence, not package publication or consumer compatibility evidence.
- Local observation (2026-12-08): current manager declarations, including this Engineering baseline, specify pnpm 10.29.3, which has an [upstream release](https://github.com/pnpm/pnpm/releases/tag/v10.29.3). Effective executable, registry configuration and inspected-project frozen installs were not verified.
- Coela recommendation: record manager version, owner workspace/importer, matching lock, relevant overrides/patches and CI command. When resolution is unchanged, use frozen installation and reject unintended lock drift. For deliberate updates inspect exact changes and test a packed consumer without workspace overrides.
- Exception/stop: an intentional manager migration needs explicit lock-format and consumer evidence; do not silently regenerate locks. Missing declaration/lock or conflicting importers is unresolved. Installation scripts are executable inputs: review the repository's existing trust policy before running them; never weaken it to make installation pass.
- Fictional check: a frozen install fails after an unrelated code edit; investigate the mismatch rather than accepting a newly generated lock as a fix.
