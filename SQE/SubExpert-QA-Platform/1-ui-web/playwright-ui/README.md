# playwright-ui — SubExpert Login automation (Playwright + TypeScript)

Part of `SQE/SubExpert-QA-Platform/1-ui-web/playwright-ui`.
**Module under test:** Authentication → Login on <https://demo.subexpert.com>
**Tests:** 3 (TC01 positive, TC02 negative, TC03 boundary/UI) in `tests/regression/login.spec.ts`

> Tip: open this file in VS Code and press `Ctrl+Shift+V` (Mac: `Cmd+Shift+V`) for a nice preview.
> Every grey code block can be copied straight into the VS Code terminal (menu **Terminal → New Terminal**).

---

## 0. What was found in the uploaded files (and what was decided)

| Finding | Decision |
|---|---|
| Your project (`SubExpertAutomation`) is **Java + Selenium + TestNG**. The teacher's `playwright-ui` folder is for **Playwright + TypeScript** (the architecture docs say so, and `@playwright/test 1.65.1` is already in it). | Tests are written in **TypeScript** so they fit the teacher's folder. (Playwright also exists for Java, but it would not fit `playwright-ui`.) |
| Your Selenium code has a working **Login** page object (`#UserName`, `#Password`) and a **Register** page object whose locators were never verified (the Register test class is empty). | Chosen module: **Authentication → Login**. It is the only one with real locators, and your account already exists, so no junk accounts get created. |
| `playwright-ui/` in LEARN has **no `package.json`, no config, no tests**, and **213 MB of `node_modules` is committed to Git**. | Added the missing project files, and a `.gitignore`. Step 3 shows how to stop tracking `node_modules`. |
| `LoginTests.java` has the **username and password written in the code**, and `Assert.assertTrue(true)` (can never fail). | Credentials now come from a private `.env` file. Real assertions are used. **If that password was ever pushed or shared, change it.** |
| Java files are in folders that do not match their `package` lines (`DriverFactory`, `LoginTests`), plus leftover IntelliJ `Main.java` and an empty `RegisterTests` in `src/main`. | See "Optional: tidy the old Selenium project" at the end. |

**Honesty note:** the environment used to prepare this could not open `demo.subexpert.com`, so I could not check the real page. I tested the code against a local copy of an ASP.NET-style login page (all 3 tests pass there; they correctly fail/skip when login is broken, the server crashes, or a captcha appears). Selectors come from your Selenium code plus ASP.NET conventions. **On the real site you may need to adjust 1–2 selectors in one file** — see section 6.

---

## 1. One-time setup on your computer

1. Install **Node.js 20 or newer** (LTS) from <https://nodejs.org>, and **Git** from <https://git-scm.com>.
2. In VS Code install these extensions (Extensions icon on the left, search by name):
   - **Playwright Test for VS Code** (Microsoft) — run tests with a ▶ button and *Pick locator*
   - **GitHub Pull Requests** (GitHub) — review and approve PRs inside VS Code
3. Check everything works (VS Code menu → Terminal → New Terminal):

```bash
node -v
npm -v
git --version
```

4. Tell Git who you are (once per computer):

```bash
git config --global user.name "Your Full Name"
git config --global user.email "your-github-email@example.com"
```

5. Accept your collaborator invitation: GitHub → bell icon / your email → **Accept invitation**. Without this the clone below fails with "repository not found".

---

## 2. Connect to the LEARN repository (instead of the static ZIP)

A ZIP has no Git history, so Git can't track your changes. Clone the real repository once:

1. On GitHub open the LEARN repository → green **Code** button → copy the **HTTPS** URL.
2. In VS Code: **File → Open Folder…** and pick an empty place such as `C:\work` (Windows) or `~/work` (Mac/Linux). Then in the terminal:

```bash
git clone https://github.com/<OWNER>/LEARN.git
cd LEARN
git status
git branch -a
```

(Replace `<OWNER>/LEARN` with what you copied. The first time, a browser window opens to sign in to GitHub. That sign-in is your password.)

