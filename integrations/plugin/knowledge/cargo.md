# Cargo

Use the owner workspace, declared toolchain and matching Cargo.lock. Check normal locked resolution before any update; for source admission reconcile metadata to lock and registry identity. Select test/check/features according to the owner's CI. For expensive tests isolate target storage; do not weaken required gates when resources run out.

## Scope, evidence and decisions

- General behavior: [cargo check](https://doc.rust-lang.org/cargo/commands/cargo-check.html) selects packages from the manifest/default members; it omits final code generation and cannot replace all build/test evidence. `--locked` rejects required lock changes; it does not prove dependency provenance (Cargo reference checked 2026-12-08; confirm flags with the selected Cargo).
- Local observation (2026-12-08): toolchain configuration pins Rust 1.97.1; the Cargo executable/version and actual lock resolution were not executed in the inspected projects. Do not infer the executing Cargo from a file alone.
- Coela recommendation: record `cargo --version`, manifest/workspace, lock digest, source configuration, selected packages, features and target. Check locked resolution before any intentional update; reconcile declared sources, metadata and lock identities. Use CI's actual matrix rather than assuming default features cover all callers.
- Exception/stop: deliberate lock updates require review of exact source/version changes and affected consumers. A registry/source mismatch, unavailable owner config or exhausted build resources blocks the affected acceptance tier; isolate target output and report what was skipped.
- Fictional check: a declared registry dependency whose lock/metadata points elsewhere is rejected pending provenance reconciliation even if `cargo check --locked` succeeds.
