import { Page, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { LOGIN_LOCATORS } from '../locators/LoginLocators';

/** Validators hold the assertions, so tests read like plain English (teacher's Layer 7). */
export class LoginValidator {
  constructor(
    private readonly page: Page,
    private readonly loginPage: LoginPage,
  ) {}

  /** Login worked: the login form is gone and no server error page is shown. */
  async verifyLoginSuccess(): Promise<void> {
    await expect(this.loginPage.usernameInput).toBeHidden();
    await expect(this.loginPage.passwordInput).toBeHidden();
    await this.verifyNoServerError();

    if (LOGIN_LOCATORS.loggedInMarker) {
      await expect(this.page.locator(LOGIN_LOCATORS.loggedInMarker)).toBeVisible();
    }
  }

  /** Login was refused: still on the form, an error is shown, not a crash. */
  async verifyLoginRejected(): Promise<void> {
    await expect(this.loginPage.usernameInput).toBeVisible();
    await expect(this.loginPage.errorMessage).toBeVisible();
    await this.verifyNoServerError();
  }

  /**
   * Empty submit: the username field is marked `required`, so the BROWSER blocks the form
   * with its own pop-up bubble (that bubble is not page HTML). We check the browser's
   * own validation state instead of looking for an error element.
   */
  async verifyEmptySubmitBlocked(): Promise<void> {
    await expect(this.loginPage.usernameInput).toBeVisible();
    await expect(this.loginPage.usernameInput).toHaveAttribute('required', '');
    const missing = await this.loginPage.usernameInput.evaluate(
      (el) => (el as HTMLInputElement).validity.valueMissing,
    );
    expect(missing, 'browser should flag the empty username as missing').toBe(true);
    await this.verifyNoServerError();
  }

  /** The login screen shows its essential controls and hides the password. */
  async verifyLoginFormUi(): Promise<void> {
    await expect(this.loginPage.usernameInput).toBeVisible();
    await expect(this.loginPage.passwordInput).toBeVisible();
    await expect(this.loginPage.submitButton).toBeVisible();
    await expect(this.loginPage.submitButton).toBeEnabled();
    // Typed password must be masked, never shown as plain text
    await expect(this.loginPage.passwordInput).toHaveAttribute('type', 'password');
  }

  /** Guard against unhandled exceptions / yellow ASP.NET error pages. */
  async verifyNoServerError(): Promise<void> {
    await expect(this.page.locator('body')).not.toContainText(
      /server error|runtime error|unhandled exception|stack trace/i,
    );
  }
}
