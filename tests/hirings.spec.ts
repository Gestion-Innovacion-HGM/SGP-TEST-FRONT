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

  await page.click('a[role="button"][href="/admin/hirings"][tabindex="0"]');

  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/hirings/,
    {
      timeout: 10000,
    }
  );
});

test('should load hirings page', async ({ page }) => {
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/hirings/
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
      hasText: 'Create hiring',
    })
  ).toBeVisible();
  await expect(page.locator('nav[role="navigation"]')).toBeVisible();
});

test('should search hirings by name', async ({ page }) => {
  const searchInput = page.locator('input[type="text"]');
  await searchInput.fill('default');
  await expect(
    page.locator('table tbody tr td', { hasText: 'default' })
  ).toBeVisible();
});

test('should filter columns with columns dropdown', async ({ page }) => {
  await page.locator('button', { hasText: 'Columns' }).click();
  await page.locator('li', { hasText: 'ID' }).click();

  await expect(page.locator('th', { hasText: 'ID' })).toBeVisible();
});

test("should open modal with 'Create hiring' button", async ({ page }) => {
  await page.locator('button', { hasText: 'Create hiring' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();
});

test('should create hiring', async ({ page }) => {
  const newHiringName = 'TestHiring4';
  await page.locator('button', { hasText: 'Create hiring' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();

  const nameInput = page.locator('input[name="type"]');
  const requisitesDropdown = page.locator('button[aria-haspopup="listbox"]');

  await nameInput.fill(newHiringName);
  await requisitesDropdown.click();

  await page
    .locator('span[class="flex-1 text-small font-normal truncate"]', {
      hasText: 'RadioProteccion',
    })
    .click();
  await requisitesDropdown.click();

  await page
    .locator('button[type="submit"]')
    .filter({ hasText: 'Create hiring' })
    .click();

  const searchInput = page.locator('input[placeholder="Search hirings"]');
  await searchInput.fill(newHiringName);
  await expect(
    page.locator('table tbody tr td', { hasText: newHiringName })
  ).toBeVisible();
});

test('should incorrect create hiring', async ({ page }) => {
  const existingHiringName = 'Agremiación';
  await page.locator('button', { hasText: 'Create hiring' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();

  const nameInput = page.locator('input[name="type"]');
  const requisitesDropdown = page.locator('button[aria-haspopup="listbox"]');

  await nameInput.fill(existingHiringName);
  await requisitesDropdown.click();

  await page
    .locator('span[class="flex-1 text-small font-normal truncate"]', {
      hasText: 'RadioProteccion',
    })
    .click();
  await requisitesDropdown.click();

  await page
    .locator('button[type="submit"]')
    .filter({ hasText: 'Create hiring' })
    .click();

  await expect(
    page.locator('div[role="status"]', {
      hasText: `Tipo contrato "${existingHiringName}" es invalido`,
    })
  ).toBeVisible();
});
