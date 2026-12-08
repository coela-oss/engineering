# Runtime and state transitions

## Scope and sources

Apply to persistence, background work, retries, cancellation and replacement.
The procedures below are Coela recommendations. Local baseline inspection at
engineering commit `d02ba8c5c0a955d2957bef871af4a24ac7e43547`,
2026-12-08: `content/en/rust-resource-safety.md` requires typed failures,
bounded work, owned cleanup and incomplete evidence. This is guidance, not
proof of runtime behavior.

Primary sources checked 2026-12-08:

- [RFC 9110, June 2022, §9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2):
  HTTP idempotence concerns the intended server effect; it does not promise
  identical responses or exactly-once execution. Automatic retries of
  non-idempotent requests need knowledge of idempotent semantics or that the
  original was never applied. A client should not automatically retry a failed
  automatic retry. This is HTTP guidance, not a generic transaction protocol.
- [SCXML 1.0, W3C Recommendation 2015-09-01, §3.13](https://www.w3.org/TR/2015/REC-scxml-20150901/#SelectingTransitions):
  transition selection depends on active state, matching event and condition;
  conflicting transitions require resolution. These semantics apply to SCXML
  processors. Using explicit guards elsewhere is Coela's recommendation, not a
  claim that the application implements SCXML.

## State and ownership decisions

Record each transition as `from + event + guard → to + effects + recovery`.
Name the durable authority, revision check and owner of each effect. Distinguish
not-configured (no setup), empty (successful read with no records), corrupt
(invalid integrity/schema) and unavailable (cannot establish authoritative state).
Presentation maps these outcomes; it does not rewrite the authority.

Assign deadlines, output/byte limits, concurrency admission and cleanup to the
stage that owns the work. Test cancellation before and after admission. A timeout
or cancelled future does not prove a child or blocking side effect stopped.
Require bounded shutdown and completion evidence; unresolved effects remain unknown.

| Boundary | Coela decision and evidence | Exception or stop condition |
| --- | --- | --- |
| Write begins | Freeze operation identity, exact inputs and expected revision; persist intent where restart recovery needs it | If identity cannot survive restart, do not claim restart-safe deduplication |
| Acknowledgement is lost | Mark outcome unknown; query authoritative operation/result state before replay | Transport failure is not evidence of non-application |
| Result is found | Return the recorded result only if identity and inputs match; test response loss after commit | Same identity with different inputs is a conflict; never overwrite or silently mint a retry identity |
| Result is absent | Retry only when absence is conclusive under the owner's consistency/retention contract and replay is safe; bound attempts and elapsed time | An eventually consistent read, expired dedup record or unavailable owner cannot prove absence; stop automatic replay |
| Process restarts | Recover frozen intent and reconcile; test restart before effect, after effect and before acknowledgement | A local receipt alone cannot prove an external side effect; no exactly-once claim without an atomic protocol |
| Replacement is activated | Stage and verify a new generation, then perform the owner's guarded activation; test concurrent activation and crash recovery | Preserve last known good on failed verification. Atomic pointer replacement alone does not prove multi-file or power-loss durability |
| Old generation is retired | Wait for readers and rollback retention; verify recovery before destructive cleanup | Irreversible format/data changes require the architecture migration decision; stop if readers or authorization are unknown |

## Synthetic review examples

These are fictional decision exercises, not execution claims.

- Normal: operation K with input digest D commits revision 8, then its response is
  lost. Reconciliation returns K/D/revision 8. Return that result with no second
  effect. After a restart, recovering the same durable intent gives the same
  judgment. Required evidence is an injected response-loss trace and effect count.
- Reject: a caller retries K with digest E after a timeout. Return conflict before
  any effect; a new identity must represent a separately authorized operation.
- Unknown: a payment-like external operation times out and lookup is unavailable.
  Keep unknown and stop automatic replay; an empty local cache cannot establish
  external absence. Require provider reconciliation or owner-led recovery.
- Boundary: generation B fails integrity checks while A serves readers. Keep A
  active and report B corrupt. If activation succeeded but acknowledgement was
  lost, inspect the authoritative active revision before attempting activation
  again; do not assume A is still active.

Evaluate reproducibility by checking state, guard, effect count and recovery
evidence for each case. A document walkthrough does not replace fault injection,
platform durability checks or deployed acceptance; report those as unverified
until executed against the actual owner.
