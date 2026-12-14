import { expect, test as setup } from '@playwright/test';
import { AUTH_FILE } from '../playwright.config';

setup('log in', async ({ page }) => {
  const user = process.env.SUBEXPERT_USER;
  const pass = process.env.SUBEXPERT_PASS;
  if (!user || !pass) throw new Error('Set SUBEXPERT_USER and SUBEXPERT_PASS in .env');

  await page.goto('/Account/Login');
  await page.locator('#UserName').fill(user);
  await page.locator('#Password').fill(pass);
  await page.getByRole('button', { name: 'Log in' }).click();

  await expect(page.getByRole('link', { name: 'Log off' })).toBeVisible();
  await page.context().storageState({ path: AUTH_FILE });
});
