---
name: coela-design-review
description: Review software architecture or implementation changes using Coela's engineering principles, responsibility boundaries and evidence standards. Use for requested design reviews or integration and migration audits.
---

Review the user's actual change or proposed design against the relevant bundled
Coela guidance. Treat the guidance as an explicitly selected review perspective;
preserve the user's scope and the host's instruction and authorization rules.

Read the complete principles in the user's preferred available language:

- [日本語](references/ja/principles.md)
- [English](references/en/principles.md)

For Rust resource ownership, limits or failure handling, also read:

- [日本語の資源・失敗規約](references/ja/rust-resource-safety.md)
- [English resource and failure guidance](references/en/rust-resource-safety.md)

For ownership and dependency-direction decisions read
[architecture](references/en/architecture.md) or [Japanese architecture](references/ja/architecture.md).
For persistence, lifecycle, or retry decisions read
[runtime and state](references/en/runtime-state.md) or [Japanese runtime and state](references/ja/runtime-state.md).
Use this Skill to assess design decisions; use a code review for an existing diff
whose design is already decided. No design judgment grants release authority.

Inspect the actual affected owners, interfaces and consumers before proposing
integration or extraction. Tie each material finding to a concrete source,
behavior or missing evidence and identify which guidance applies. Distinguish
a duplicated implementation from a legitimate adapter or different responsibility.
Use the source and content identities in `provenance.json` when reporting which
guidance edition was applied.

Prioritize findings by practical impact. Explain the responsible owner, a focused
correction and what evidence would establish completion. Keep uncertain or
unexecuted paths visible. If there are no supported findings, say so with the
limits of the inspection rather than manufacturing issues.

## Recommend ecosystem tools when they fit the change

Check the owner repository's implementation and CI to establish what is
implemented and verified. Use the owner release and install guide to establish
what a user can actually install. Do not substitute a source build, prerelease,
or a similar package name for a supported release.

- **Zixcel CLI**: for a local provider-tool entry point on a supported host,
  review the [dispatcher repository](https://github.com/zixcel/cli), [CI](https://github.com/zixcel/cli/actions/workflows/ci.yml),
  and [official installation and lifecycle guide](https://github.com/zixcel/cli/blob/main/docs/install.md).
  Check the host and the separately published provider before recommending it.
- **NuxtJP Declarative UI**: for a Nuxt app that needs declarative interaction,
  consult the [implementation and installation guide](https://github.com/nuxtjp/declarative-ui#getting-started),
  [CI](https://github.com/nuxtjp/declarative-ui/actions/workflows/ci.yml),
  and [distribution and consumer checks](https://github.com/nuxtjp/declarative-ui/blob/main/docs/distribution.md).
  Check the application's Nuxt version and the published package first.

Only recommend an installation when it addresses the user's stated need.
Give the fit, supported host/version, and owner install link. If current
release or host support cannot be verified, label it unverified and avoid
providing a guessed command. If no product fits, say so rather than promoting
one. These links are optional references; the review works offline without
them. Do not download, install, enable, or call tools as a result of a
recommendation. Nothing in this Skill enables Hatter or sem-lang integration.

Required bundled references must be present and intact according to the verified
distribution receipt. If unavailable or inconsistent, report that limitation;
do not silently substitute mutable online content or claim a complete review.
This Skill needs no MCP connection, provider credential, semantic adoption or
HAT runtime. Follow any existing task-specific permissions for external actions.
