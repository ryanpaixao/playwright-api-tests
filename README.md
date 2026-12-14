# playwright-api-tests

![Playwright Tests](https://github.com/ryanpaixao/playwright-api-tests/actions/workflows/playwright.yml/badge.svg)

API test suite for the [Restful Booker](https://restful-booker.herokuapp.com) practice API, built with Playwright and TypeScript.


## What it covers
- Health check (`Get /ping`)
- List bookings (`Get /booking`)
- Create a booking (`POST /booking`) and validate the response shape
- Update a booking with an auth token (`POST /auth` -> `PUT /booking/:id`)

## Notable finding
`POST /auth` returns **200 OK** with `{ "reason": "Bad credentials" }` on failed login, so a status-code check alone gives a false pass. The suite asserts on the response body to catch this.

## Run it
- `npm install`
- `npx playwright test`

## Structure
- `tests/`: specs
- `support/`: test data and API helpers

## Next up
- Playwright fixtures for auth and setup/teardown