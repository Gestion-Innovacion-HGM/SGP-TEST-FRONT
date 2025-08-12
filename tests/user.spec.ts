import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:3001/');
  await page.waitForSelector('input[name="email"]'); // Asegúrate de que el campo esté visible

  const emailInput = page.locator('input[name="email"]');
  const passwordInput = page.locator('input[name="password"]');

  await emailInput.fill('admin@admin.com');
  await passwordInput.fill('w#+7&pe6!TA&');
  await page.locator('button[type="submit"]').click();

  // Espera que la URL cambie
  await expect(page).toHaveURL(/http:\/\/localhost:3001(\/[a-z]{2})?\/admin/, {
    timeout: 10000,
  });

  // Verifica que el aviso de tratamiento de datos sea visible
  await expect(
    page.locator('section').filter({ hasText: 'Aviso de Tratamiento de Datos' })
  ).toBeVisible();

  await page.waitForSelector('section[role="dialog"]');
  await page.click('button:has-text("Aceptar")');

  await page.click('a[role="button"][href="/admin/users"][tabindex="0"]');

  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/users/,
    {
      timeout: 10000,
    }
  );

  await page.click('span:has-text("collab@collab.com")');

  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/users\/66bde35892333a424cfc3811/,
    {
      timeout: 10000,
    }
  );
});

test('should load specific user page', async ({ page }) => {
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/users\/66bde35892333a424cfc3811/
  );
});

test('should change between tabs', async ({ page }) => {
  await expect(page.locator('button', { hasText: 'Approved' })).toBeVisible();
  await page.locator('button', { hasText: 'Approved' }).click();

  await expect(
    page.locator('span', { hasText: 'Approved' }).first()
  ).toBeVisible();
});

test('should change status of a document', async ({ page }) => {
  await page
    .locator(
      'div[class="flex gap-2 items-center justify-start max-xl:justify-between mb-auto"] > button'
    )
    .first()
    .click();

  await expect(page.locator('span', { hasText: 'Approve' })).toBeVisible();
  await page.locator('span', { hasText: 'Approve' }).click();

  await page.locator('button', { hasText: 'Approve' }).click();
  await expect(
    page.locator('p', { hasText: 'RadioProteccion...' })
  ).toBeVisible();
});
