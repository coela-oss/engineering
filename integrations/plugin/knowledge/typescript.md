# TypeScript

Find the affected tsconfig and package boundary. Validate external input before narrowing it; do not make an unchecked cast the contract. Use the existing typecheck and test target, then validate emitted types from a fresh consumer if changing a published interface.

## Scope, evidence and decisions

- General rule: compiler options and module resolution belong to the consuming project. [TypeScript 5.9 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-9.html) describe 5.9 behavior, not a compatibility promise for another major (checked 2026-12-08).
- Local observation (2026-12-08): current manifests include 5.9.3 and 7.0.2; this Engineering baseline declares 5.9.3. [Upstream 7.0.2](https://github.com/microsoft/TypeScript/releases/tag/v7.0.2) exists. Lock resolution, effective compiler and cross-major compatibility of the inspected projects remain unverified.
- Coela recommendation: record package/lock compiler version, effective tsconfig including extends/references, module resolution and emitted declaration contract. Validate external input at runtime before narrowing; assertions alone provide no runtime evidence. Run the owner typecheck and behavior tests, then a fresh packed consumer for public type changes.
- Exception/stop: retain a different compiler only with its own owner checks and consumer evidence. Conflicting compiler/lock evidence or missing tsconfig is unresolved; do not copy another module's settings or mask failures with unchecked casts.
- Fictional check: a library passes 7.0.2 while its supported consumer uses 5.9.3; decline compatibility acceptance until the packed declarations pass the consumer's compiler and resolution mode.
