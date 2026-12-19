# CodeAlpha_PhishingAwareness

An interactive phishing awareness training application created for **CodeAlpha Cyber Security Internship — Task 2**.

**Prepared by:** Javeria Zia  
**Project title:** Phishing Awareness Training for Students and Freelancers  
**Technology:** Python, Flask, HTML5, CSS3, JavaScript

---

## 1. Project Overview

PhishAware is a small educational web application that teaches students and freelancers how to recognize phishing attempts and respond safely. It combines learning material with interactive exercises so that users can apply the concepts rather than only read about them.

The application covers common phishing techniques, suspicious messages, fake websites, URL inspection, social engineering, freelance marketplace scam patterns, and incident-response practices.

This is an awareness-training project. It does not send emails, collect credentials, scan real websites, or host working phishing pages. All message and URL examples are fictional and use reserved `.example` domains.

## 2. Objectives

- Explain phishing and common attack types in straightforward language.
- Teach learners to identify warning signs in emails and marketplace messages.
- Demonstrate how look-alike domains and misleading URLs work.
- Explain common social-engineering techniques.
- Present anonymized freelance marketplace scam scenarios.
- Provide practical exercises with immediate feedback.
- Track learning progress locally in the user's browser.
- Offer a printable security checklist.

## 3. Features Implemented

### 3.1 Seven learning modules

1. **What phishing is:** Definition, common types, and why phishing works.
2. **Recognizing suspicious messages:** Sender details, urgency, generic wording, links, and attachments.
3. **Fake websites and URL inspection:** Domain checks, look-alike characters, and safe navigation.
4. **Social engineering tactics:** Authority, urgency, fear, reward, and pretexting.
5. **Freelance marketplace case studies:** Three anonymized examples involving a fake client link, a disguised HTML attachment, and a fake notification.
6. **Best practices and incident response:** Safe browsing habits and steps to take after interacting with a suspicious page.
7. **Interactive practice and review:** Recap of the learning objectives and links to the practical activities.

Each module can be opened from the course navigation. The learner can mark it complete, and the interface updates the course progress.

### 3.2 Spot the Phish

A fictional marketplace message is presented as a training question. The learner identifies the warning signs, including an unrelated sender domain, an external confirmation link, and an order that cannot be found in the account dashboard.

### 3.3 Phish or Legit

A scenario-based activity presents short situations. The learner classifies each one as legitimate or suspicious and receives an explanation after answering.

### 3.4 URL Inspector

The URL activity uses fictional `.example` addresses to demonstrate look-alike domains and misleading subdomains. It also explains why HTTPS alone does not prove that a website is genuine.

### 3.5 Knowledge Quiz

The final quiz contains five multiple-choice questions. It provides:
- Immediate answer feedback.
- Explanations for correct answers.
- A final percentage score.
- A locally saved best score.

### 3.6 Printable checklist

The Resources section contains a six-point checklist:
- Check the sender's complete email address.
- Inspect the full URL.
- Be careful with unexpected attachments.
- Verify orders inside the official platform.
- Never share passwords or verification codes.
- Pause when a message creates urgency.

The **Print checklist** button opens the browser's print dialog. Print styles hide the rest of the application so the checklist can be printed separately.

### 3.7 Progress tracking

Progress is saved using the browser's `localStorage` API.

The application stores:
- Completed module indexes.
- Completed activity identifiers.
- Best quiz percentage.

The progress display updates automatically. Data remains in the same browser and on the same device unless the user clears browser storage. It is not synchronized to a server.

### 3.8 Completion summary

The completion section displays:
- Number of completed modules.
- Best quiz score.
- Number of completed activities.

The learner can reset saved progress after confirming the action.

### 3.9 Responsive and accessibility features

- Responsive layouts for desktop, tablet, and mobile screens.
- Semantic HTML landmarks and headings.
- Accessible names for navigation and modal controls.
- Keyboard support for closing the activity dialog with Escape.
- Visible focus support and a skip-to-content link.
- Live regions for lesson and status updates.
- Reduced reliance on color alone for activity feedback.

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| Python | Application backend |
| Flask | Web framework and route handling |
| HTML5 | Page structure |
| CSS3 | Layout, styling, responsive design, and print styles |
| JavaScript | Module navigation, activities, scoring, and progress |
| localStorage | Browser-side progress persistence |

Flask serves the main page and static files. The learning content and interactive activity logic run in the browser.

## 5. Project Structure

```text
CodeAlpha_PhishingAwareness/
│
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   └── index.html
│
├── static/
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       └── app.js
│
└── tests/
    └── test_app.py
```

### File responsibilities

**`app.py`**
- Creates the Flask application.
- Serves the home page.
- Provides a simple `/health` endpoint for checking that the application is running.

**`templates/index.html`**
- Defines the page layout.
- Contains the hero section, course area, activity cards, checklist, progress summary, and activity dialog.

