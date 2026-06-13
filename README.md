# MaPS QE UI Technical Task

Task1

Solution:
# Holiday Entitlement - Playwright Test suite

Automated UI test suite for the GOV.UK "calculate your holiday entitlement"
service built with Playwright+Typescript

## Tech Stack
-playwright
typescript
page object model
data driven testing

## Project Structure
\'\'\'
pages/      page objects (Basepage, HolidayEntitlement)
Locators/   Externalized Xpath locators (Json, with fallbacks)
Data/       Test scenarios (data driven)
tests/      Test specs
config/     Env config(browser, baseurl)

## Design Highlights
- **Page object Model** for maintainability
- **Locators** JSON with fallback candidates (self heiling)
- **Data-Driven** scenarios covering all calculation bases, periods, and negative test cases
- **Congig** (Chrome/edge/firefox via ..env)

## How to Run
npm install
npx playwright install
npx playwright test           # all tests
npx playwright show-report    #view report





## Task - Part 2

Accessibility Findings

## Bug Reports

A detailed list of all accessibility and functional issues has been documented separately to keep this README clean and focused.

The bug reports include:
- Steps to reproduce
- Actual vs expected results
- Severity and priority

Full report available here: [`Accessibilty_Report.md`](./QE-UI-Technical-Task\Accessibilty_Report.md)