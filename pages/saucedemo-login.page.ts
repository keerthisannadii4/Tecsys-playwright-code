import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

const SAUCEDEMO_URL = 'https://www.saucedemo.com/';

export class SauceDemoLoginPage extends BasePage {
  readonly logo: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.logo = page.getByText('Swag Labs', { exact: true });
    this.username = page.getByLabel('Username');
    this.password = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async open(): Promise<void> {
    await this.goto(SAUCEDEMO_URL);
  }

  async enterUsername(username: string): Promise<void> {
    await this.username.fill(username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.password.fill(password);
  }

  async clickLoginButton(): Promise<void> {
    await this.loginButton.click();
  }
}
