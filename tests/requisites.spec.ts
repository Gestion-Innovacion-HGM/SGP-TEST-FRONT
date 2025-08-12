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

  await page.click('a[role="button"][href="/admin/requisites"][tabindex="0"]');

  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/requisites/,
    {
      timeout: 10000,
    }
  );
});

test('should load requisites page', async ({ page }) => {
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/requisites/
  );
});

test('should be visible the title, search bar, table, create button, columns button and pagination', async ({
  page,
}) => {
  await expect(page.locator('h2')).toBeVisible();
  await expect(page.locator('input[type="text"]')).toBeVisible();
  await expect(page.locator('table')).toBeVisible();
  await expect(page.locator('button', { hasText: 'Columns' })).toBeVisible();
  await expect(
    page.locator('button', {
      hasText: 'Create requisite',
    })
  ).toBeVisible();
  await expect(page.locator('nav[role="navigation"]')).toBeVisible();
});

test('should search requisites by name', async ({ page }) => {
  const searchInput = page.locator('input[type="text"]');
  await searchInput.fill('RadioProteccion');
  await expect(
    page.locator('table tbody tr td', { hasText: 'RadioProteccion' })
  ).toBeVisible();
});

test('should filter columns with columns dropdown', async ({ page }) => {
  await page.locator('button', { hasText: 'Columns' }).click();
  await page.locator('li', { hasText: 'ID' }).click();

  await expect(page.locator('th', { hasText: 'ID' })).toBeVisible();
});

test("should open modal with 'Create requisite' button", async ({ page }) => {
  await page.locator('button', { hasText: 'Create requisite' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();
});

test('should create requisite', async ({ page }) => {
  const newRequisiteName = 'TestRequisite';
  await page.locator('button', { hasText: 'Create requisite' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();

  const nameInput = page.locator('input[name="name"]');

  await nameInput.fill(newRequisiteName);
  await page.locator('button[type="submit"]').click();

  const searchInput = page.locator('input[placeholder="Search requisite"]');
  await searchInput.fill(newRequisiteName);
  await expect(
    page.locator('table tbody tr td', { hasText: newRequisiteName })
  ).toBeVisible();
});

test('should incorrect create requisite', async ({ page }) => {
  const newRequisiteName = 'TestRequisite';
  await page.locator('button', { hasText: 'Create requisite' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();

  const nameInput = page.locator('input[name="name"]');

  await nameInput.fill(newRequisiteName);
  await page.locator('button[type="submit"]').click();

  await expect(
    page.locator('div[role="status"]', {
      hasText: `El requisito "${newRequisiteName}" ya existe.`,
    })
  ).toBeVisible();
});