3. **File → Open Folder…** → choose the `LEARN` folder you just cloned. From now on work only in this folder, not in the ZIP folder.

### Create your own branch (never work on `main`)

```bash
git switch main
git pull
git switch -c feature/<your-name>-login-tests
```

Example: `git switch -c feature/ali-login-tests`. Check with `git branch` (the current branch has a `*`).

---

## 3. Put the project in the right folder and fix the structure

1. Unzip `playwright-ui.zip`. Copy **everything inside the unzipped `playwright-ui` folder** into:
   `LEARN/SQE/SubExpert-QA-Platform/1-ui-web/playwright-ui/`
   (Say "Merge"/"Replace" if asked. The folder already contains the teacher's `node_modules`; leave it for now.)
2. In the terminal go to that folder:

```bash
cd SQE/SubExpert-QA-Platform/1-ui-web/playwright-ui
```

3. **Stop Git from tracking `node_modules`** (it is installed software, not source code; it only removes it from Git, not from your disk):

```bash
git rm -r -q --cached node_modules
git add .gitignore
git commit -m "chore(playwright-ui): stop tracking node_modules, add .gitignore"
```

4. Install the project and the browser (only Chromium is needed):

```bash
npm install
npx playwright install chromium
```

5. Create your private settings file. **Open the folder `playwright-ui` itself in VS Code** (File → Open Folder) so the Playwright extension finds `playwright.config.ts`.

Windows (CMD / PowerShell):
```bash
copy .env.example .env
```
Mac / Linux:
```bash
cp .env.example .env
```

Open `.env` and fill in **your** SubExpert username and password. `.env` is git-ignored, so it can never be pushed by accident.

6. Sanity check (compiles the code, lists the tests; touches no website):

```bash
npm run typecheck
npx playwright test --list
```

You should see `Total: 3 tests in 1 file`.

---

## 4. Run the tests

```bash
npx playwright test                 # all 3, headless (no window)
npx playwright test --headed        # watch the browser
npx playwright test --grep @smoke   # only the smoke test (TC01)
npm run report                      # open the HTML report after a run
```

Or in VS Code: click the **Testing** (flask) icon → ▶ next to a test. Tick **Show browser** to watch.

### What the 3 tests do

| ID | Type | Steps | Expected result |
|---|---|---|---|
| TC01 | Positive (`@smoke`) | Log in with the credentials from `.env` | Login form disappears, no server-error page |
| TC02 | Negative (`@regression`) | Log in with an **unknown user** + wrong password | Stays on login form, error message visible, no crash |
| TC03 | Boundary / UI (`@regression`) | (a) fields + button visible, password masked (b) submit **empty** form (c) submit **500-character** username/password | (b)(c) are rejected with an error and no server crash |

Why TC02 uses a made-up user: repeated wrong passwords on your *real* account could lock it and break TC01 for the whole group.

### How the code is organised (teacher's architecture, kept small)

```
playwright-ui/
├── common/constants/routes.ts            URLs
├── common/dto/LoginUserDto.ts            { username, password }
├── core/config/env.ts                    reads .env
├── domains/authentication/
│   ├── locators/LoginLocators.ts         ALL selectors (edit here if the site changes)
│   ├── pages/LoginPage.ts                how to click/type (no assertions)
│   └── validators/LoginValidator.ts      all assertions
├── tests/regression/login.spec.ts        the 3 test cases
├── playwright.config.ts                  browser, timeouts, reports
└── .env.example                          template for your private .env
```

---

## 5. Login and captcha barriers

First, the principle: **a captcha exists to stop robots, so automation must not try to defeat it.** Do not use captcha-solving services or "stealth" tricks. Use one of these instead, best first:

1. **Ask the site owner (your teacher / SubExpert) to switch the captcha off for the test account or test environment.** This is the normal industry answer. Google also publishes official "always passes" reCAPTCHA test keys for exactly this purpose (search *"reCAPTCHA FAQ automated tests"*); the site owner would configure them on the server.
2. **Solve it yourself while the test waits (manual, for demos).** In `.env` set `MANUAL_CAPTCHA=true`, then:
   ```bash
   npx playwright test --headed
   ```
   When a captcha is on the page the Playwright Inspector opens. Solve the captcha in the browser, then click **Resume** (▶) in the Inspector.
3. **Log in by hand once and reuse the saved session** (good for *future* tests that only need "already logged in"; TC01 itself tests the login so it still uses the form):
   ```bash
   npx playwright codegen --save-storage=playwright/.auth/user.json https://demo.subexpert.com
   ```
   Log in (solve the captcha), then close the window. A test can then start logged in with:
   ```ts
   test.use({ storageState: 'playwright/.auth/user.json' });
   ```
   The file holds your cookies — it is git-ignored. Sessions expire, so re-save when tests start landing on the login page.
4. **Default behaviour of these tests:** if a captcha is detected and `MANUAL_CAPTCHA` is not `true`, all 3 tests are **skipped** with a clear message (never a misleading pass or fail).

Other session tips: keep `workers: 1` (already set) so parallel logins don't clash, and never log in more often than needed.

---

## 6. Finding the right selector (if a test fails on the real site)

Because the real page could not be inspected in advance, expect to verify these once:

- **TC01 fails** at `toBeHidden` → check the credentials in `.env` first. If they are right, the site probably shows another form/page after login; set `loggedInMarker` (see below).
- **TC02/TC03 fail** at `errorMessage` `toBeVisible` → the site shows errors in a different element.
- **"locator not found" on `#UserName` / `#Password`** → ids differ from the old Selenium code.

How to fix, using the VS Code extension:

1. Testing panel → click **Pick locator** → click the element in the opened browser → copy the selector it shows.
2. Paste it into `domains/authentication/locators/LoginLocators.ts` (the **only** file you edit).
3. Re-run the test.

Alternatively: `npx playwright codegen https://demo.subexpert.com`, or press `F12` in Chrome → Elements → right-click element → *Copy → Copy selector*.

**Make TC01 stronger (recommended):** log in manually, find something that exists only when logged in (e.g. a *Logout* link), and put its selector in `loggedInMarker` in `LoginLocators.ts`, for example `loggedInMarker: 'a[href*="Logout"]'`. The validator then also checks that it is visible.

If the site shows empty-field errors only as the browser's own pop-up bubble ("Please fill out this field"), that bubble is not part of the page HTML. In that case change the empty-form step in TC03 to check the field's `required` state instead of `errorMessage`.

---

## 7. Commit and push your work

Run from the repository root or from `playwright-ui` — either works. First **see what Git sees**:

```bash
git status
```

You should see only the new `playwright-ui` files (config, `domains/`, `tests/`, `common/`, `core/`, `package*.json`, `README.md` …). You must **not** see `.env`, `node_modules/` or `reports/`.

```bash
git add .
git status
git commit -m "test(login): add 3 Playwright tests (positive, negative, boundary/UI)"
git push -u origin feature/<your-name>-login-tests
```

(`-u` only the first time. Later pushes are just `git push`.)

### Open the Pull Request (PR)

- Easiest: open the repo on GitHub → yellow banner **Compare & pull request**, or
- In VS Code: **GitHub Pull Requests** extension → *Create Pull Request*.

Base = `main`, compare = your branch. Paste this description:

```
## What
3 Playwright (TypeScript) tests for Authentication > Login on demo.subexpert.com
- TC01 positive: valid login
- TC02 negative: unknown user / wrong password
- TC03 boundary/UI: masked password, empty form, 500-character input

## How to run
cd SQE/SubExpert-QA-Platform/1-ui-web/playwright-ui
npm install && npx playwright install chromium
copy .env.example .env   (then add your own credentials)
npx playwright test

## Also changed
- Added .gitignore and stopped tracking node_modules (it was committed; ~213 MB)

## Reviewer checklist
- [ ] No passwords / .env / node_modules in "Files changed"
- [ ] Tests run on my machine
- [ ] Test names and comments are clear
```

Then use the **Reviewers** panel on the right to request your groupmates.

---

## 8. Groupmates: pull, run, review, approve

Everyone needs the invitation accepted (section 1, step 5) and a clone of LEARN (section 2, steps 1–3).

### Get and run the branch

```bash
git status                      # should say "working tree clean"; if not: git stash
git fetch origin
git switch feature/<author-name>-login-tests
cd SQE/SubExpert-QA-Platform/1-ui-web/playwright-ui
npm install
npx playwright install chromium
```

Create your own `.env` (copy `.env.example` as in section 3) with **your own** SubExpert credentials. Never ask the author to send theirs in chat, and never commit `.env`.

```bash
npx playwright test
npm run report
```

Tip: if a classmate's earlier `main` clone still has the old tracked `node_modules`, switching to this branch simply removes it from Git's view; `npm install` recreates it.

### Review and approve (on GitHub, or in VS Code via *GitHub Pull Requests*)

1. Open the PR → **Files changed**.
2. Hover a line → blue **+** to leave a comment. Check: no secrets, locators only in `LoginLocators.ts`, assertions exist, comments make sense.
3. Click **Review changes** (top right) and choose:
   - **Approve** — tests ran on your machine and the code is fine, or
   - **Request changes** — explain what to fix, or
   - **Comment** — questions only.
4. **Submit review.**

You cannot approve your own PR. If changes are requested, the author fixes the files and runs:

```bash
git add .
git commit -m "fix(login): address review comments"
git push
```

The PR updates automatically. Merge (**Merge pull request**) only after the required approvals or your teacher's go-ahead; the author or teacher normally clicks it.

### After the merge — keep your computer in sync

```bash
git switch main
git pull
git branch -d feature/<your-name>-login-tests
```

---

## 9. Troubleshooting

| Problem | Fix |
|---|---|
| `repository not found` on clone | Accept the collaborator invitation; make sure you are signed in to the right GitHub account |
| `Permission denied` / auth loop on push | Sign out/in via VS Code **Accounts** (bottom-left), or run `gh auth login` |
| `Executable doesn't exist ... chromium` | `npx playwright install chromium` |
| Tests do not show in the VS Code Testing panel | Open the **`playwright-ui` folder itself** (File → Open Folder), not a parent folder |
| TC01 shows "skipped" | `.env` is missing or empty → section 3 step 5 |
| All 3 skipped with a captcha message | Section 5 |
| `git status` shows thousands of `node_modules` changes | You skipped `git rm -r --cached node_modules` → section 3 step 3 |
| You committed `.env` by mistake | **Change that password immediately**, then ask for help removing it from history (deleting the file in a new commit is not enough) |
| Pushed to `main` by mistake | Tell your teacher; do not try to fix it with force-push |

---

## 10. Optional: tidy the old Selenium project (Java)

Only needed if your teacher wants the Selenium project in `1-ui-web/selenium-legacy` too, or if you open it in VS Code and see red package errors. (These edits were not compiled here — they are mechanical.) VS Code needs the **Extension Pack for Java** and Maven.

Folder and `package` line must match. From the project root:

```bash
mkdir -p src/main/java/utilities src/test/java/tests
git mv src/main/java/DriverFactory.java src/main/java/utilities/DriverFactory.java
git mv src/test/java/LoginTests.java src/test/java/tests/LoginTests.java
git rm src/main/java/org/example/Main.java src/main/java/pages/RegisterTests.java
```

Then edit by hand:

- In `LoginTests.java` change `package test;` to `package tests;`
- In `LoginTests.java` remove the hard-coded username/password; read them with `System.getenv("SUBEXPERT_USERNAME")` and `System.getenv("SUBEXPERT_PASSWORD")`
- Replace `Assert.assertTrue(true)` with a real check (for example that the `UserName` field is no longer displayed)
- Add `.idea/` to `.gitignore` and run `git rm -r --cached .idea` (IDE settings should not be shared)
- Add a `maven-surefire-plugin` section to `pom.xml` pointing to a `testng.xml`, so `mvn test` runs the same way in VS Code and on groupmates' machines
