# Rust

Use ownership and typed failure to keep resource and state boundaries explicit. Derive workspace membership from the owning manifest, not the global folder. Use the declared Rust edition and toolchain; do not infer a supported version from the installed compiler. Keep unsafe code out unless the task and owner justify it with an explicit invariant and verification.

## Scope, evidence and decisions

- Apply to the owning Rust package/workspace. General rule: edition and minimum supported compiler are separate constraints. Rust 2024 first shipped in 1.85.0 ([edition guide](https://doc.rust-lang.org/edition-guide/rust-2024/index.html), checked 2026-12-08).
- Local observation (2026-12-08): current configuration declared edition 2024, minimum versions 1.91 or 1.97, and a shared toolchain 1.97.1. The [1.97.1 upstream release](https://github.com/rust-lang/rust/releases/tag/1.97.1) exists. A shared pin does not prove every package inherits it; installed compiler, minimum-version builds and target support were not verified.
- Coela recommendation: record owning manifest, inherited workspace fields, effective toolchain, targets and feature set. Keep ownership and typed failure explicit; justify each unsafe invariant and its verification. Run owner checks and callers, including the minimum compiler when compatibility is claimed.
- Exception/stop: a required newer compiler needs an explicit compatibility decision and caller evidence. Missing inheritance or incompatible pins means unresolved, not permission to upgrade globally.
- Fictional check: edition 2024 plus minimum 1.91 and a passing 1.97.1 build establishes current-build evidence only; decline a minimum-version claim until the 1.91 check passes.
