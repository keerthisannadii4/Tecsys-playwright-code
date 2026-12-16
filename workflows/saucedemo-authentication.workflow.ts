import { SauceDemoLoginPage } from '../pages/saucedemo-login.page';

export interface LoginCredentials {
  username: string;
  password: string;
}

export async function enterLoginCredentials(
  loginPage: SauceDemoLoginPage,
  credentials: LoginCredentials,
): Promise<void> {
  await loginPage.enterUsername(credentials.username);
  await loginPage.enterPassword(credentials.password);
}

export async function submitLoginForm(
  loginPage: SauceDemoLoginPage,
): Promise<void> {
  await loginPage.clickLoginButton();
}
