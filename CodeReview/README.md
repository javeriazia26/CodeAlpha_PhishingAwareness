# Jirzo — Audit Logging Security Review

A focused security review of the audit-logging and dependency-hygiene areas of **Jirzo**, a login anomaly detection application combining deterministic security rules with a decision-tree model trained on the RBA login dataset.

**Auditor:** Javeria Zia  
**Review page:** https://codereview-jirzdev.vercel.app/  
**Application:** https://jirzo.vercel.app/

## Review snapshot

| Metric | Result |
|---|---:|
| Findings | 4 |
| Medium | 1 |
| Low | 3 |
| Bandit high/medium findings in `app/` | 0 |
| Bandit low findings in tests | 55 |
| `pip-audit` flagged package | `pip` 25.0.1 |

## Key findings

| ID | Finding | Severity | Recommended action |
|---|---|---|---|
| JRZ-01 | Audit logger shares the application's database session | Medium | Isolate audit persistence in its own session |
| JRZ-02 | Failed audit writes only reach server logs | Low | Emit structured monitoring events and alerts |
| JRZ-03 | Local time and UTC are mixed | Low | Store timestamps in UTC |
| JRZ-04 | `pip` 25.0.1 has known advisories | Low | Upgrade and rerun dependency audit |

## What was reviewed

- Audit-log model and persistence helper.
- Client IP handling and recorded action names.
- Bandit static analysis across Python files in `app/`.
- `pip-audit` dependency advisory scan.
- Database records for successful and failed login events.

## Verification boundaries

The review page says successful and failed login records were verified against database rows. OTP rate limits, expiry, single-use checks, and repeated-failure lockout are listed as **developer-reported**, not independently verified controls.

Risk-model accuracy and false-positive rates were outside the review scope. The sample risk scores and login events on the website are synthetic fixture data, not production telemetry or model benchmarks.

## Recommended remediation order

1. Isolate audit-log writes from the application's main database transaction.
2. Add structured monitoring and alerting for audit-write failures.
3. Standardize timestamp storage on UTC.
4. Upgrade the flagged dependency and rerun `pip-audit`.
5. Add repeatable security scans to CI and retain their output.
6. Document audit-log access controls and retention.

## Documentation

- [`report.md`](report.md) — full findings, methodology, evidence boundaries, and remediation plan.
- [`README.md`](README.md) — project/review overview.
- `Jirzo_Security_Review_Presentation.pptx` — presentation deck.

## Important implementation note

The review page recommends `pip` 26.2 or newer. Confirm availability and compatibility in the target build environment before upgrading. Do not mark a finding as fixed until the change has been applied and verified with evidence.

## Disclaimer

This is a focused review of audit logging and dependency hygiene based on the published review snapshot. It is not a full penetration test, formal certification, or independent validation of the risk model.

## Repository structure

```text
SecureReview/
├── Readme.md                 # Project overview and review summary
├── Report.md                 # Detailed audit report
├── index.html                # Main review website
├── script.js                 # Review website behavior
├── styles.css                # Review website styling
├── CodeAlpha_Projects/
│   ├── README.md             # CodeAlpha project overview
│   ├── Code Review/          # Jirzo security review website
│   │   ├── index.html
│   │   ├── script.js
│   │   ├── styles.css
│   │   ├── Readme.md
│   │   ├── docs/
│   │   └── scans/
│   └── PhishingAwareness/    # Phishing awareness application
│       ├── app.py
│       ├── requirements.txt
│       ├── README.md
│       ├── docs/
│       ├── static/
│       │   ├── css/
│       │   └── js/
│       ├── templates/
│       └── tests/
├── docs/
│   └── screenshots/
└── scans/
    ├── bandit.txt
    └── pip-audit.md
```
