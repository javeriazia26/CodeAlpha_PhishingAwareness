# Jirzo — Audit Logging Security Review

**Assessment type:** Focused application security review  
**Project:** Jirzo login anomaly detection system  
**Auditor:** Javeria Zia  
**Review scope:** Audit logging and Python dependency hygiene  
**Reference:** [Deployed security review](https://codereview-jirzdev.vercel.app/)  
**Related application:** [Jirzo](https://jirzo.vercel.app/)

---

## 1. Executive summary

This review examines the audit-logging path and dependency hygiene of Jirzo, a login anomaly detection application that combines deterministic security rules with a decision-tree model trained using the RBA login dataset.

The deployed review page reports **four findings: one medium-severity and three low-severity**. The most significant issue is that the audit logger reuses the application's database session. This can allow an audit-log write to commit or roll back work belonging to the caller, creating a risk to transaction integrity and audit reliability.

The review page also reports:
- Bandit found no high- or medium-severity issues in the scanned `app/` Python code; 55 low-severity test findings were reported separately.
- `pip-audit` flagged the installed `pip` 25.0.1 package and reported six advisories.
- Database inspection confirmed records for successful and failed login events.
- OTP rate limits, expiry, single-use checks, and repeated-failure lockout are listed as developer-reported controls, not independently verified in this review.

**Overall assessment:** The review identifies actionable hardening work in audit persistence, monitoring, timestamp consistency, and dependency maintenance. It is a focused review, not a full penetration test or a validation of the risk model's detection accuracy.

## 2. System context

Jirzo is described as a login anomaly detection agent using:
1. Deterministic security rules to identify suspicious login conditions.
2. A decision-tree model trained on the RBA login dataset.
3. Authentication and audit events to support review of login activity.

The deployed review page links to the main application at [jirzo.vercel.app](https://jirzo.vercel.app/).

## 3. Scope and boundaries

### In scope
- Audit-log model and persistence helper.
- Audit event write path.
- Client IP handling and recorded action names.
- Static analysis of Python files under `app/` using Bandit.
- Installed Python package advisories using `pip-audit`.
- Database inspection for successful and failed login records.

### Out of scope
- Risk-model classification accuracy, precision, recall, and false-positive rates.
- Full penetration testing of the deployed application.
- Independent verification of every authentication control.
- Infrastructure, hosting-provider, and cloud-account configuration review.

These boundaries matter: a clean result in one scan does not establish that the entire application is secure.

## 4. Methodology

| Activity | Review approach |
|---|---|
| Manual code review | Inspect audit model, logging helper, client IP handling, and action names |
| Bandit | Static analysis across Python files in `app/` |
| pip-audit | Check installed Python packages against known vulnerability advisories |
| Database inspection | Confirm successful and failed login records are present |

### Severity guide

- **High:** Direct route to account or data compromise.
- **Medium:** Can affect data integrity or audit reliability.
- **Low:** Limited impact or a security-hardening opportunity.

## 5. Findings overview

| ID | Finding | Severity | Status on review page |
|---|---|---:|---|
| JRZ-01 | Audit logger shares the application's database session | Medium | Fix recommended |
| JRZ-02 | Failed audit writes only reach server logs | Low | Fix recommended |
| JRZ-03 | Server local time and UTC are mixed | Low | Accepted risk |
| JRZ-04 | `pip` 25.0.1 has known advisories | Low | Upgrade recommended |

## 6. Detailed findings

### JRZ-01 — Shared database session

**Severity:** Medium  
**Location:** `audit_log_action`  
**Status:** Fix recommended

**Observation:** The audit logger reuses the application's database session.

**Risk:** An audit-log write may commit or roll back a caller's pending transaction. This couples audit persistence to unrelated application work and can create unexpected transaction outcomes.

**Recommendation:** Persist audit entries through an isolated database session, after the primary state transition has completed. Define and document the desired behavior if audit persistence fails.

Illustrative remediation pattern:

```python
with Session(db.engine) as log_session:
    log_session.add(entry)
    log_session.commit()
```

The exact implementation should match the application's SQLAlchemy configuration and transaction lifecycle. Add tests proving that an audit write cannot commit or roll back an unrelated caller transaction.

### JRZ-02 — Failed audit writes lack structured monitoring

**Severity:** Low  
**Status:** Fix recommended

**Observation:** Failed audit writes are reported to reach server logs only.

**Risk:** An authentication event or state change may succeed without a durable audit record. If these failures are not monitored, an operator may not know that the audit trail is incomplete.

**Recommendation:**
- Emit a structured error event when audit persistence fails.
- Include safe correlation metadata, such as an event identifier and operation name.
- Alert on repeated failures and monitor audit-write failure rates.
- Never include passwords, OTP values, reset URLs, or active session tokens in the alert.

The application should explicitly choose its failure policy. If availability requires the user-facing operation to continue, make the resulting audit gap visible to monitoring and operations.

### JRZ-03 — Mixed local and UTC time sources

**Severity:** Low  
**Status:** Accepted risk on the review page

**Observation:** Server-local time and UTC are mixed.

**Risk:** Event timelines may drift or be misordered across hosts and daylight-saving transitions. This makes incident reconstruction and cross-system correlation less reliable.

**Recommendation:**
- Store event timestamps in UTC.
- Use timezone-aware datetime values.
- Convert to the viewer's local timezone only when presenting events.
- Add tests for ordering and timezone conversion.

The deployed review page records this issue as an accepted risk. The recommendation remains a future consistency improvement unless the maintainer changes that decision.

### JRZ-04 — Outdated `pip` package

**Severity:** Low  
**Status:** Upgrade recommended

**Observation:** `pip-audit` flagged `pip` version 25.0.1 and the review page reports six advisories.

**Recommendation:** Upgrade the build environment's `pip` to the version specified by the current remediation guidance, then rerun `pip-audit` and retain the resulting scan output.

**Version note:** The deployed page recommends `pip` **26.2 or newer**. Confirm that this version is available and compatible in the target environment before applying the upgrade; do not treat the recommendation as proof that an upgrade has already occurred.

## 7. Existing controls and verification status

| Control | Evidence status shown on review page |
|---|---|
| Successful and failed login events recorded with user ID | Verified against database rows |
| OTP rate limits, expiry, and single-use checks | Reported by developer |
| Lockout after repeated failed login attempts | Reported by developer |

The distinction between verified and developer-reported controls should be maintained in future documentation. A control should only be marked independently verified when its behavior has been tested and evidence has been retained.

## 8. Logging and privacy recommendations

Audit logs are security-sensitive records. Apply the following safeguards:

- Never log passwords, OTP codes, password-reset URLs, or active session tokens.
- Treat usernames and IP addresses as personal data.
- Restrict audit-log access through role-based access control.
- Define retention and deletion periods.
- Standardize action names and event fields.
- Monitor failed audit writes.
- Re-run Bandit and `pip-audit` after relevant changes, preferably in CI.
- Protect log integrity and restrict direct modification or deletion.

## 9. Prioritized remediation plan

| Priority | Action | Completion evidence |
|---|---|---|
| 1 | Isolate audit-log database transactions | Automated test showing audit writes do not affect caller transactions |
| 2 | Add structured monitoring for audit-write failures | Test event plus alert/monitor evidence |
| 3 | Standardize timestamp storage on UTC | Schema/code change and timezone tests |
| 4 | Upgrade `pip` and rescan dependencies | Updated environment plus clean/current `pip-audit` report |
| 5 | Add security checks to CI | Reproducible Bandit and dependency-audit output |
| 6 | Document log access and retention | Approved access policy and retention configuration |

## 10. Data and interpretation notes

The deployed page explicitly states that the risk scores and login events shown in its UI are **synthetic fixture data** for demonstration. They are not production telemetry and must not be presented as measured model performance.

The page cites the RBA login dataset by Wiefling et al. under CC BY 4.0 as the model-training reference. This review does not assess the model's accuracy or generalization.

## 11. Conclusion

The review found that Jirzo has a useful foundation for recording authentication activity, but the audit trail needs stronger transaction isolation and operational monitoring. Timestamp consistency and dependency maintenance are also worthwhile hardening tasks.

The most important next step is to isolate audit persistence and prove the behavior with transaction-level tests. After remediation, rerun the relevant static and dependency scans, preserve the evidence, and update each finding's status based on verified results.

---

*Prepared from the findings and scope published on the deployed Jirzo security-review page. This document reflects that review snapshot and should be updated when code changes or new test evidence becomes available.*
