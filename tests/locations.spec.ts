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

  await page.click('a[role="button"][href="/admin/locations"][tabindex="0"]');

  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/locations\/towers/,
    {
      timeout: 10000,
    }
  );
});

test('should load locations page', async ({ page }) => {
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/locations\/towers/
  );
});

test('should be visibile the tabs towers and floors', async ({ page }) => {
  await expect(page.locator('a', { hasText: 'Towers' })).toBeVisible();
  await expect(page.locator('a', { hasText: 'Floors' })).toBeVisible();
});

test('should change between tabs', async ({ page }) => {
  await expect(page.locator('a', { hasText: 'Floors' })).toBeVisible();

  await page.locator('a', { hasText: 'Floors' }).click();
  await expect(page.locator('a', { hasText: 'Floors' })).toBeVisible();
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/locations\/floors/,
    {
      timeout: 10000,
    }
  );

  await page.locator('a', { hasText: 'Towers' }).click();
  await expect(page.locator('a', { hasText: 'Towers' })).toBeVisible();
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/locations\/towers/,
    {
      timeout: 10000,
    }
  );
});

test('should be visible the title, search bar, table, create button, columns button and pagination in the towers page', async ({
  page,
}) => {
  await expect(page.locator('h2')).toBeVisible();
  await expect(page.locator('input[type="text"]')).toBeVisible();
  await expect(page.locator('table')).toBeVisible();
  await expect(page.locator('button', { hasText: 'Columns' })).toBeVisible();
  await expect(
    page.locator('button', {
      hasText: 'Create tower',
    })
  ).toBeVisible();
  await expect(page.locator('nav[role="navigation"]')).toBeVisible();
});

test('should be visible the title, search bar, table, create button, columns button and pagination in the floors page', async ({
  page,
}) => {
  await expect(page.locator('a', { hasText: 'Floors' })).toBeVisible();

  await page.locator('a', { hasText: 'Floors' }).click();
  await expect(page.locator('a', { hasText: 'Floors' })).toBeVisible();
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/locations\/floors/,
    {
      timeout: 10000,
    }
  );

  await expect(page.locator('h2')).toBeVisible();
  await expect(page.locator('input[type="text"]')).toBeVisible();
  await expect(page.locator('table')).toBeVisible();
  await expect(page.locator('button', { hasText: 'Columns' })).toBeVisible();
  await expect(
    page.locator('button', {
      hasText: 'Create floor',
    })
  ).toBeVisible();
  await expect(page.locator('nav[role="navigation"]')).toBeVisible();
});

test('should search towers by name', async ({ page }) => {
  const searchInput = page.locator('input[type="text"]');
  await searchInput.fill('NORTE');
  await expect(
    page.locator('table tbody tr td', { hasText: 'NORTE' })
  ).toBeVisible();
});

test('should search floors by name', async ({ page }) => {
  await expect(page.locator('a', { hasText: 'Floors' })).toBeVisible();

  await page.locator('a', { hasText: 'Floors' }).click();
  await expect(page.locator('a', { hasText: 'Floors' })).toBeVisible();
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/locations\/floors/,
    {
      timeout: 10000,
    }
  );

  const searchInput = page.locator('input[type="text"]');
  await searchInput.fill('PISO 1');
  await expect(
    page.locator('table tbody tr td span', { hasText: 'PISO 1' }).first()
  ).toBeVisible({ timeout: 10000 });
});

test('should filter towers columns with columns dropdown', async ({ page }) => {
  await page.locator('button', { hasText: 'Columns' }).click();
  await page.locator('li', { hasText: 'ID' }).click();

  await expect(page.locator('th', { hasText: 'ID' })).toBeVisible();
});

test('should filter floors columns with columns dropdown', async ({ page }) => {
  await expect(page.locator('a', { hasText: 'Floors' })).toBeVisible();

  await page.locator('a', { hasText: 'Floors' }).click();
  await expect(page.locator('a', { hasText: 'Floors' })).toBeVisible();
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/locations\/floors/,
    {
      timeout: 10000,
    }
  );

  await page.locator('button', { hasText: 'Columns' }).click();
  await page.locator('li', { hasText: 'ID' }).click();

  await expect(page.locator('th', { hasText: 'ID' })).toBeVisible();
});

test("should open modal with 'Create tower' button", async ({ page }) => {
  await page.locator('button', { hasText: 'Create tower' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();
});

test("should open modal with 'Create floor' button", async ({ page }) => {
  await expect(page.locator('a', { hasText: 'Floors' })).toBeVisible();

  await page.locator('a', { hasText: 'Floors' }).click();
  await expect(page.locator('a', { hasText: 'Floors' })).toBeVisible();
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/locations\/floors/,
    {
      timeout: 10000,
    }
  );

  await page.locator('button', { hasText: 'Create floor' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();
});

test('should create tower', async ({ page }) => {
  const newTowername = 'TestTower';
  await page.locator('button', { hasText: 'Create tower' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();

  const nameInput = page.locator('input[name="name"]');
  await nameInput.fill(newTowername);

  await page
    .locator('button[type="submit"]')
    .filter({ hasText: 'Create tower' })
    .click();

  const searchInput = page.locator('input[placeholder="Search towers"]');
  await searchInput.fill(newTowername);
  await expect(
    page.locator('table tbody tr td', { hasText: newTowername })
  ).toBeVisible();
});

test('should create floors', async ({ page }) => {
  await expect(page.locator('a', { hasText: 'Floors' })).toBeVisible();

  await page.locator('a', { hasText: 'Floors' }).click();
  await expect(page.locator('a', { hasText: 'Floors' })).toBeVisible();
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/locations\/floors/,
    {
      timeout: 10000,
    }
  );

  const newFloorName = 'TestFloors';
  await page.locator('button', { hasText: 'Create floor' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();

  const nameInput = page.locator('input[name="name"]');
  await nameInput.fill(newFloorName);

  await page
    .locator('button[type="submit"]')
    .filter({ hasText: 'Create floor' })
    .click();

  const searchInput = page.locator('input[placeholder="Search floors"]');
  await searchInput.fill(newFloorName);
  await expect(
    page.locator('table tbody tr td', { hasText: newFloorName })
  ).toBeVisible();
});

test('should incorrect create tower', async ({ page }) => {
  const existingProfileName = 'NORTE';
  await page.locator('button', { hasText: 'Create tower' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();

  const nameInput = page.locator('input[name="name"]');
  await nameInput.fill(existingProfileName);

  await page
    .locator('button[type="submit"]')
    .filter({ hasText: 'Create tower' })
    .click();

  await expect(
    page.locator('div[role="status"]', {
      hasText: `La torre "${existingProfileName}" ya existe.`,
    })
  ).toBeVisible();
});

test('should incorrect create floor', async ({ page }) => {
  await expect(page.locator('a', { hasText: 'Floors' })).toBeVisible();

  await page.locator('a', { hasText: 'Floors' }).click();
  await expect(page.locator('a', { hasText: 'Floors' })).toBeVisible();
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/locations\/floors/,
    {
      timeout: 10000,
    }
  );

  const existingFloorName = 'PISO 1';
  await page.locator('button', { hasText: 'Create FLOOR' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();

  const nameInput = page.locator('input[name="name"]');
  await nameInput.fill(existingFloorName);

  await page
    .locator('button[type="submit"]')
    .filter({ hasText: 'Create floor' })
    .click();

  await expect(
    page.locator('div[role="status"]', {
      hasText: `El piso "${existingFloorName}" ya existe.`,
    })
  ).toBeVisible();
});
