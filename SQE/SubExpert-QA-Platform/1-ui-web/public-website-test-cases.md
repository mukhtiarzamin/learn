# SubExpert Public Website Test Cases

**Target:** https://demo.subexpert.com/  
**Scope:** Public website behavior that does not require an account. Login, sign-up, and assignment submission are out of scope.  
**Execution note:** These are manual test cases. The demo was only partially reachable during authoring; see the observations below.

## Test cases

### TC-PUB-001 — Load the home page

**Preconditions:** None.

**Steps:**
1. Open the target URL in a new browser session.
2. Inspect the header, main content, and footer.

**Expected result:** The Subject Expert home page loads without a browser error. The logo, Learn and Help navigation, search field, All Courses heading, and footer are visible.

### TC-PUB-002 — Return home using the logo

**Preconditions:** The home page or another public page is open.

**Steps:**
1. Select the Subject Expert logo.

**Expected result:** The browser navigates to the home page and the public home content is displayed.

### TC-PUB-003 — Open the Learn menu

**Preconditions:** The home page is open.

**Steps:**
1. Select Learn in the header.

**Expected result:** The Learn menu opens and presents its available course-related options without a JavaScript error.

### TC-PUB-004 — Browse the course list

**Preconditions:** The home page is open.

**Steps:**
1. Open the course list from the home page or Learn menu.
2. Inspect the available course cards or the empty-state message.
3. If a course is available, open it and use the browser Back button.

**Expected result:** Available courses are presented clearly, or an informative empty state is shown. Opening a course displays its public details, and Back returns to the course list.

### TC-PUB-005 — Search for a course

**Preconditions:** The home page is open and at least one course title is available.

**Steps:**
1. Enter the exact title of an available course in the header search field.
2. Activate the search control.
3. Repeat with a query that should not match any course.

**Expected result:** The matching query shows relevant results. The unmatched query shows a clear no-results state, without a broken page or uncaught browser error.

### TC-PUB-006 — Open Help

**Preconditions:** The home page is open.

**Steps:**
1. Select Help in the header.
2. Refresh the resulting page.

**Expected result:** The Help page loads on both initial navigation and refresh, with its help content visible and no server or browser error.

### TC-PUB-007 — Open public information pages

**Preconditions:** The home page is open.

**Steps:**
1. Select Who we are in the footer.
2. Return home and select Privacy Policy.
3. Return home and select Terms of Use.

**Expected result:** Each link opens its corresponding public information page, and the page title/content matches the selected link.

### TC-PUB-008 — Validate the contact form

**Preconditions:** The public Contact page is reachable.

**Steps:**
1. Open Write to Us from the footer.
2. Submit the form with all fields blank.
3. Enter malformed data in any email field and submit again.

**Expected result:** Required fields and malformed email values are identified with clear validation messages. Invalid input is not submitted. Do not send a real message as part of this test.

### TC-PUB-009 — Switch display mode

**Preconditions:** The home page is open.

**Steps:**
1. Select Switch Display Mode in the footer.
2. Navigate to another public page and return.

**Expected result:** The display mode changes visibly and remains consistent during public-page navigation. If the setting is not persistent by design, the page still remains usable after switching.

### TC-PUB-010 — Enable translation

**Preconditions:** The home page is open.

**Steps:**
1. Select Enable Translation in the footer.
2. Choose an available language, if prompted.
3. Inspect the page content and navigate to another public page.

**Expected result:** Translation controls are available, selected content is translated, and navigation remains functional. If translation is unavailable, the page provides a clear explanation.

### TC-PUB-011 — Open product links

**Preconditions:** The home page is open.

**Steps:**
1. Select each available product link in the footer.
2. Confirm the destination and whether it opens in the current tab or a new tab.

**Expected result:** Each product link opens its intended destination without an invalid URL or browser error.

## Authoring observations

- The home page was reachable and showed the Subject Expert header, Learn, Help, search, an All Courses heading, and public footer links.
- Selecting Learn raised `ReferenceError: navController is not defined` in the browser.
- Direct navigation to Help and Contact timed out during authoring. Their expected behavior is specified above but was not verified against the live demo.
- All cases remain **Not run**; the live demo was not stable enough to claim passing results.
