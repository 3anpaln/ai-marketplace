---
name: defensive-security
description: Review defensive controls around inputs and trust boundaries.
---

Identify the affected asset, entry point, trust boundary, and existing controls. If the boundary cannot be established from the supplied artifacts, record the missing context.

- Check validation, authorization at the protected operation, least privilege, and safe handling of sensitive fields and errors.
- Inspect dependency and configuration changes for unnecessary privileges or exposure.
- Recommend concrete remediation and benign verification such as denied-access or redaction tests.

Return prioritized defensive findings with evidence and a safe verification step. Apply fixes only when requested.

For example, for a request to access a record by ID, verify that an account lacking access receives the expected denial and that the response does not expose record details.
