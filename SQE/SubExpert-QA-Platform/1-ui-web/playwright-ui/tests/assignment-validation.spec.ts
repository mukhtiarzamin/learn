import { test, expect } from '@playwright/test';

const ASSIGNMENT_URL =
  process.env.ASSIGNMENT_URL ||
  'https://raw.githubusercontent.com/mukhtiarzamin/learn/main/SQE/JUnitExamples/README.md';
const LEADING_SPACE_URL = process.env.LEADING_SPACE_URL || `   ${ASSIGNMENT_URL}`;
const MAX_FILE_SIZE_BYTES = Number(process.env.MAX_FILE_SIZE_BYTES || 5 * 1024 * 1024);
const QUESTION_KEYWORDS = (process.env.QUESTION_KEYWORDS || 'JUnit,Test,Student')
  .split(',')
  .map((keyword) => keyword.trim())
  .filter(Boolean);

const STRICT_HTTP_URL_REGEX = /^https?:\/\/[^\s]+$/i;

test.describe('SubExpert SQE Assignment Module & 5 Validation Test Cases', () => {
  test('SubExpert SQE assignment guidelines load when credentials are provided', async ({ page }) => {
    const username = process.env.SUBEXPERT_USERNAME;
    const password = process.env.SUBEXPERT_PASSWORD;
    test.skip(!username || !password, 'Set SUBEXPERT_USERNAME and SUBEXPERT_PASSWORD to run authenticated UI check');

    await page.goto('/Account/Login', { waitUntil: 'domcontentloaded' });
    await page.locator('#UserName').fill(username!);
    await page.locator('#Password').fill(password!);
    await page.locator('input[type="submit"][value="Log in"]').click();

    await expect(page.getByRole('link', { name: 'Log off' })).toBeVisible();

    await page.goto('/Tasks/AssignmentsOfSubject/Software-Quality-Engineering', {
      waitUntil: 'domcontentloaded',
    });

    const assignmentTitle = page.getByText(
      'Conceptual Understanding of Effective JUnit Test Writing',
      { exact: true }
    );
    await expect(assignmentTitle).toBeVisible();
    await assignmentTitle.click();

    const guidelines = page.locator('#guidelinesof_111');
    await expect(guidelines).toBeVisible();
    await expect(guidelines).toContainText('Submit the PDF file link against this assignment');
  });

  test('TC1 - uploaded assignment file size must not exceed 5MB', async ({ request }) => {
    const response = await request.get(ASSIGNMENT_URL);
    expect(response.status()).toBe(200);

    const contentLengthHeader = response.headers()['content-length'];
    const bodyBuffer = await response.body();
    const actualSizeBytes = contentLengthHeader ? Number(contentLengthHeader) : bodyBuffer.byteLength;

    expect(actualSizeBytes).toBeGreaterThan(0);
    expect(actualSizeBytes).toBeLessThanOrEqual(MAX_FILE_SIZE_BYTES);
  });

  test('TC2 - provided assignment link is valid and reachable', async ({ page, request }) => {
    expect(ASSIGNMENT_URL).toMatch(STRICT_HTTP_URL_REGEX);

    const response = await request.get(ASSIGNMENT_URL);
    expect(response.status()).toBe(200);

    await page.goto(ASSIGNMENT_URL, { waitUntil: 'domcontentloaded' });
    const bodyText = (await page.locator('body').innerText()).trim();
    expect(bodyText.length).toBeGreaterThan(0);
  });

  test('TC3 - file content matches the assignment question', async ({ request }) => {
    expect(QUESTION_KEYWORDS.length).toBeGreaterThan(0);

    const response = await request.get(ASSIGNMENT_URL);
    expect(response.status()).toBe(200);

    const contentLower = (await response.text()).toLowerCase();
    for (const keyword of QUESTION_KEYWORDS) {
      expect(contentLower, `Missing expected question keyword: ${keyword}`).toContain(
        keyword.toLowerCase()
      );
    }
  });

  test('TC4 - provided assignment link is public and not private', async ({ request }) => {
    const response = await request.get(ASSIGNMENT_URL, { maxRedirects: 0 });
    expect([401, 403]).not.toContain(response.status());

    const locationHeader = (response.headers()['location'] || '').toLowerCase();
    expect(locationHeader).not.toContain('/account/login');
    expect(locationHeader).not.toContain('login.microsoftonline.com');
    expect(locationHeader).not.toContain('accounts.google.com');

    const bodyLower = (await response.text()).toLowerCase();
    expect(bodyLower).not.toContain('sign in to your account');
    expect(bodyLower).not.toContain('you need access');
    expect(bodyLower).not.toContain('access denied');
  });

  test('TC5 - link must not have leading spaces (leading spaces caught)', async ({ request }) => {
    expect(/^\s+/.test(ASSIGNMENT_URL)).toBe(false);

    expect(/^\s+/.test(LEADING_SPACE_URL)).toBe(true);
    expect(STRICT_HTTP_URL_REGEX.test(LEADING_SPACE_URL)).toBe(false);

    const trimmedUrl = LEADING_SPACE_URL.trim();
    expect(STRICT_HTTP_URL_REGEX.test(trimmedUrl)).toBe(true);

    const response = await request.get(trimmedUrl);
    expect(response.status()).toBe(200);
  });
});
