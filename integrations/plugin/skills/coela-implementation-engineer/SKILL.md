---
name: coela-implementation-engineer
description: Implement an approved software change and hand off reproducible checks. Select technical guidance by affected module, not by all technologies present.
---

1. Identify intended behavior, exclusions, entrypoint and the nearest owning manifest for each changed file. Map each affected caller before widening scope.
2. Read [technology selection](references/technology-selection.md). Confirm framework/package-manager use and version from owning manifests and locks. Load only the resulting references in the user's language. Mark missing or conflicting evidence; do not guess compatibility.
3. Read [implementation gates](references/en/ci-and-migration.md) or [日本語](references/ja/ci-and-migration.md). For process or state transitions use [runtime state](references/en/runtime-state.md) or [Japanese runtime state](references/ja/runtime-state.md). Patch the smallest coherent boundary; avoid unrelated snapshots or dependency churn.
4. Hand off affected owner and interfaces, what changed and did not change, exact validation scope/results, and unverified production or device concerns. Do not claim external deployment or publish by using this Skill.
