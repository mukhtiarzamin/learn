import { Locator, Page, expect } from '@playwright/test';
import { LOGIN_LOCATORS } from '../locators/LoginLocators';
import { ROUTES } from '../../../common/constants/routes';
import { LoginUserDto } from '../../../common/dto/LoginUserDto';
import { ENV } from '../../../core/config/env';

/** Page Object: knows HOW to interact with the login screen (no assertions here). */
export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;
  readonly captcha: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.locator(LOGIN_LOCATORS.username);
    this.passwordInput = page.locator(LOGIN_LOCATORS.password);
    // .or() = "CSS version OR the legacy XPath version"; .first() avoids strict-mode clashes
    this.submitButton = page
      .locator(LOGIN_LOCATORS.submitCss)
      .or(page.locator(`xpath=${LOGIN_LOCATORS.submitXPath}`))
      .first();
    // Error = a known error element OR any visible text that says the login was refused.
    this.errorMessage = page
      .locator(LOGIN_LOCATORS.errorMessage)
      .or(page.getByText(/invalid|incorrect|wrong (user|pass)|login failed|not (found|exist)|try again/i))
      .first();
    this.captcha = page.locator(LOGIN_LOCATORS.captcha).first();
  }

  /** Open the login page and wait until the form is really there. */
  async open(): Promise<void> {
    await this.page.goto(ROUTES.LOGIN);
    await expect(this.usernameInput).toBeVisible();
  }

  async fillCredentials(user: LoginUserDto): Promise<void> {
    await this.usernameInput.fill(user.username);
    await this.passwordInput.fill(user.password);
  }

  async submit(): Promise<void> {
    // Optional human-in-the-loop captcha support (see README.md): only when MANUAL_CAPTCHA=true
    if (ENV.manualCaptcha && (await this.isCaptchaVisible())) {
      await this.pauseForManualCaptcha();
    }
    await this.submitButton.click();
  }

  async login(user: LoginUserDto): Promise<void> {
    await this.fillCredentials(user);
    await this.submit();
  }

  /** True if a captcha widget is currently visible on the page. */
  async isCaptchaVisible(): Promise<boolean> {
    return this.captcha.isVisible();
  }

  /** Short description of whatever matched the captcha selector (for clear skip messages). */
  async describeCaptcha(): Promise<string> {
    try {
      const html = await this.captcha.evaluate((el) => el.outerHTML.slice(0, 160));
      return html.replace(/\s+/g, ' ');
    } catch {
      return '(could not read element)';
    }
  }

  /**
   * Manual captcha helper. Only works with `--headed`.
   * Opens the Playwright Inspector: solve the captcha yourself, then click "Resume".
   */
  async pauseForManualCaptcha(): Promise<void> {
    await this.page.pause();
  }
}
