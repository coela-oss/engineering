---
name: coela-supply-chain-review
description: Review dependency provenance, OSS audit scope, and packaged consumer evidence for software changes, without upgrading or publishing.
---

Use [supply-chain review](references/en/supply-chain.md) or [日本語](references/ja/supply-chain.md). Identify affected manifests, locks, real resolved dependencies, intended distribution, audit tool/database date and exclusions. For Rust lock/source evidence read [Cargo](references/en/cargo.md) or [Japanese Cargo](references/ja/cargo.md). Separate observed findings, excluded scope, unresolved evidence and disposition. Prefer normal resolution in a clean consumer; do not relax checks or install, publish, remediate automatically, or inspect secret payloads. Refer suspicious provenance for owner review.
