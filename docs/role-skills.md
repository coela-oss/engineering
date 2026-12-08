# Engineering role Skills / 役割別 Skill

One plugin exposes design review, implementation, change review, supply-chain review and release-readiness evaluation. Keep design decisions, implementation handoff, review findings and promotion evidence as separate outputs. Roles may be performed by the same person, but no Skill grants publication or deployment authority.

The existing design-review name and its four canonical references are preserved. Each additional role declares the reference topics it uses in `integrations/plugin/role-knowledge.json`. New reference bytes are authored once under `integrations/plugin/knowledge/{en,ja}` and copied into the relevant Skill during deterministic packaging. Implementation selects conditional references by affected module and confirmed tool evidence; adding a technology does not require a new role. There are no hooks or MCP servers.

Before release: run repository checks, compare independent package bytes, verify the extracted tree, check actual client discovery separately and only then evaluate task use on fictional examples. Never ship local inventories, raw audit outputs or environment-specific settings.
