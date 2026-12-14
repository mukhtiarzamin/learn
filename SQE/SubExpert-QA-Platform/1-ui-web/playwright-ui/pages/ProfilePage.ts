import { Locator, Page } from '@playwright/test';

export interface ProfileValues {
  firstName: string;
  lastName: string;
  phone: string;
  city: string;
  province: string;
  zip: string;
  country: string;
}

/** Profile Settings (Account/ProfileHome). */
export class ProfilePage {
  readonly firstName: Locator;
  readonly phone: Locator;
  readonly zip: Locator;
  readonly lastName: Locator;
  readonly city: Locator;
  readonly province: Locator;
  readonly country: Locator;
  readonly saveButton: Locator;

  constructor(readonly page: Page) {
    this.firstName = page.locator('#AccountDetails_FirstName');
    this.phone = page.locator('#AccountDetails_PhoneNumber');
    this.zip = page.locator('#AccountDetails_ZipCode');
    this.lastName = page.locator('#AccountDetails_LastName');
    this.city = page.locator('#AccountDetails_City');
    this.province = page.locator('#AccountDetails_Province');
    this.country = page.locator('#AccountDetails_CountryId');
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

  /** The editable fields the tests may change, keyed by name. */
  get fields(): Record<keyof ProfileValues, Locator> {
    return {
      firstName: this.firstName,
      lastName: this.lastName,
      phone: this.phone,
      city: this.city,
      province: this.province,
      zip: this.zip,
      country: this.country,
    };
  }

  /** Values as stored on the server (fresh page load). */
  async stored(): Promise<ProfileValues> {
    await this.goto();
    const out = {} as ProfileValues;
    for (const [name, field] of Object.entries(this.fields)) {
      out[name as keyof ProfileValues] = await field.inputValue();
    }
    return out;
  }

  /** Writes the given values into the form and saves. */
  async restore(values: ProfileValues): Promise<void> {
    for (const [name, field] of Object.entries(this.fields)) {
      await field.fill(values[name as keyof ProfileValues]);
    }
    await this.save();
  }
}
