# Architecture decisions

## Scope and evidence

Apply to changes in write ownership, package boundaries, public contracts or
persistent formats. These are Coela recommendations, not universal layering rules
or permission to migrate data. Local baseline inspection: engineering commit
`d02ba8c5c0a955d2957bef871af4a24ac7e43547`, checked 2026-12-08:
`content/en/principles.md` separates responsibilities and authority; it does not
prove that any consumer implements them. No product implementation is certified here.

Primary reference, checked 2026-12-08:
[Semantic Versioning 2.0.0, rules 1, 3–8](https://semver.org/spec/v2.0.0.html).
It governs declared public APIs of projects adopting SemVer. Incompatible changes
require a major increment for versions above zero; 0.y.z has no stability promise.
SemVer does not establish data migration safety or prescribe a dependency graph.

## Decision procedure

| Apply when | Coela judgment | Required evidence | Exception or stop condition |
| --- | --- | --- | --- |
| A component writes, revises or deletes state | Name one authoritative owner for each invariant, revision and lifecycle; adapters map policy without taking ownership | Trace an entry point through the contract to the writer, persisted revision and reader; identify concurrency control | Multiple writers need a documented serialization/conflict protocol; unknown owner blocks approval |
| A package boundary changes | Draw allowed compile-time and runtime edges; keep product policy outside reusable storage/contracts | Manifests, actual imports including generated types, interface definitions and one real consumer | A lower-level callback may invoke a higher-level implementation through an owned contract; runtime call direction alone is not an import violation |
| A cache or projection is introduced | Keep canonical state distinct; rebuild only from the named authority | Cache key/version, invalidation and rebuild paths; missing, stale and corrupt tests | Offline stale reads require an explicit freshness policy; never turn integrity failure into empty success or substitute unrelated data |
| API, errors, defaults or stored representation changes | Compare observable behavior and supported reader/writer versions before calling it compatible | Old consumer against new provider; new writer against supported old reader; upgrade and rollback fixtures | An optional field can break exhaustive consumers. Unknown consumers mean unknown compatibility, not a patch verdict |
| A change discards data or prevents rollback | Classify destructive separately from API versioning; require owner-authorized migration and recovery evidence | Affected records, backup/restore rehearsal, activation and rollback boundaries | A version bump grants no migration authority; stop before deletion if scope or recoverability is unknown |

The neutral example `app → contract → storage` describes allowed imports only
when this is the declared layering. Storage must not import app policy in that
design. Other designs, including dependency inversion, need their own explicit
graph and owner rationale. Do not extract an adapter merely because its mapping
resembles another integration; show that both own the same invariant first.

## Synthetic review examples

These are fictional decision exercises, not observed product behavior.

- Normal: a storage adapter implements the contract's revision-checked write;
  the app supplies presentation mappings. Import inspection finds no app types
  in storage, and a consumer rejects a stale revision. Accept the boundary within
  that tested scope; deployment and migration remain unverified.
- Reject: storage imports an app-specific deletion policy and two entry points
  independently increment the same revision. Identify the conflicting owners;
  require a contract and serialization evidence before approval.
- Unknown: a new optional enum case is called backward compatible, but an old
  reader fixture is absent. Withhold the compatibility judgment. For a documented
  closed set of consumers, rerun those consumers; for public unknown consumers,
  follow the declared compatibility policy and flag the remaining risk.
