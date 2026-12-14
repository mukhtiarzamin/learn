import { test, expect } from '@playwright/test';

const LOGIN_URL = 'https://demo.subexpert.com';
const USERNAME = 'saadbinzahid1';
const PASSWORD = 'javacoding';

test.describe('SubExpert Login Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(LOGIN_URL);
  });

  test('renders login fields, submit button, and account links', async ({ page }) => {
    await expect(page.getByLabel('User Name')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Log in' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Forgot/Reset Password' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sign Up' })).toBeVisible();
  });

  test('opens Forgot/Reset Password view when clicked', async ({ page }) => {
    await page.getByRole('link', { name: 'Forgot/Reset Password' }).click();
    await expect(page.locator('#body')).not.toBeEmpty();
  });

  test('opens Sign Up view when clicked', async ({ page }) => {
    await page.getByRole('link', { name: 'Sign Up' }).click();
    await expect(page.locator('#body')).not.toBeEmpty();
  });

  test('logs in with valid credentials and displays student dashboard', async ({ page }) => {
    await page.getByLabel('User Name').fill(USERNAME);
    await expect(page.getByLabel('User Name')).toHaveValue(USERNAME);

    await page.getByLabel('Password').fill(PASSWORD);
    await expect(page.getByLabel('Password')).toHaveValue(PASSWORD);

    await page.getByRole('button', { name: 'Log in' }).click();

    // Verify authenticated state: title, user greeting, dashboard heading, and Log off option
    await expect(page).toHaveTitle(/LXP Product/i);
    await expect(page.getByText(`Hi, ${USERNAME}!`)).toBeVisible();
    await expect(page.getByText(/Welcome!\s*saad bin zahid/i)).toBeVisible();
    await expect(page.getByText(/STUDENT DASHBOARD/i)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log off' })).toBeVisible();
  });
});