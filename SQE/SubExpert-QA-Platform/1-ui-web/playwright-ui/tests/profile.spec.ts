import { expect, test } from '@playwright/test';
import { ProfilePage } from '../pages/ProfilePage';

// Tests that save to the real account remember the stored values first and put
// them back afterwards, even when an assertion fails. Tests in this file run one
// after another in a single worker so two saves never overwrite each other's backup.
test.describe.configure({ mode: 'default' });

test.describe('Profile Settings', () => {
  let profile: ProfilePage;
  let original: { firstName: string; phone: string; zip: string };

  test.beforeEach(async ({ page }) => {
    profile = new ProfilePage(page);
    original = await profile.stored();
  });

  test.afterEach(async () => {
    const now = await profile.stored();
    if (now.firstName === original.firstName && now.phone === original.phone && now.zip === original.zip) return;
    await profile.firstName.fill(original.firstName);
    await profile.phone.fill(original.phone);
    await profile.zip.fill(original.zip);
    await profile.save();
    expect(await profile.stored(), 'profile restored to its original values').toEqual(original);
  });

  test('phone number and zip code reject text that is not a phone number or zip code', async () => {
    await profile.phone.fill('phone-xyz-??');
    await profile.zip.fill('zip-@@##');
    await profile.save();

    const saved = await profile.stored();
    expect(saved.phone, 'invalid phone must not be stored').not.toBe('phone-xyz-??');
    expect(saved.zip, 'invalid zip must not be stored').not.toBe('zip-@@##');
  });

  test('a whitespace-only first name is rejected like an empty one', async () => {
    await profile.firstName.fill('   ');
    await profile.save();

    expect((await profile.stored()).firstName.trim(), 'blank first name must not be stored').not.toBe('');
  });

  test('every form label is tied to its field (clicking a label focuses the field)', async ({ page }) => {
    await profile.goto();
    const fields: Array<[string, string]> = [
      ['First Name', '#AccountDetails_FirstName'],
      ['Last Name', '#AccountDetails_LastName'],
      ['Phone Number', '#AccountDetails_PhoneNumber'],
      ['City', '#AccountDetails_City'],
      ['User Name', '#AccountDetails_UserName'],
    ];
    const broken: string[] = [];
    for (const [label, selector] of fields) {
      await page.getByText(label, { exact: true }).first().click();
      const focused = await page.locator(selector).evaluate((el) => el === document.activeElement);
      if (!focused) broken.push(label);
    }
    expect(broken, 'labels that do not focus their field').toEqual([]);
  });
});
