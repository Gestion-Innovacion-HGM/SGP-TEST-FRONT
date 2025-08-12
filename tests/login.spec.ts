import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:3001');
});

test('should load login page', async ({ page }) => {
  await expect(page.locator('input[name="email"]')).toBeVisible();
  await expect(page.locator('input[name="password"]')).toBeVisible();
});

test('should validate email input', async ({ page }) => {
  const emailInput = page.locator('input[name="email"]');
  const passwordInput = page.locator('input[name="password"]');

  // Probar con un formato de correo incorrecto
  await emailInput.fill('simonjt.s2001@gm');
  await passwordInput.fill('123456');
  await page.locator('button[type="submit"]').click();
  await expect(
    page.locator('div[aria-live="polite"]', {
      hasText: 'The email address is badly formatted.',
    })
  ).toBeVisible();
});

test('should validate password input', async ({ page }) => {
  const emailInput = page.locator('input[name="email"]');
  const passwordInput = page.locator('input[name="password"]');

  // Probar con un formato de correo incorrecto
  await emailInput.fill('admin@admin.com');
  await passwordInput.fill('123456');
  await page.locator('button[type="submit"]').click();
  await expect(
    page.locator('div[aria-live="polite"]', {
      hasText: 'Invalid credentials',
    })
  ).toBeVisible();
});

test('should login and redirect to admin page if role is admin', async ({
  page,
}) => {
  const emailInput = page.locator('input[name="email"]');
  const passwordInput = page.locator('input[name="password"]');

  await emailInput.fill('admin@admin.com');
  await passwordInput.fill('w#+7&pe6!TA&');
  await page.locator('button[type="submit"]').click();
  await expect(page).toHaveURL(/http:\/\/localhost:3001(\/[a-z]{2})?\//);
  await expect(page).toHaveURL(/http:\/\/localhost:3001(\/[a-z]{2})?\/admin/, {
    timeout: 10000,
  });
});

test('should login and redirect to user page if role is user', async ({
  page,
}) => {
  const emailInput = page.locator('input[name="email"]');
  const passwordInput = page.locator('input[name="password"]');

  await emailInput.fill('collab@collab.com');
  await passwordInput.fill('0eycV*!NsnNs');
  await page.locator('button[type="submit"]').click();
  await expect(page).toHaveURL(/http:\/\/localhost:3001(\/[a-z]{2})?\//);
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/dashboard/,
    { timeout: 10000 }
  );
});

test('should redirect to /login if there is no session', async ({ page }) => {
  // Simulamos un usuario no autenticado sin sesión
  await page.context().clearCookies();

  // Navegamos a la página principal
  await page.goto('http://localhost:3001/');

  // Verificamos que se redirige correctamente a la página de login
  await expect(page).toHaveURL(/http:\/\/localhost:3001(\/[a-z]{2})?\/login/);
});
