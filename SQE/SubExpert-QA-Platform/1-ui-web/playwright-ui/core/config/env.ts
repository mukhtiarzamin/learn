import path from 'path';
import dotenv from 'dotenv';

// Read playwright-ui/.env (if it exists). Missing file is fine: variables can also
// come from the real environment (e.g. CI).
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const ENV = {
  baseUrl: process.env.BASE_URL || 'https://demo.subexpert.com',
  username: process.env.SUBEXPERT_USERNAME || '',
  password: process.env.SUBEXPERT_PASSWORD || '',
  /** true = when a captcha shows up in a headed run, pause so a human can solve it */
  manualCaptcha: (process.env.MANUAL_CAPTCHA || '').toLowerCase() === 'true',
};

export const hasCredentials = (): boolean =>
  ENV.username !== '' &&
  ENV.password !== '' &&
  ENV.username !== 'your_username_here' &&
  ENV.password !== 'your_password_here';

