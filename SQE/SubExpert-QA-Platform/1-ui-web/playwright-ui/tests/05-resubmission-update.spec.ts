import { test, expect } from '@playwright/test';
import { ASSIGNMENT_CONFIG } from './assignment.locators';

const { assignmentUrl, fields, messages, testData } = ASSIGNMENT_CONFIG;

test('updates existing submission when link and description are edited and resubmitted', async ({ page }) => {
  await page.goto(assignmentUrl);

  await page.getByLabel(fields.submissionLinkLabel).fill(testData.updatedLink);
  await page.getByLabel(fields.descriptionLabel).fill(testData.updatedDescription);
  await page.getByRole('button', { name: fields.submitButtonName }).click();

  await expect(page.getByText(messages.updatedText)).toBeVisible();
  await expect(page.getByLabel(fields.submissionLinkLabel)).toHaveValue(testData.updatedLink);
});