import { Locator, Page } from '@playwright/test';

/** Profile Settings (Account/ProfileHome). */
export class ProfilePage {
  readonly firstName: Locator;
  readonly phone: Locator;
  readonly zip: Locator;
  readonly saveButton: Locator;

  constructor(readonly page: Page) {
    this.firstName = page.locator('#AccountDetails_FirstName');
    this.phone = page.locator('#AccountDetails_PhoneNumber');
    this.zip = page.locator('#AccountDetails_ZipCode');
    this.saveButton = page.getByRole('button', { name: 'Save Changes' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/Account/ProfileHome');
    await this.firstName.waitFor();
  }

  /** Clicks Save Changes, waits for the server to answer and returns its HTTP status. */
  async save(): Promise<number> {
    const answered = this.page.waitForResponse((r) => r.url().includes('/Account/UpdateProfile'));
    await this.saveButton.click();
    const status = (await answered).status();
    await this.page.waitForLoadState('networkidle');
    return status;
  }

  /** Values as stored on the server (fresh page load). */
  async stored(): Promise<{ firstName: string; phone: string; zip: string }> {
    await this.goto();
    return {
      firstName: await this.firstName.inputValue(),
      phone: await this.phone.inputValue(),
      zip: await this.zip.inputValue(),
    };
  }
}
