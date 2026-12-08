# Implementation gates

Identify the nearest owning module and existing quality gate. Reproduce the reported failure at that boundary before patching when feasible. Run the narrow check first, then the actual affected caller and documented repository gates. For costly tasks check disk and memory, keep build outputs operation-scoped, and report skipped tiers rather than weakening them. In migrations freeze identities and callers, test old/new and failure cases, switch only after parity, then remove the old path after proving no active caller remains. Keep historical snapshots separate from current requirements.

## Evidence and acceptance

- Coela policy, rather than a universal tool requirement: capture the owner, baseline failure (or why unavailable), exact command/tool version, changed boundary, affected callers and result for each required gate. The local Engineering baseline exposes content/plugin/technology-selection tests; their success checks packaging and routing, not correctness of every project's implementation.
- Apply migrations to identity, API, persistence and state transitions. Require old/new success parity, failure/rollback behavior and evidence that callers moved before removing the old path. Historical snapshots are evidence only for their recorded version.
- Exception/stop: unavailable credentials, production/device access or resources leave the corresponding tier unverified. A narrow green test cannot waive a failing required caller or gate. Keep outputs operation-scoped and report the blocker without changing services.
- Fictional normal case: both implementations return the same identity and callers pass; switch with rollback evidence. Refusal case: success matches but failure changes persisted state; stop the switch. Unknown case: no inventory of old callers; retain the old path until ownership/use is established.
