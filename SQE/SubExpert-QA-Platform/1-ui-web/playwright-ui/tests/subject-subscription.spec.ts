import { test, expect } from '@playwright/test';

const LOGIN_URL = 'https://demo.subexpert.com';
const SUBJECT_URL = 'https://demo.subexpert.com/Subjects/ViewSubject/Programming-Fundamentals';
const USERNAME = 'saadbinzahid1';
const PASSWORD = 'javacoding';
const CLASS_NAME = 'FA19-BSE2E-PF';

test.describe('Subject Subscription Flow', () => {
  test('subscribes student to Programming Fundamentals and verifies active status', async ({ page }) => {
    // 1. Log in
    await page.goto(LOGIN_URL);
    await page.getByLabel('User Name').fill(USERNAME);
    await page.getByLabel('Password').fill(PASSWORD);
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByText(`Hi, ${USERNAME}!`)).toBeVisible();

    // 2. Navigate to Programming Fundamentals subject page
    await page.goto(SUBJECT_URL);
    await expect(page.getByRole('heading', { name: /Programming Fundamentals/i }).first()).toBeVisible();

    // 3. Open Student Subscription modal via the banner Subscribe button
    await page.getByRole('button', { name: /Subscribe/i }).first().click();

    const subscriptionForm = page.locator('#stdSubForm');
    await expect(subscriptionForm).toBeVisible();

    // 4. Select class, keep Student Terms checked, and click Subscribe
    const classCheckbox = subscriptionForm
      .locator('tr', { hasText: CLASS_NAME })
      .locator('input[type="checkbox"]');
    await classCheckbox.check();

    await expect(subscriptionForm.locator('#IsAgreed')).toBeChecked();
    await subscriptionForm.locator('input[type="submit"][value="Subscribe"]').click();

    // Reload to clear the pop-up/modal
    await page.waitForTimeout(1000);
    await page.reload();

    // 5. Expand course toolbar ('...') and verify Student Status button is present & clickable
    await page.locator('a[title="Toggle Course Toolbar"]').click();

    const studentStatusBtn = page.locator('#coursetoolbar a', { hasText: 'Student Status' });
    await expect(studentStatusBtn).toBeVisible();
    await studentStatusBtn.click();

    await expect(
      page.getByText(/Your student subscription is ACTIVE for this subject\./i)
    ).toBeVisible();
    await expect(page.getByRole('button', { name: /Un-Subscribe/i })).toBeVisible();
  });
});
