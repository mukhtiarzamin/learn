import { test, expect } from '@playwright/test';

const VALID_SAMPLE_URL =
  process.env.ASSIGNMENT_URL ||
  'https://raw.githubusercontent.com/mukhtiarzamin/learn/main/SQE/JUnitExamples/README.md';
const BROKEN_ASSIGNMENT_URL =
  'https://raw.githubusercontent.com/mukhtiarzamin/learn/main/SQE/NON_EXISTENT_ASSIGNMENT.pdf';
const PRIVATE_SHAREPOINT_URL =
  'https://pern-my.sharepoint.com/:b:/g/personal/mukhtiar_cuiatd_edu_pk/IQCmlZK7J7kHTZvgqNZNR2r7ATGasfkzEB85NSk0Q9Sp4B4?e=cJZRcF';

const STRICT_HTTP_URL_REGEX = /^https?:\/\/[^\s]+$/i;
const ALLOWED_EXTENSION_REGEX = /\.(pdf|md|docx?|txt)$/i;

test.describe('SubExpert SQE Assignment Module - 5 Edge-Case Scenarios', () => {
  test('Authenticated UI check: assignment settings and review rubric display correctly', async ({
    page,
  }) => {
    const username = process.env.SUBEXPERT_USERNAME;
    const password = process.env.SUBEXPERT_PASSWORD;
    test.skip(
      !username || !password,
      'Set SUBEXPERT_USERNAME and SUBEXPERT_PASSWORD to run authenticated UI check'
    );

    await page.goto('/Account/Login', { waitUntil: 'domcontentloaded' });
    await page.locator('#UserName').fill(username!);
    await page.locator('#Password').fill(password!);
    await page.locator('input[type="submit"][value="Log in"]').click();
    await expect(page.getByRole('link', { name: 'Log off' })).toBeVisible();

    await page.goto('/Tasks/AssignmentsOfSubject/Software-Quality-Engineering', {
      waitUntil: 'domcontentloaded',
    });

    await expect(page.getByText('10 marks, 60 minutes in 48 Hrs').first()).toBeVisible();
    await expect(page.getByText('JMeterTASK002', { exact: true })).toBeVisible();

    const reviewButton = page.getByText('Set Questions (1)');
    await expect(reviewButton).toBeVisible();
    await reviewButton.click();

    const reviewSection = page.locator('#ReviewQs_111');
    await expect(reviewSection).toBeVisible();
    await expect(reviewSection).toContainText('Correct identification of issues');
    await expect(reviewSection).toContainText('40%');
  });

  test('TC1 - unauthenticated request to assignments module redirects to login', async ({
    request,
  }) => {
    const response = await request.get('/Tasks/AssignmentsOfSubject/Software-Quality-Engineering', {
      maxRedirects: 0,
    });

    expect(response.status()).toBe(302);
    const location = response.headers()['location'] || '';
    expect(location).toContain('/Account/Login');
    expect(location).toContain('Software-Quality-Engineering');
  });

  test('TC2 - empty, whitespace-only, and non-HTTP protocol links are rejected', async () => {
    const invalidInputs = [
      '',
      '   ',
      'ftp://files.subexpert.com/assignment1.pdf',
      'javascript:alert(1)',
      'C:\\Users\\Student\\assignment.pdf',
    ];

    for (const input of invalidInputs) {
      const trimmed = input.trim();
      const isValid = trimmed.length > 0 && STRICT_HTTP_URL_REGEX.test(trimmed);
      expect(isValid, `Expected invalid link to be rejected: "${input}"`).toBe(false);
    }
  });

  test('TC3 - broken or missing (404) assignment link fails reachability check', async ({
    request,
  }) => {
    expect(BROKEN_ASSIGNMENT_URL).toMatch(STRICT_HTTP_URL_REGEX);

    const response = await request.get(BROKEN_ASSIGNMENT_URL);
    expect(response.status()).toBe(404);
    expect(response.ok()).toBe(false);
  });

  test('TC4 - private or restricted link returns 401/403 or login redirect without access', async ({
    request,
  }) => {
    const response = await request.get(PRIVATE_SHAREPOINT_URL, { maxRedirects: 0 });
    const status = response.status();
    const location = (response.headers()['location'] || '').toLowerCase();

    const isRestricted =
      status === 401 ||
      status === 403 ||
      ((status === 301 || status === 302) &&
        (location.includes('login') || location.includes('sharepoint')));

    expect(isRestricted).toBe(true);
  });

  test('TC5 - disallowed file extensions are rejected and trailing spaces require trimming', async ({
    request,
  }) => {
    const dangerousUrl = 'https://example.com/submission/malware.exe';
    expect(ALLOWED_EXTENSION_REGEX.test(dangerousUrl)).toBe(false);
    expect(ALLOWED_EXTENSION_REGEX.test(VALID_SAMPLE_URL)).toBe(true);

    const trailingSpaceUrl = `${VALID_SAMPLE_URL}   `;
    expect(/\s+$/.test(trailingSpaceUrl)).toBe(true);
    expect(STRICT_HTTP_URL_REGEX.test(trailingSpaceUrl)).toBe(false);

    const trimmedUrl = trailingSpaceUrl.trim();
    expect(STRICT_HTTP_URL_REGEX.test(trimmedUrl)).toBe(true);
    const response = await request.get(trimmedUrl);
    expect(response.status()).toBe(200);
  });
});
