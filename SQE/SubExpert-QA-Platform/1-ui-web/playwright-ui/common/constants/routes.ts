/**
 * Application routes (paths only - the domain comes from baseURL in playwright.config.ts).
 * The legacy Selenium test opened the site root and found the login form there,
 * so LOGIN is '/'. If the site redirects to /Account/Login, that is fine too.
 */
export const ROUTES = {
  HOME: '/',
  LOGIN: '/',
  REGISTER: '/Account/Register',
} as const;
