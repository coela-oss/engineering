# Engineering role Skills

Coela Engineering is one plugin with five focused roles. This is Coela's governance decision, not an upstream requirement for five Skills. Preserve the existing coela-design-review identity and its two canonical English references. No role grants publication, installation, deployment or service-configuration authority.

| Role / Skill | Decision owned | Required handoff | Boundary |
| --- | --- | --- | --- |
| Design / coela-design-review | Constraints, alternatives and architecture fit | Decision, assumptions, tradeoffs, unresolved risks and implementation acceptance | Does not implement or approve its own release |
| Implementation / coela-implementation-engineer | Smallest justified change under accepted constraints | Diff, affected modules, selected references, checks and residual uncertainty | Escalates changed design assumptions |
| Change review / coela-code-review | Correctness and failure behavior of the exact diff | Evidence-backed findings, severity and reproduction or explicit unknown | Does not equate tests with approval |
| Supply chain / coela-supply-chain-review | Dependency, provenance, license and exposure assessment | Exact dependency identities, evidence, exceptions and unresolved risk | Does not install, update or certify dependencies |
| Release readiness / coela-release-readiness | Whether required release evidence is complete | Separate gate results, blockers and proposed disposition | Does not publish, merge or deploy |

A person may fill several roles; record which role produced each output. Reuse existing assignments and handoffs rather than starting duplicate role workers. A management integrator accepts the combined evidence and resolves ownership conflicts; the five roles remain the task-facing Skills.

## Source and reference contract

Skill instructions and internal knowledge are English only with no language-prefix directories. Public articles may retain English and Japanese editions at their existing paths. The catalog remains their owner; generated full article references are not a second editable source. See [knowledge governance](knowledge-governance.md) for topic ownership, source claims and lifecycle rules.

Author shared topics once in integrations/plugin/knowledge. integrations/plugin/role-knowledge.json owns role-to-topic eligibility; technology-index.json and technology-selection.md own conditional implementation selection. Eligibility does not mean every eligible topic is read for every task. Select by the affected module, owning manifest and confirmed version evidence. Shared workflow and state-transition guidance applies independently. An unfamiliar technology requires an owner decision and evidence, not another role.

## Integration acceptance

The integrator fills the following table with exact source commits and result evidence from the already assigned workers. Pending rows block only the affected decision; this document does not assert those workers have finished.

| Handoff | Acceptance evidence | Refuse or hold when |
| --- | --- | --- |
| Design | Constraints, alternatives, decision and testable acceptance | Assumptions or required guidance unresolved |
| Implementation | Scoped diff, module/version selection, positive and exclusion cases, checks | Technology inferred only from a filename or unrelated module |
| Change review | Exact reviewed commit, findings tied to behavior, normal and failure cases | Review refers to an earlier diff or lacks evidence |
| Supply chain | Exact inputs, primary provenance/license evidence and risk disposition | Source identity, applicability or rights unknown |
| Release readiness | Independent content, artifact and client gates with explicit unknowns | Any required gate is missing or inherited from another gate |
| Management integration | One topic owner, no duplicate sources, sanitized evidence, all blocking findings disposed | Conflicting ownership, stale handoff or unreviewed exceptions |

Use the [governance decision cases](knowledge-governance.md#decision-cases) to review reproducibility, not document length. Record expected and observed decisions and discrepancies. Content evaluation, deterministic packaging/extracted-tree verification, actual client discovery and actual model task use are distinct receipts. Follow [plugin delivery](plugin-delivery.md); package success alone proves none of the later gates. Never ship local inventories, raw audits, credentials or environment-specific settings.
