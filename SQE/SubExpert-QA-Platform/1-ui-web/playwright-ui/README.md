# SubExpert SQE Assignment Validation (Playwright)

Automated Playwright test suite for verifying the SubExpert SQE Assignments module (`https://demo.subexpert.com/Tasks/AssignmentsOfSubject/Software-Quality-Engineering`) and assignment submission link validation rules.

## Test Cases (`tests/assignment-validation.spec.ts`)

| Test Case | What It Verifies |
| --- | --- |
| **Authenticated UI Check** | Logs into `demo.subexpert.com` when `SUBEXPERT_USERNAME` and `SUBEXPERT_PASSWORD` are set, opens SQE Assignments, and verifies the assignment guidelines load. |
| **TC1 - Max File Size (<= 5 MB)** | Verifies the uploaded/linked assignment file size is greater than 0 bytes and at most 5 MB (`5242880` bytes). |
| **TC2 - Valid & Reachable Link** | Verifies the provided link matches a valid `http/https` URL format, returns `200 OK`, and renders non-empty content. |
| **TC3 - Question-Aligned Content** | Verifies the assignment file content contains the expected question keywords (`QUESTION_KEYWORDS`). |
| **TC4 - Public (Non-Private) Link** | Verifies the link does not return `401`/`403`, redirect to a login wall, or prompt for sign-in/access. |
| **TC5 - Leading Spaces Check** | Verifies the submitted link has no leading spaces and confirms leading-space URLs fail strict validation before trimming. |

## How to Run

```powershell
cd SQE/SubExpert-QA-Platform/1-ui-web/playwright-ui

# Run validation test cases (TC1-TC5)
.\node_modules\node\bin\node.exe .\node_modules\@playwright\test\cli.js test

# Include authenticated SubExpert UI check
$env:SUBEXPERT_USERNAME='your-username'
$env:SUBEXPERT_PASSWORD='your-password'
.\node_modules\node\bin\node.exe .\node_modules\@playwright\test\cli.js test
```

If Node.js is installed globally on your `PATH`, you can also run:

```bash
npx playwright test
```

## Optional Environment Variables

- `ASSIGNMENT_URL` — Assignment link to validate
- `QUESTION_KEYWORDS` — Comma-separated keywords expected in the file content
- `MAX_FILE_SIZE_BYTES` — Maximum allowed file size in bytes (default: `5242880`)
- `SUBEXPERT_USERNAME` / `SUBEXPERT_PASSWORD` — Credentials for the authenticated UI guidelines test
