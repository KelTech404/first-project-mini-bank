*////MINI-BANK AUTOMATION PROJECT////*

**Fintech UI Automation | Playwright + JavaScript**

This project demonstrates functional UI automation for a simulated fintech web application using Playwright, JavaScript (ES6), and the Page Object Model (POM) to support scalable and maintainable test design.

The automation focuses on validating critical user workflows including landing page navigation, secure login, dashboard access, and account overview functionality.

-----------------------------------------------------------------------

**USER SCENARIO**

A customer logs into an online banking application to view account details and recent activity.
The application must provide reliable navigation, accurate data display, and consistent performance on every login.


------------------------------------------------------------------------

**TESTING APPROACH**

Automation targets high-value, repeatable workflows that are stable, independent, and suitable for continuous integration pipelines.

These tests were selected as candidates for smoke and regression coverage due to their low execution risk and high impact on user experience and business confidence.

Manual testing was used to identify risk areas and validate exploratory scenarios, while automation supports faster, repeatable validation of core functionality across releases.

--------------------------------------------------------------------------

**QUALITY CONSIDERATIONS**

This project shows how targeted automation supports reliable releases by focusing on workflows that matter most to the business, while complementing exploratory and integration testing.


**TOOLS AND FRAMEWORK**


| Category              | Tools/Tech Stack                                            |
|-----------------------|-------------------------------------------------------------|
| Language              | JavaScript (ES6), Node.js                                   |
| Tech Framework        | REACT                                                       |
| Testing Framework     | Playwright Test Runner                                      |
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
