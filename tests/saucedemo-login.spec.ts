import { expect, test } from '@playwright/test';
import { SauceDemoInventoryPage } from '../pages/saucedemo-inventory.page';
import { SauceDemoLoginPage } from '../pages/saucedemo-login.page';
import {
  enterLoginCredentials,
  LoginCredentials,
  submitLoginForm,
} from '../workflows/saucedemo-authentication.workflow';

const credentials: LoginCredentials = {
  username: 'standard_user',
  password: 'secret_sauce',
};

test('UI_TC_001 logs in with valid standard-user credentials', async ({ page }) => {
  const loginPage = new SauceDemoLoginPage(page);
  const inventoryPage = new SauceDemoInventoryPage(page);

  await loginPage.open();
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(loginPage.logo).toBeVisible();
  await expect(loginPage.username).toBeVisible();
  await expect(loginPage.password).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();
  await expect(loginPage.loginButton).toHaveCSS(
    'background-color',
    'rgb(61, 220, 145)',
  );

  await enterLoginCredentials(loginPage, credentials);
  await expect(loginPage.username).toHaveValue(credentials.username);
  await expect(loginPage.password).toHaveValue(credentials.password);
  await expect(loginPage.password).toHaveAttribute('type', 'password');
  await expect(page.getByRole('alert')).toHaveCount(0);

  await submitLoginForm(loginPage);
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await expect(inventoryPage.title).toHaveText('Products');
  await expect(inventoryPage.shoppingCart).toBeVisible();
  await expect(inventoryPage.productCards).toHaveCount(6);
  await expect(await page.context().cookies()).toContainEqual(
    expect.objectContaining({
      name: 'session-username',
      value: credentials.username,
    }),
  );
});
