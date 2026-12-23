# Jirzo: Audit Logging Security Review

A focused security review of the audit logging and dependency hygiene of **Jirzo**, a login anomaly detection app that combines security rules with a decision-tree model trained on the RBA login dataset.

| | |
|---|---|
| **Review page** | https://codereview-jirzdev.vercel.app/ |
| **Application** | https://jirzo.vercel.app/ |
| **Full report** | [Report.md](Report.md) |
| **Auditor** | Javeria Zia |

![Home page](docs/screenshots/01-home.png)

## Screenshots

| Findings | Scan results |
|---|---|
| ![Findings](docs/screenshots/02-findings.png) | ![Scan results](docs/screenshots/03-scans.png) |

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
| JRZ-01 | Audit logger shares the application's database session | Medium | Give audit logging its own session |
| JRZ-02 | Failed audit writes only reach server logs | Low | Add monitoring events and alerts |
| JRZ-03 | Local time and UTC are mixed | Low | Store timestamps in UTC |
| JRZ-04 | `pip` 25.0.1 has known advisories | Low | Upgrade and rerun the dependency audit |

## What was reviewed

- Audit log model and persistence helper.
- Client IP handling and recorded action names.
- Bandit static analysis of the Python files in `app/`.
- `pip-audit` dependency advisory scan.
- Database records for successful and failed logins.

## Verification boundaries

Successful and failed login records were verified against database rows. OTP rate limits, expiry, single-use checks and repeated-failure lockout are **developer-reported** and were not independently verified.

Risk model accuracy and false-positive rates were out of scope. Sample risk scores and login events on the website are synthetic data.

## Recommended remediation order

1. Isolate audit log writes from the main database transaction.
2. Add monitoring and alerts for failed audit writes.
3. Store all timestamps in UTC.
4. Upgrade `pip` to 26.2 or newer (check compatibility first) and rerun `pip-audit`.
5. Add security scans to CI and keep their output.
6. Document audit log access controls and retention.

## Project structure

```text
CodeReview/
├── README.md       # This overview
├── Report.md       # Detailed audit report
├── index.html      # Review website
├── script.js       # Website behavior
├── styles.css      # Website styling
├── docs/           # Documents and screenshots
└── scans/          # Scan output
```

## Disclaimer

This is a focused review of audit logging and dependency hygiene. It is not a full penetration test, formal certification or validation of the risk model.

## Author

**Javeria Zia**, BSCS student and aspiring cybersecurity professional.
Built during the CodeAlpha Cyber Security Internship.