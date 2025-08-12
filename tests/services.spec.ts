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

  await page.click('a[role="button"][href="/admin/services"][tabindex="0"]');

  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/services/,
    {
      timeout: 10000,
    }
  );
});

test('should load services page', async ({ page }) => {
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/services/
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
      hasText: 'Create service',
    })
  ).toBeVisible();
  await expect(page.locator('nav[role="navigation"]')).toBeVisible();
});

test('should search services by name', async ({ page }) => {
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

test("should open modal with 'Create service' button", async ({ page }) => {
  await page.locator('button', { hasText: 'Create service' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();
});

test('should create service', async ({ page }) => {
  const newServiceName = 'Servicio de ejemplo';
  // Selecciona la categoría
  await page.selectOption('select[name="category"]', { label: 'Assistance' });

  // Rellena el campo de nombre de servicio
  await page.fill('input[name="name"]', 'Servicio de ejemplo');

  // Rellena el campo de código
  await page.fill('input[name="code"]', 'COD1234');

  // Rellena el campo de centro de costo
  await page.fill('input[name="costCenter"]', 'CC10');

  // Rellena el campo de número distintivo de calificación
  await page.fill(
    'input[name="qualificationDistinctiveNumber"]',
    '12345678901'
  );

  // Autocomplete: Grupo
  await page.fill('label:text("Group") + input', 'Software Test');
  await page.click('text=Software Test');

  // Autocomplete: Perfil
  await page.fill(
    'label:text("Profiles (multiple selection)") + input',
    'TestProfile'
  );
  await page.click('text=TestProfile');

  // Autocomplete: Requisito
  await page.fill(
    'label:text("Requisites (multiple selection)") + input',
    'TestRequisite'
  );
  await page.click('text=TestRequisite');

  // Añadir localización (torre/piso)
  await page.fill('label:text("Tower") + input', 'NORTE');
  await page.click('text=NORTE');
  await page.fill('label:text("Floor") + input', 'PISO 1');
  await page.click('text=PISO 1');
  await page.click('text=Add');

  await page
    .locator('button[type="submit"]')
    .filter({ hasText: 'Create service' })
    .click();

  const searchInput = page.locator('input[placeholder="Search services"]');
  await searchInput.fill(newServiceName);
  await expect(
    page.locator('table tbody tr td', { hasText: newServiceName })
  ).toBeVisible();
});

test('should incorrect create profile', async ({ page }) => {
  const existingProfileName = 'default';
  await page.locator('button', { hasText: 'Create profile' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();

  const nameInput = page.locator('input[name="name"]');
  const requisitesDropdown = page.locator('button[aria-haspopup="listbox"]');

  await nameInput.fill(existingProfileName);
  await requisitesDropdown.click();

  await page
    .locator('span[class="flex-1 text-small font-normal truncate"]', {
      hasText: 'RadioProteccion',
    })
    .click();
  await requisitesDropdown.click();

  await page
    .locator('button[type="submit"]')
    .filter({ hasText: 'Create profile' })
    .click();

  await expect(
    page.locator('div[role="status"]', {
      hasText: `El perfil "${existingProfileName}" ya existe`,
    })
  ).toBeVisible();
});
