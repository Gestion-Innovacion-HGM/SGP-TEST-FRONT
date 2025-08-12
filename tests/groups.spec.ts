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

  // Ir al modulo de grupos
  await page.click('a[role="button"][href="/admin/groups"][tabindex="0"]');

  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/groups/,
    {
      timeout: 10000,
    }
  );
});

test('should load groups page', async ({ page }) => {
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/groups/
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
      hasText: 'Create group',
    })
  ).toBeVisible();
  await expect(page.locator('nav[role="navigation"]')).toBeVisible();
});

test('should search group by name', async ({ page }) => {
  const groupName = 'Atención Inmediata';
  const searchInput = page.locator('input[type="text"]');
  await searchInput.fill(groupName);
  await expect(
    page.locator('table tbody tr td', { hasText: groupName })
  ).toBeVisible();
});

test('should filter columns with columns dropdown', async ({ page }) => {
  await page.locator('button', { hasText: 'Columns' }).click();
  await page.locator('li', { hasText: 'ID' }).click();

  await expect(page.locator('th', { hasText: 'ID' })).toBeVisible();
});

test("should open modal with 'Create group' button", async ({ page }) => {
  await page.locator('button', { hasText: 'Create group' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();
});

test('should create group', async ({ page }) => {
  const newGroupName = 'Software Test';
  await page.locator('button', { hasText: 'Create group' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();

  const nameInput = page.locator('input[name="name"]');

  await nameInput.fill(newGroupName);
  await page.locator('button[type="submit"]').click();

  const searchInput = page.locator('input[placeholder="Search groups"]');
  await searchInput.fill(newGroupName);
  await expect(
    page.locator('table tbody tr td', { hasText: newGroupName })
  ).toBeVisible();
});

test('should incorrect create group', async ({ page }) => {
  const existingGroupName = 'Atención Software';
  await page.locator('button', { hasText: 'Create group' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();

  const nameInput = page.locator('input[name="name"]');

  await nameInput.fill(existingGroupName);
  await page.locator('button[type="submit"]').click();

  await expect(
    page.locator('div[role="status"]', {
      hasText: `El nombre "${existingGroupName}" ya está en uso`,
    })
  ).toBeVisible();
});
