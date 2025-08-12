import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:3001/');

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

test('should load admin page', async ({ page }) => {
  await expect(page).toHaveURL(/http:\/\/localhost:3001(\/[a-z]{2})?\/admin/);
});

test('should be visible the treatment data consent modal', async ({ page }) => {
  await expect(
    page.locator('section').filter({ hasText: 'Aviso de Tratamiento de Datos' })
  ).toBeVisible();
});

test('should be visible the sidebar and modules list', async ({ page }) => {
  await expect(page.locator('aside')).toBeVisible();
  await expect(
    page.locator(
      'div[class="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 justify-items-center place-content-center"]'
    )
  ).toBeVisible();
});

test("should click on module's button 'Requisitos' and redirect to the module's page", async ({
  page,
}) => {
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

test("should click on module's button 'Ubicaciones' and redirect to the module's page", async ({
  page,
}) => {
  await page.waitForSelector('section[role="dialog"]');
  await page.click('button:has-text("Aceptar")');
  await page.click('a[role="button"][href="/admin/locations"][tabindex="0"]');

  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/locations/,
    {
      timeout: 10000,
    }
  );
});

test("should click on module's button 'Grupos' and redirect to the module's page", async ({
  page,
}) => {
  await page.waitForSelector('section[role="dialog"]');
  await page.click('button:has-text("Aceptar")');
  await page.click('a[role="button"][href="/admin/groups"][tabindex="0"]');

  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/groups/,
    {
      timeout: 10000,
    }
  );
});

test("should click on module's button 'Contratos' and redirect to the module's page", async ({
  page,
}) => {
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

test("should click on module's button 'Perfiles' and redirect to the module's page", async ({
  page,
}) => {
  await page.waitForSelector('section[role="dialog"]');
  await page.click('button:has-text("Aceptar")');
  await page.click('a[role="button"][href="/admin/profiles"][tabindex="0"]');

  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/profiles/,
    {
      timeout: 10000,
    }
  );
});

test("should click on module's button 'Servicios' and redirect to the module's page", async ({
  page,
}) => {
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

test("should click on module's button 'Usuarios' and redirect to the module's page", async ({
  page,
}) => {
  await page.waitForSelector('section[role="dialog"]');
  await page.click('button:has-text("Aceptar")');
  await page.click('a[role="button"][href="/admin/users"][tabindex="0"]');

  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/users/,
    {
      timeout: 10000,
    }
  );
});
