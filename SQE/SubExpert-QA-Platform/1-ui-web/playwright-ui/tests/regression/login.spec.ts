import { test } from '@playwright/test';
import { LoginPage } from '../../domains/authentication/pages/LoginPage';
import { LoginValidator } from '../../domains/authentication/validators/LoginValidator';
import { ENV, hasCredentials } from '../../core/config/env';

/**
 * Module under test: AUTHENTICATION (Login) on https://demo.subexpert.com
 *
 *  TC01  Positive         valid username + password          -> user gets in
 *  TC02  Negative         unknown user + wrong password      -> refused, error shown
 *  TC03  Boundary / UI    controls + masking, empty input, 500-character input
 *
 * Run all:      npx playwright test
 * Run smoke:    npx playwright test --grep @smoke
 */
test.describe('Authentication > Login', () => {
  let loginPage: LoginPage;
  let validator: LoginValidator;

  // Runs before EVERY test: fresh page objects + open the login screen.
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    validator = new LoginValidator(page, loginPage);

    await loginPage.open();

    // Captcha barrier: we never try to "break" a captcha. Either a human solves it
    // (MANUAL_CAPTCHA=true + --headed) or the test is skipped with a clear reason.
    if (!ENV.manualCaptcha) {
      const captchaSeen = await loginPage.isCaptchaVisible();
      test.skip(
        captchaSeen,
        'Captcha-like element found: ' +
          (captchaSeen ? await loginPage.describeCaptcha() : '') +
          ' | Ask the site owner to disable it for the test account, or run headed with MANUAL_CAPTCHA=true (see README.md).',
      );
    }
  });

  // ---------------------------------------------------------------------------
  // TC01 - POSITIVE: a valid user can log in
  // ---------------------------------------------------------------------------
  test('TC01 [positive] valid credentials log the user in', { tag: '@smoke' }, async () => {
    // Credentials come from the git-ignored .env file - never hard-code them!
    test.skip(!hasCredentials(), 'Set SUBEXPERT_USERNAME and SUBEXPERT_PASSWORD in your .env file.');

    await loginPage.login({ username: ENV.username, password: ENV.password });

    // Expected: login form disappears and no server error is displayed
    await validator.verifyLoginSuccess();
  });

  // ---------------------------------------------------------------------------
  // TC02 - NEGATIVE: invalid credentials are rejected
  // ---------------------------------------------------------------------------
  test('TC02 [negative] invalid credentials are rejected with an error', { tag: '@regression' }, async () => {
    // We deliberately use a NON-EXISTING user. Repeated wrong passwords for a REAL account
    // (like yours) could lock that account and break TC01 for you and your groupmates.
    await loginPage.login({
      username: `no_such_user_${Date.now()}`,
      password: 'Wrong@Pass123',
    });

    // Expected: still on the login form, an error message is visible, no crash
    await validator.verifyLoginRejected();
  });

  // ---------------------------------------------------------------------------
  // TC03 - BOUNDARY / UI VALIDATION: controls, empty input, over-long input
  // ---------------------------------------------------------------------------
  test('TC03 [boundary/UI] form controls, empty input and 500-character input', { tag: '@regression' }, async () => {
    await test.step('UI: username, password and button are visible; password is masked', async () => {
      await validator.verifyLoginFormUi();
    });

    await test.step('Boundary (minimum): submitting an EMPTY form is blocked by the browser', async () => {
      await loginPage.submit();
      await validator.verifyEmptySubmitBlocked();
    });

    await test.step('Boundary (maximum): 500-character username/password is handled gracefully', async () => {
      await loginPage.open(); // reload to start from a clean form
      const tooLong = 'A'.repeat(500);
      await loginPage.login({ username: tooLong, password: tooLong });

      // Expected: rejected like any wrong login - NOT a crash / unhandled exception page
      await validator.verifyLoginRejected();
    });
  });
});
