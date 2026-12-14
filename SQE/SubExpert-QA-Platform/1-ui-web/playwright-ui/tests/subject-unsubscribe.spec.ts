import { test, expect } from '@playwright/test';

const LOGIN_URL = 'https://demo.subexpert.com';
const SUBJECT_URL = 'https://demo.subexpert.com/Subjects/ViewSubject/Programming-Fundamentals';
const USERNAME = 'saadbinzahid1';
const PASSWORD = 'javacoding';

test.describe('Subject Unsubscribe Flow', () => {
  test('unsubscribes student from Programming Fundamentals and restores Subscribe button', async ({ page }) => {
    // 1. Log in
    await page.goto(LOGIN_URL);
    await page.getByLabel('User Name').fill(USERNAME);
    await page.getByLabel('Password').fill(PASSWORD);
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByText(`Hi, ${USERNAME}!`)).toBeVisible();

    // 2. Navigate to Programming Fundamentals subject page
    await page.goto(SUBJECT_URL);
    await expect(page.getByRole('heading', { name: /Programming Fundamentals/i }).first()).toBeVisible();

    // 3. Click Toggle Course Toolbar ('...') to reveal Student Status button
    await page.locator('a[title="Toggle Course Toolbar"]').click();

    // 4. Click Student Status button to open the status/unsubscribe modal
    const studentStatusBtn = page.locator('#coursetoolbar a[title="Un-Subscribe"]');
    await expect(studentStatusBtn).toBeVisible();
    await studentStatusBtn.click();

    // 5. Verify active subscription message and click Un-Subscribe inside #unsubsForm
    const unsubForm = page.locator('#unsubsForm');
    await expect(unsubForm).toBeVisible();
    await expect(
      unsubForm.getByText(/Your student subscription is ACTIVE for this subject\./i)
    ).toBeVisible();

    await unsubForm.locator('input[type="submit"][value="Un-Subscribe"]').click();

    // Reload to clear modal/AJAX state and reflect unsubscribed status cleanly
    await page.waitForTimeout(1000);
    await page.reload();

    // 6. Verify Subscribe button reappears and unsubscribed banner text is shown
    await expect(
      page.locator('button.w3-sebutton', { hasText: 'Subscribe' }).first()
    ).toBeVisible();
    await expect(
      page.getByText(/You are not a student in any class of this course/i).first()
    ).toBeVisible();
  });
});
  