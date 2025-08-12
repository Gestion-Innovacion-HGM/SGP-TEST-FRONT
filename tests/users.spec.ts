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
});

test('should load users page', async ({ page }) => {
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/users/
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
      hasText: 'Create user',
    })
  ).toBeVisible();
  await expect(page.locator('nav[role="navigation"]')).toBeVisible();
});

test('should search users by name', async ({ page }) => {
  const searchInput = page.locator('input[type="text"]');
  await searchInput.fill('Simon');
  await expect(
    page.locator('table tbody tr td', { hasText: /^Simon$/ }).first()
  ).toBeVisible();
});

test('should filter columns with columns dropdown', async ({ page }) => {
  await page.locator('button', { hasText: 'Columns' }).click();
  await page.locator('li', { hasText: 'ID' }).first().click();

  await expect(page.locator('th', { hasText: 'ID' }).first()).toBeVisible();
});

test("should open modal with 'Create user' button", async ({ page }) => {
  await page.locator('button', { hasText: 'Create user' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();
});

test('should create user man gender with military service successfully', async ({
  page,
}) => {
  const userData = {
    firstName: 'John',
    secondName: 'Doe',
    surname: 'Smith',
    secondSurname: 'Johnson',
    email: 'john@example.com',
    birthdate: '2001-10-30',
    sex: 'Man',
    idDocument: {
      type: 'citizenship ID',
      number: '123456789',
    },
    militaryCard: {
      class: 'First class',
      number: '123456789',
      district: '12',
    },
    address: {
      state: 'Huila',
      municipality: 'Neiva',
      neighborhood: 'El Poblado',
      typeOfRoad: 'Street',
      firstAddressField: 'Calle 10',
      secondAddressField: '20',
      thirdAddressField: '30',
    },
    profileName: 'Colaborator',
    hiringName: 'testhiring',
    groupName: 'Internación',
    roles: 'Colaborator',
    servicesNames: 'URGENCIAS',
  };

  await page.locator('button', { hasText: 'Create user' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();
  // Completar información personal
  await page.fill('input[name="firstName"]', userData.firstName);
  await page.fill('input[name="secondName"]', userData.secondName);
  await page.fill('input[name="surname"]', userData.surname);
  await page.fill('input[name="secondSurname"]', userData.secondSurname);
  await page.fill('input[name="email"]', userData.email);

  // Seleccionar fecha de nacimiento
  await page.click('text=mm');
  await page.fill('text=mm', '10');

  await page.click('text=dd');
  await page.fill('text=dd', '30');

  await page.click('text=yyyy');
  await page.fill('text=yyyy', '2001');

  // Seleccionar género
  await page.selectOption('select[name="sex"]', userData.sex);

  // Seleccionar tipo de documento y número
  await page.selectOption(
    'select[name="idDocument.type"]',
    userData.idDocument.type
  );
  await page.fill(
    'input[name="idDocument.number"]',
    userData.idDocument.number
  );

  // Tarjeta militar
  const hasMilitaryCardYes = await page.locator(
    'span[class="relative text-foreground-500"]',
    {
      hasText: 'Has military card?',
    }
  );
  await expect(hasMilitaryCardYes).toBeVisible({ timeout: 1000 });
  // Seleccionar el checkbox de que tiene tarjeta militar
  await page.click('text=Yes');
  // Verificar que los campos de la tarjeta militar sean visibles
  const militaryCardNumber = await page.locator(
    'input[name="militaryCard.number"]'
  );
  await expect(militaryCardNumber).toBeVisible({ timeout: 5000 });
  // Seleccionar clase de la tarjeta militar
  await page.selectOption(
    'select[name="militaryCard.class"]',
    userData.militaryCard.class
  );
  // Rellenar número de la tarjeta militar
  await page.fill(
    'input[name="militaryCard.number"]',
    userData.militaryCard.number
  );
  // seleccionar distrito de la tarjeta militar
  await page.fill(
    'input[name="militaryCard.district"]',
    userData.militaryCard.district
  );

  // Completar información de ubicación
  await page.selectOption(
    'select[name="address.state"]',
    userData.address.state
  );
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/users\?department=Huila/
  );
  await page.selectOption(
    'select[name="address.municipality"]',
    userData.address.municipality
  );

  // Dirección
  await page.fill(
    'input[name="address.firstAddressField"]',
    userData.address.firstAddressField
  );
  await page.fill(
    'input[name="address.secondAddressField"]',
    userData.address.secondAddressField
  );
  await page.fill(
    'input[name="address.thirdAddressField"]',
    userData.address.thirdAddressField
  );
  await page.fill(
    'input[name="address.neighborhood"]',
    userData.address.neighborhood
  );
  await page.selectOption(
    'select[name="address.typeOfRoad"]',
    userData.address.typeOfRoad
  );

  //autocomplete: Roles
  await page.locator('span', { hasText: 'Select user roles' }).first().click();
  await page
    .locator('span', { hasText: userData.roles })
    .first()
    .click({ force: true });

  //autocomplete: hiring
  await page.fill('label:text("Hiring") + input', userData.hiringName);
  await page.click(`text=${userData.hiringName}`);

  // Autocomplete: Grupo
  await page.locator('label', { hasText: 'Group' }).fill(userData.groupName);
  await page
    .locator('span[class="flex-1 text-small font-normal truncate"]', {
      hasText: userData.groupName,
    })
    .first()
    .click({ force: true });

  // Autocomplete: Services
  await page
    .locator('label', { hasText: 'Services (multiple selection)' })
    .fill(userData.servicesNames);
  await page
    .locator('div span[class="flex-1 text-small font-normal truncate"]', {
      hasText: userData.servicesNames,
    })
    .first()
    .click({ force: true });

  //pause
  await page.pause();

  await page
    .locator('button[type="submit"]')
    .filter({ hasText: 'Create user' })
    .click({ force: true });

  await expect(
    page.locator('text="Usuario creado exitosamente"')
  ).toBeVisible();

  const searchInput = page.locator('input[placeholder="Search users"]');
  await searchInput.fill('John');
  await expect(
    page.locator('table tbody tr td', { hasText: 'John' })
  ).toBeVisible();
});

test('should incorrect create profile', async ({ page }) => {
  await page.locator('button', { hasText: 'Create user' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();
});

test('should incorrect creation of user man gender with military service', async ({
  page,
}) => {
  const userData = {
    firstName: 'John',
    secondName: 'Doe',
    surname: 'Smith',
    secondSurname: 'Johnson',
    email: 'john@example.com',
    birthdate: '2001-10-30',
    sex: 'Man',
    idDocument: {
      type: 'citizenship ID',
      number: '123456789',
    },
    militaryCard: {
      class: 'First class',
      number: '123456789',
      district: '12',
    },
    address: {
      state: 'Huila',
      municipality: 'Neiva',
      neighborhood: 'El Poblado',
      typeOfRoad: 'Street',
      firstAddressField: 'Calle 10',
      secondAddressField: '20',
      thirdAddressField: '30',
    },
    profileName: 'Colaborator',
    hiringName: 'testhiring',
    groupName: 'Internación',
    roles: 'Colaborator',
    servicesNames: 'URGENCIAS',
  };

  await page.locator('button', { hasText: 'Create user' }).click();

  await expect(page.locator('section[role="dialog"]')).toBeVisible();
  // Completar información personal
  await page.fill('input[name="firstName"]', userData.firstName);
  await page.fill('input[name="secondName"]', userData.secondName);
  await page.fill('input[name="surname"]', userData.surname);
  await page.fill('input[name="secondSurname"]', userData.secondSurname);
  await page.fill('input[name="email"]', userData.email);

  // Seleccionar fecha de nacimiento
  await page.click('text=mm');
  await page.fill('text=mm', '10');

  await page.click('text=dd');
  await page.fill('text=dd', '30');

  await page.click('text=yyyy');
  await page.fill('text=yyyy', '2001');

  // Seleccionar género
  await page.selectOption('select[name="sex"]', userData.sex);

  // Seleccionar tipo de documento y número
  await page.selectOption(
    'select[name="idDocument.type"]',
    userData.idDocument.type
  );
  await page.fill(
    'input[name="idDocument.number"]',
    userData.idDocument.number
  );

  // Tarjeta militar
  const hasMilitaryCardYes = await page.locator(
    'span[class="relative text-foreground-500"]',
    {
      hasText: 'Has military card?',
    }
  );
  await expect(hasMilitaryCardYes).toBeVisible({ timeout: 1000 });
  // Seleccionar el checkbox de que tiene tarjeta militar
  await page.click('text=Yes');
  // Verificar que los campos de la tarjeta militar sean visibles
  const militaryCardNumber = await page.locator(
    'input[name="militaryCard.number"]'
  );
  await expect(militaryCardNumber).toBeVisible({ timeout: 5000 });
  // Seleccionar clase de la tarjeta militar
  await page.selectOption(
    'select[name="militaryCard.class"]',
    userData.militaryCard.class
  );
  // Rellenar número de la tarjeta militar
  await page.fill(
    'input[name="militaryCard.number"]',
    userData.militaryCard.number
  );
  // seleccionar distrito de la tarjeta militar
  await page.fill(
    'input[name="militaryCard.district"]',
    userData.militaryCard.district
  );

  // Completar información de ubicación
  await page.selectOption(
    'select[name="address.state"]',
    userData.address.state
  );
  await expect(page).toHaveURL(
    /http:\/\/localhost:3001(\/[a-z]{2})?\/admin\/users\?department=Huila/
  );
  await page.selectOption(
    'select[name="address.municipality"]',
    userData.address.municipality
  );

  // Dirección
  await page.fill(
    'input[name="address.firstAddressField"]',
    userData.address.firstAddressField
  );
  await page.fill(
    'input[name="address.secondAddressField"]',
    userData.address.secondAddressField
  );
  await page.fill(
    'input[name="address.thirdAddressField"]',
    userData.address.thirdAddressField
  );
  await page.fill(
    'input[name="address.neighborhood"]',
    userData.address.neighborhood
  );
  await page.selectOption(
    'select[name="address.typeOfRoad"]',
    userData.address.typeOfRoad
  );

  //autocomplete: Roles
  await page.locator('span', { hasText: 'Select user roles' }).first().click();
  await page
    .locator('span', { hasText: userData.roles })
    .first()
    .click({ force: true });

  //autocomplete: hiring
  await page.fill('label:text("Hiring") + input', userData.hiringName);
  await page.click(`text=${userData.hiringName}`);

  // Autocomplete: Grupo
  await page.locator('label', { hasText: 'Group' }).fill(userData.groupName);
  await page
    .locator('span[class="flex-1 text-small font-normal truncate"]', {
      hasText: userData.groupName,
    })
    .first()
    .click({ force: true });

  // Autocomplete: Services
  await page
    .locator('label', { hasText: 'Services (multiple selection)' })
    .fill(userData.servicesNames);
  await page
    .locator('div span[class="flex-1 text-small font-normal truncate"]', {
      hasText: userData.servicesNames,
    })
    .first()
    .click({ force: true });

  //pause
  await page.pause();

  await page
    .locator('button[type="submit"]')
    .filter({ hasText: 'Create user' })
    .click({ force: true });

  await expect(
    page.locator('text="Usuario creado exitosamente"')
  ).toBeVisible();

  const searchInput = page.locator('input[placeholder="Search users"]');
  await searchInput.fill('John');
  await expect(
    page.locator('table tbody tr td', { hasText: 'John' })
  ).toBeVisible();
});
