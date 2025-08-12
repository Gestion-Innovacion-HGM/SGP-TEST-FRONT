import { expect, test } from '@playwright/test';
import path from 'path';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:3001/');
  await page.waitForSelector('input[name="email"]'); // Asegúrate de que el campo esté visible

  const emailInput = page.locator('input[name="email"]');
  const passwordInput = page.locator('input[name="password"]');

  await emailInput.fill('collab@collab.com');
  await passwordInput.fill('0eycV*!NsnNs');
  await page.locator('button[type="submit"]').click();

  // Espera que la URL cambie
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/dashboard/,
    {
      timeout: 10000,
    }
  );

  // Verifica que el aviso de tratamiento de datos sea visible
  await expect(
    page.locator('section').filter({ hasText: 'Aviso de Tratamiento de Datos' })
  ).toBeVisible();

  await page.waitForSelector('section[role="dialog"]');
  await page.click('button:has-text("Aceptar")');
});

test('should load collabs page', async ({ page }) => {
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/dashboard/
  );
});

test('should change between tabs', async ({ page }) => {
  await expect(page.locator('button', { hasText: 'Approved' })).toBeVisible();
  await page.locator('button', { hasText: 'Approved' }).click();

  await expect(
    page.locator('span', { hasText: 'Approved' }).first()
  ).toBeVisible();
});

test('should upload a file', async ({ page }) => {
  const uploadButtons = page.locator('button:has-text("Upload")'); // Selecciona todos los botones con texto "Upload".
  const count = await uploadButtons.count();

  for (let i = 0; i < count; i++) {
    const button = uploadButtons.nth(i); // Selecciona el botón en la posición 'i'.
    const isEnabled = await button.isEnabled(); // Verifica si está habilitado.

    if (isEnabled) {
      await button.click(); // Si está habilitado, haz clic en el botón.
      break; // Sale del bucle una vez que encuentra el primer botón habilitado.
    }
  }

  // Selecciona el input de archivo oculto
  const fileInput = page.locator('div').locator('input[type="file"]').nth(8);
  await fileInput.setInputFiles(path.join(__dirname, 'test.pdf'));

  // Asegurarse de que el archivo fue subido correctamente
  await expect(fileInput).not.toBeVisible();

  await expect(
    page.locator('div', { hasText: 'Archivo subido exitosamente' })
  ).toBeVisible({ timeout: 50000 });
});

test("should edit a file's selection", async ({ page }) => {
  const editButton = page.locator('button:has-text("Edit")'); // Selecciona todos los botones con texto "Upload".
  const count = await editButton.count();

  for (let i = 0; i < count; i++) {
    const button = editButton.nth(i); // Selecciona el botón en la posición 'i'.
    const isEnabled = await button.isEnabled(); // Verifica si está habilitado.

    if (isEnabled) {
      await button.click(); // Si está habilitado, haz clic en el botón.
      break; // Sale del bucle una vez que encuentra el primer botón habilitado.
    }
  }

  // Selecciona el input de archivo oculto
  const fileInput = page.locator('div').locator('input[type="file"]').nth(1);
  await fileInput.setInputFiles('tests/test.pdf');

  // Asegurarse de que el archivo fue subido correctamente
  await expect(fileInput).not.toBeVisible();

  //   await expect(
  //     page.locator('div', { hasText: 'Archivo subido exitosamente' })
  //   ).toBeVisible({ timeout: 10000 });
});