**`static/css/style.css`**
- Defines the visual theme and component styles.
- Handles desktop and mobile layouts.
- Includes print-specific styling for the checklist.

**`static/js/app.js`**
- Holds the seven learning modules.
- Renders the selected lesson.
- Handles module completion.
- Runs the four interactive activities.
- Calculates quiz results.
- Saves and restores browser progress.

**`tests/test_app.py`**
- Checks that the homepage responds successfully.
- Checks that the health endpoint returns the expected status.

## 6. Installation and Setup

### Requirements

- Python 3.9 or later.
- pip.
- A modern web browser.

### Step 1 — Download or clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/CodeAlpha_PhishingAwareness.git
cd CodeAlpha_PhishingAwareness
```

Replace `YOUR-USERNAME` with your GitHub username.

Alternatively, download the repository as a ZIP file and extract it.

### Step 2 — Create a virtual environment

Windows:

```bash
python -m venv venv
venv\Scripts\activate
```

Linux/macOS:

```bash
python3 -m venv venv
source venv/bin/activate
```

### Step 3 — Install dependencies

```bash
pip install -r requirements.txt
```

### Step 4 — Run the application

```bash
python app.py
```

Open the following address in your browser:

```text
http://127.0.0.1:5000
```

To stop the server, press `Ctrl + C` in the terminal.

## 7. Testing

The project includes basic Flask route tests.

Run:

```bash
python -m unittest discover -s tests -v
```

The tests check:
- Whether the homepage loads successfully.
- Whether the health endpoint returns HTTP 200.
- Whether the health endpoint returns a JSON status of `ok`.

### Manual feature-testing checklist

- [ ] Homepage loads on desktop.
- [ ] Homepage layout works on mobile.
- [ ] All seven modules can be opened.
- [ ] A module can be marked complete.
- [ ] Course progress updates after completion.
- [ ] Spot the Phish activity provides feedback.
- [ ] Phish or Legit activity moves through all scenarios.
- [ ] URL Inspector explains its answers.
- [ ] Quiz displays the final score.
- [ ] Best quiz score remains after page refresh.
- [ ] Activity progress remains after page refresh.
- [ ] Printable checklist opens the print dialog.
- [ ] Reset progress clears locally saved progress.

## 8. How Progress Storage Works

The application uses the browser's `localStorage` API. The storage key is:

```text
phishAwareProgress
```

A simplified example of the saved structure is:

```json
{
  "completed": [0, 1, 2],
  "activities": ["spot", "swipe"],
  "bestQuiz": 80
}
```

This is stored on the user's device. No account registration or database is required.

**Important:** Clearing the browser's site data can remove saved progress. Progress is not shared between different browsers or devices.

## 9. Security and Ethical Considerations

This application is designed for defensive cybersecurity education.

- It does not collect passwords or payment details.
- It does not send phishing emails.
- It does not create or host malicious websites.
- It does not automatically open external URLs from the training examples.
- The sample domains use `.example` and are intended for documentation and training.
- The freelance marketplace examples are anonymized.
- The application does not claim to detect or block real phishing websites.

The Flask development server is intended for local development. Before public deployment, use a production WSGI server, configure a secure secret key, and review the deployment configuration.

## 10. Current Scope and Limitations

- Progress is stored locally in the browser, not in a central database.
- There are no user accounts or administrator dashboard.
- The quiz uses a fixed set of five questions.
- The URL Inspector evaluates fictional examples; it does not perform live domain reputation checks.
- The Spot the Phish activity uses a guided multiple-choice exercise rather than a live email scanner.
- The application requires no external security API.

These limitations are intentional for a lightweight, safe, self-contained awareness-training project.

## 11. Future Improvements

Possible improvements include:
- Add more scenario-based questions.
- Add a larger randomized question bank.
- Add downloadable completion certificates.
- Add optional user accounts and server-side progress storage.
- Add a course administrator dashboard.
- Add more examples for students, remote workers, and freelancers.
- Add a content-management feature for updating training lessons.

## 12. Learning Outcomes

After completing the training, learners should be able to:
- Explain what phishing is and identify common types.
- Recognize suspicious email and marketplace message patterns.
- Inspect URLs for misleading domains.
- Describe common social-engineering techniques.
- Apply safer habits when handling freelance orders and attachments.
- Identify practical steps to take after a suspected phishing incident.

## 13. Credits

**Project:** Phishing Awareness Training for Students and Freelancers  
**Prepared by:** Javeria Zia  
**Program:** CodeAlpha Cyber Security Internship  
**Task:** Task 2 — Phishing Awareness Training

**Reference organizations for further reading:**
- CISA — https://www.cisa.gov/
- Anti-Phishing Working Group — https://apwg.org/
- UK National Cyber Security Centre — https://www.ncsc.gov.uk/
