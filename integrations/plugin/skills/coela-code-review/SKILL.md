---
name: coela-code-review
description: Review an actual change or diff for correctness, regressions, test gaps and evidence. Do not use to choose an architecture without a change.
---

Read [evidence review](references/en/review-evidence.md) or [日本語](references/ja/review-evidence.md). Follow an actual input through the changed contract and an affected consumer; `grep` findings alone do not establish runtime defects. If state or async behavior changes, read [runtime state](references/en/runtime-state.md) or [Japanese runtime state](references/ja/runtime-state.md). For findings give impact, location, evidence, and a focused corrective test. Distinguish required fixes, optional improvements, and checks not run. If there are no supported findings, say so. Do not edit the reviewed change or approve it merely by invoking this Skill.
