# Source and evidence review

Map changes to responsibility: split by use case or contract, not arbitrary line count; extract reuse only when the invariant is shared. Count handwritten and generated source separately. An upstream exception requires an exact revision, license, checked snapshot and registered patches; a changed unregistered file remains in scope. Inspect the changed owner, consumer path and at least one negative case. Distinguish source inspection, CI, clean consumer install, browser/device acceptance and live deployment; a mock or git parity proves none of the later gates.
