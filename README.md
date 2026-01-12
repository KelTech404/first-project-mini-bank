# MINI-BANK AUTOMATION PROJECT

This repository demonstrates functional UI automation using Playwright, JavaScript (ES6), and the Page Object Model (POM) design pattern. 
It simulates the testing of core banking workflows including landing, login, dashboard validation, and account access.



## User Story

As a customer of the My World Bank web app, I need to securely log in, view my account overview, and check my recent transactions. 
I expect fast performance, reliable navigation, and assurance that my account details are correct every time I sign in.

---

## Project Overview

| Category              | Tools/Tech Stack                                            |
|-----------------------|-------------------------------------------------------------|
| Language              | JavaScript (ES6), Node.js                                   |
| Framework             | Playwright Test Runner                                      |
| Design Pattern        | Page Object Model (POM)                                     |
| Locators Used         | getByRole, getByText,getByLabel, CSS Selectors & XPath      |
| Features              | Parallel Execution, Web-First Assertions, Trace Viewer      |
| Tools                 | VS Code, Git, GitHub, HTML Reporting, Screenshots           |

---

## Folder Structure

MINI-BANK-PROJECT/
├── pages/                   # Page Object classes (loginPage.js, landingPage.js, dashboardPage.js)
├── playwright-report/       # HTML report files and trace viewer
│   ├── data/
│   └── index.html
├── screenshots/             # Screenshot captures on test failures
├── test-data/               # Test credentials (e.g., credentials.js)
│   ├── .last-run.json
│   └── landing-Landing-page-navigation-assertion/
├── tests/                   # All spec files (login.spec.js, landing.spec.js, dashboard.spec.js)
├── .gitignore
├── package-lock.json
├── package.json
├── playwright.config.js     # Main Playwright configuration file
