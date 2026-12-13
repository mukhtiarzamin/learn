/**
 * ALL selectors for the Login screen live here (teacher's "locator segregation" rule).
 * If the website's HTML changes, this is the ONLY file you need to edit.
 *
 * Source of these selectors: the ids (UserName, Password) and the submit-button XPath
 * from the legacy Selenium LoginPage.java, plus common ASP.NET MVC conventions for errors.
 * If a test fails with "locator not found", re-check the selector in the browser
 * (see README.md -> "Finding the right selector").
 */
export const LOGIN_LOCATORS = {
  username: '#UserName',
  password: '#Password',

  // Submit button: an <input type="submit"> or <button type="submit"> inside the form.
  submitCss: 'form input[type="submit"], form button[type="submit"]',
  // Exact XPath copied from the legacy Selenium project - used as a fallback.
  submitXPath: '//*[@id="body"]/div[1]/div/form/div[2]/input[2]',

  // Where ASP.NET MVC / Bootstrap normally render validation or login-failed messages.
  errorMessage:
    '.validation-summary-errors, .field-validation-error, .alert-danger, [role="alert"]',

  // Typical captcha widgets (reCAPTCHA, hCaptcha, or a custom captcha image/field).
  captcha:
    'iframe[src*="recaptcha"], iframe[src*="hcaptcha"], .g-recaptcha, .h-captcha, [id*="captcha" i], img[src*="captcha" i]',

  // OPTIONAL stronger check: a selector that only exists AFTER login (e.g. a "Logout" link
  // or the dashboard heading). Leave '' until you have inspected the real page.
  loggedInMarker: '',
} as const;
