# playwright-api-tests

![Playwright Tests](https://github.com/ryanpaixao/playwright-api-tests/actions/workflows/playwright.yml/badge.svg)

![Playwright HTML report showing all Restful Booker API tests passing](docs/images/playwright-report.png)

API test suite for the [Restful Booker](https://restful-booker.herokuapp.com) practice API, built with Playwright and TypeScript.


## What it covers
- Health check (`Get /ping`)
- List bookings (`Get /booking`)
- Create a booking (`POST /booking`) and validate the response shape
- Update a booking with an auth token (`POST /auth` -> `PUT /booking/:id`)

## Notable finding
`POST /auth` returns **200 OK** with `{ "reason": "Bad credentials" }` on failed login, so a status-code check alone gives a false pass. The suite asserts on the response body to catch this.

## CI performance note
An early CI run took **28 minutes**, though the tests themselves ran in 3 seconds. The log showed the time went to `npx playwright install --with-deps`: installing 228 Linux packages (191 MB of browser media codecs, fonts, and graphic libraries) from an Ubuntu mirror running at ~117 kB/s. (I swear I could hear AOL dialup sounds XD) API tests use Playwright's `request` fixture and never launches a browser, so I removed the install step entirely. Runs now take about **15 seconds**.

## Run it
- `npm install`
- `npx playwright test`

## Structure
- `tests/`: specs
- `support/`: test data, API helpers, and Playwright fixtures (auth + setup/teardown)