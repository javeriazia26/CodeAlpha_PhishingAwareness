# Phishing Awareness Training for Students and Freelancers

An interactive, self-paced course that teaches students and small freelancers how to recognize phishing, inspect suspicious links and files, and respond safely. Built for the **CodeAlpha Cyber Security Internship, Task 2: Phishing Awareness Training**.

| | |
|---|---|
| **Live demo** | https://phishawarejirzdev.vercel.app/ |
| **Presentation** | [docs/CodeAlpha_PhishingAwareness_Presentation.pdf](docs/CodeAlpha_PhishingAwareness_Presentation.pdf) |
| **Author** | Javeria Zia  |

![Home page](docs/screenshots/01-home.png)

## Table of contents

1. [Why this project](#why-this-project)
2. [Features](#features)
3. [Screenshots](#screenshots)
4. [Learning modules](#learning-modules)
5. [Case studies](#case-studies)
6. [Interactive activities](#interactive-activities)
7. [How it works](#how-it-works)
8. [Technologies](#technologies)
9. [Project structure](#project-structure)
10. [Run it locally](#run-it-locally)
11. [Testing](#testing)
12. [Security and privacy](#security-and-privacy)
13. [Safety and ethics of the examples](#safety-and-ethics-of-the-examples)
14. [Design decisions](#design-decisions)
15. [Challenges and what I learned](#challenges-and-what-i-learned)
16. [Limitations and future work](#limitations-and-future-work)
17. [References](#references)
18. [Author](#author)

## Why this project

Students and freelancers regularly deal with unknown people: new clients, recruiters and buyers. They manage their own accounts and payments, with no IT team to check a suspicious message. Most phishing training uses bank and delivery examples. This course focuses on scam patterns that target people on freelance marketplaces, based on suspicious approaches received after creating a freelancer profile. The cases are anonymized and defanged.

**Audience:** university students and small freelancers.
**Goal:** after the course, a learner can spot the warning signs, verify a request through the official platform, and knows exactly what to do if they already clicked.

## Features

- **7 learning modules** from the basics to incident response.
- **3 real-world case studies** from a freelance marketplace.
- **4 interactive activities** with instant feedback and an explanation for every answer.
- **Progress tracking:** modules completed, activities completed and best quiz score.
- **"Before you click" checklist** with a print-friendly layout.
- **Responsive and accessible interface:** skip link, keyboard-friendly activities, readable contrast, mobile layout.
- **No accounts, no database, no data collection.**

## Screenshots

| Learning modules | Activity | Checklist |
|---|---|---|
| ![Lesson](docs/screenshots/02-lesson.png) | ![Activity](docs/screenshots/03-activity.png) | ![Checklist](docs/screenshots/04-checklist.png) |

## Learning modules

| # | Module | Focus | Time |
|---|---|---|---|
| 1 | What phishing is | Types of phishing and why it works | 4 min |
| 2 | Recognizing suspicious messages | Warning signs in emails and chats | 5 min |
| 3 | Fake websites and URL inspection | Look-alike domains and safe habits | 5 min |
| 4 | Social engineering tactics | Authority, urgency, fear, reward, pretexting | 4 min |
| 5 | Freelance marketplace case studies | Three real-world patterns | 7 min |
| 6 | Best practices and incident response | What to do before and after a click | 6 min |
| 7 | Practice and learning review | Recap and what the activities test | 3 min |

## Case studies

These are anonymized examples based on approaches received after creating a freelancer profile. Names, usernames and links were removed or changed.

**Case 1: Fake client and requirements link**
- *Scenario:* a supposed client asked about building a website and shared an external link to review the requirements.
- *Technique:* the link opened a fake page designed to collect marketplace login credentials.
- *Warning signs:* an external link instead of the platform's own tools, and a login prompt outside the official domain.
- *Lesson:* a client never needs your password to share project requirements.

**Case 2: Fake order and disguised attachment**
- *Scenario:* a supposed buyer claimed to have placed an order and shared a file described as a PDF.
- *Technique:* the file was actually HTML and redirected to a page showing a marketplace logo and payment details.
- *Warning signs:* no matching order in the dashboard, a mismatched file type, an automatic redirect and an external confirmation link.
- *Lesson:* verify orders in the dashboard, and treat unexpected files or redirects with caution.

**Case 3: Fake marketplace notification**
- *Scenario:* an email claiming to be from marketplace support said a new message was waiting.
- *Technique:* the sender domain used a zero in place of the letter o, and the email contained an external link.
- *Warning signs:* a look-alike sender domain, a generic notification and a link asking for sign-in.
- *Lesson:* open the marketplace directly, and read sender domains character by character.

## Interactive activities

| Activity | What the learner does | Items |
|---|---|---|
| Spot the phish | Reads a fictional marketplace message and picks out the warning signs and the safest next step | 2 questions |
| Phish or legit? | Classifies short real-life situations as legitimate or suspicious | 3 situations |
| URL inspector | Chooses the genuine address and explains look-alike domains and HTTPS | 3 questions |
| Knowledge quiz | Answers a scored quiz with an explanation after each answer | 5 questions |

Each question gives immediate feedback, highlights the correct answer and explains why.

## How it works

```mermaid
flowchart LR
    A[Home] --> B[Learning modules]
    B --> C[Practice activities]
    C --> D[Knowledge quiz]
    D --> E[Training summary]
    B --> F[Checklist]
```

The course is a Flask application that serves one page. The content, activities, scoring and progress tracking run in the browser with JavaScript.

- Flask serves the page, the static files and a `/health` endpoint.
- Security headers are added to every response.
- All course text is escaped before it is inserted into the page.
- Progress is saved in the browser's local storage on the learner's own device. It is never sent to a server. Clearing browser data, or using "Reset my progress", removes it.

## Technologies

Python, Flask, HTML, CSS, JavaScript (no framework), `unittest`, Vercel.

## Project structure

```
CodeAlpha_PhishingAwareness/
├── app.py                 # Flask app: routes and security headers
├── requirements.txt
├── templates/
│   └── index.html         # the course page
├── static/
│   ├── css/               # styles
│   └── js/                # course content, activities and progress logic
├── tests/
│   ├── __init__.py
│   └── test_app.py        # route, static file and security header tests
├── docs/
│   ├── screenshots/
│   └── CodeAlpha_PhishingAwareness_Presentation.pdf
└── README.md
```

## Run it locally

```bash
git clone https://github.com/javeriazia26/CodeAlpha_PhishingAwareness.git
cd CodeAlpha_PhishingAwareness
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Linux / macOS
pip install -r requirements.txt
python app.py
```

Then open http://127.0.0.1:5000.

## Testing

```bash
python -m unittest discover -s tests -t .
```

The 7 tests check that:
- the homepage loads and contains the course title,
- the `/health` endpoint returns `{"status": "ok"}`, with and without a trailing slash,
- the CSS and JavaScript files are served,
- an unknown route returns 404,
- a POST to `/health` is rejected with 405,
- the security headers are present.

## Security and privacy

- **Content-Security-Policy** restricts scripts and styles to this site, with only Google Fonts allowed for the typeface.
- **X-Content-Type-Options, X-Frame-Options and Referrer-Policy** headers are set on every response.
- **Output escaping:** course text is escaped before it is placed in the page.
- **No tracking, accounts, cookies or database.** The only stored data is the learner's own progress, in their browser.
- Debug mode is off unless explicitly enabled through an environment variable.

## Safety and ethics of the examples

- Every example is a fictional training sample. Domains use the reserved `.example` ending and no real brand login pages are copied.
- Real names, usernames and links from the author's experience were removed or changed.
- The course never asks for real credentials.

## Design decisions

- **Audience first:** the content is written for students and freelancers and uses situations they actually meet.
- **No accounts or database:** nothing needs to live on a server, which removes a category of risk for a security-awareness tool.
- **Practice over reading:** lessons are short, and activities make the learner decide before the explanation appears.
- **Explanations for every answer:** wrong answers teach as much as correct ones.
- **Browser storage for progress:** keeps the app simple and private, with the trade-off that progress does not follow the learner across devices.

## Challenges and what I learned

- **Writing realistic but safe examples.** The examples had to look convincing enough to teach, without being usable as real phishing material.
- **Keeping the scope small.** I chose a focused set of modules and activities that could be finished and tested properly instead of adding more features.
- **Testing a web app.** Writing route and header tests showed me how much can break silently, such as a static file path that no longer matches the page.
- **Explaining security simply.** Turning real scam experiences into short lessons with clear actions took more editing than writing the code.

## Limitations and future work

- Progress stays on one browser and device.
- The course is available in English only.
- Planned: a scenario-based inbox simulation with branching outcomes.
- Planned: more case studies and a downloadable completion certificate.

## References

- CISA — https://www.cisa.gov/
- Anti-Phishing Working Group — https://apwg.org/
- UK National Cyber Security Centre — https://www.ncsc.gov.uk/

## Author

**Javeria Zia**, BSCS student and aspiring cybersecurity professional.
Built during the CodeAlpha Cyber Security Internship (Task 2).
