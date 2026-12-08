# Technology selection

Use [technology-index.json](technology-index.json) as the selection table. Evaluate each affected module separately. Paths in patterns are relative to its owning manifest. A dot-prefixed single suffix means a file extension, a bare stem means a file name, and a slash-prefix followed by double asterisk means a module-relative subtree. Apply requires only when the owning manifest and selected version evidence establish the tool or framework: Nuxt package and lock, Cargo workspace and toolchain source, or pnpm package-manager declaration and associated lock. Missing or conflicting required evidence is unresolved; do not substitute another module's config. Language-neutral logic only uses the shared workflow. Read only the matching `<id>.md` for each selected ID. If a change affects both frontend and backend, repeat this for both; do not load the untouched side.

Cross-cutting implementation and state-transition guidance applies independently of technology. Add a new technology with one English reference, one selection-table entry, and positive and exclusion tests. Do not duplicate its instructions in role Skills.

## Evidence labels and reproducible decisions

Distinguish **upstream behavior** (primary URL, applicable version/condition and check date), **local observation** (configuration or executed check), **Coela recommendation/policy**, and **unverified**. A release page confirms existence, not local adoption. The version samples in these references were checked on 2026-12-08, are sanitized configuration observations, and are not an organization-wide approved-version matrix. Re-read the changed module's current configuration and lock before deciding.

Fictional decision checks (expected outcomes):

| Inputs | Decision and required evidence |
| --- | --- |
| Only `src/lib.rs`, confirmed Cargo owner | Select Rust/Cargo; do not load frontend references. |
| Separate backend Rust and frontend Nuxt config/lock changes | Evaluate owners separately; select Rust/Cargo for backend and TypeScript/Nuxt/pnpm for frontend only where patterns match and requirements are confirmed. A frontend lock cannot establish backend tool evidence. |
| `server/api/item.ts` and `package.json`, no framework or manager evidence | TypeScript selected; Nuxt/pnpm unresolved. Obtain owner package and lock rather than guessing from the path. |
| Only a Vue component, confirmed Vue but no Nuxt | Nuxt requirement remains unresolved; do not interpret Vue presence as Nuxt adoption. Record Vue scope and missing Nuxt evidence. |
| New fictional tool with one reference and rule | Extend the data/role routing and positive/exclusion tests; keep role Skill workflow unchanged. Stop if the reference is absent or the selection includes untouched modules. |

Evaluate reproducibility by comparing selected/unresolved IDs, evidence requested and stop decisions with these expected outcomes. Count of lines is not acceptance evidence. Selection code consumes confirmed requirement IDs: the caller must establish version evidence; routing tests alone do not validate manifests or compatibility. Keep these examples synthetic and never copy private paths, source documents or identities into references.
