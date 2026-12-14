# SubExpert UI Tests (Playwright)

Automated UI tests for [demo.subexpert.com](https://demo.subexpert.com), written with Playwright and TypeScript. They cover one module: **Profile Settings** (`/Account/ProfileHome`).

## Setup

1. Install dependencies and the browser:
   ```bash
   npm install
   npx playwright install chromium
   ```
2. Create your credentials file. Copy `.env.example` to `.env` and fill in a real account:
   ```
   SUBEXPERT_USER=your_username
   SUBEXPERT_PASS=your_password
   ```
   `.env` and the saved login session (`playwright/.auth/`) are gitignored. Never commit them.

## Running the tests

| Command | What it does |
|---|---|
| `npm test` | Runs everything without showing the browser |
| `npm run test:headed` | Runs in a visible browser window |
| `npx playwright test --ui` | UI mode: pick tests and step through each action |
| `npx playwright test --headed --debug` | Opens the inspector and pauses so you can step through |
| `npx playwright test -g "labels"` | Runs only tests whose name contains "labels" |
| `npm run report` | Opens the HTML report with failure screenshots and traces |

Set `BASE_URL` to run against another environment, for example `BASE_URL=https://staging.example.com npm test`.

## How it works

- `tests/auth.setup.ts` logs in once with the credentials from `.env` and saves the session. It runs before the tests, so they start already logged in.
- The tests run one at a time in a single worker (`workers: 1`) because some of them save to the real account.

## Test cases

All tests are in [tests/profile.spec.ts](tests/profile.spec.ts). They are written to find bugs, so **a failing test means the site has a bug**, not that the test is broken.

| # | Test | What it checks | Current result |
|---|------|----------------|----------------|
| 1 | Phone number and zip code reject invalid text | Saves `phone-xyz-??` and `zip-@@##`, then reloads the page and checks neither was stored. | **Fails.** The site stores any text. |
| 2 | A whitespace-only first name is rejected | Saves a first name of spaces and checks a blank name was not stored. | Passes |
| 3 | HTML in the first name is shown as text | Saves `<i id="qa-injected">QA</i>` as the first name, opens the dashboard where the name is shown, and checks the markup was not rendered (no injection). | Passes |
| 4 | A very long first name never crashes the server | Saves a 300-character first name and checks the server doesn't answer with a 5xx error and the stored value is the full input or unchanged, never silently truncated. | Passes |
| 5 | Country must be a real country | Saves `Atlantis-not-a-country` in Country and checks it wasn't stored. | Passes |
| 6 | Clearing every required field reports an error for each | Clears all 7 required fields, saves, and checks at least 7 "field is required" errors show and nothing was stored. | Passes |
| 7 | No duplicate element IDs | Scans the Profile page for IDs used by more than one element. | **Fails.** `ncIcon`, `topSubjectMenu`, `overlaybody`, `pMessage`, `profilebody` and `AccountDetails_Email` are each used 2-3 times. |
| 8 | Every form label is tied to its field | Clicks the First Name, Last Name, Phone Number, City and User Name labels and checks each one focuses its field. | **Fails.** The labels point at field IDs that don't exist. |

### Safety: tests that save to your account

Tests 1 to 6 write to the logged-in account's real profile. Before each test, the current First/Last Name, Phone, City, Province, Zip and Country are read, and afterwards they are put back, even when the test fails. If a run is killed halfway, check those fields on the Profile Settings page.

Use an account you don't mind testing with.

## Project layout

```
playwright.config.ts   config: base URL, login setup project, workers
tests/
  auth.setup.ts        one-time login, saves the session
  profile.spec.ts      the 8 Profile Settings tests
pages/
  ProfilePage.ts       page object: fields, save button, stored values
.env.example           template for credentials
```

## Other bugs seen while exploring (not covered by tests yet)

- Required fields are only checked by the server, not in the browser.
- Country is a free-text box although the form stores a country ID.
- The "Profile Update Date" field is submitted under the same name as "Status".
- The Student Dashboard shows "4 My Classes" while the Classes page says there are none.
- Every logged-in page has the browser tab title "LXP Product".
