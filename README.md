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





## 🎢 The Task - Part 2 (bonus task)

Accessibility Findings