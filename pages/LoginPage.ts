import { expect, type Locator, type Page } from '@playwright/test';

export const SAUCE_DEMO_URL = 'https://www.saucedemo.com/';
export const STANDARD_USER = 'standard_user';
export const STANDARD_PASSWORD = 'secret_sauce';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly logo: Locator;
  readonly error: Locator;
  readonly dismissErrorButton: Locator;

  constructor(readonly page: Page) {
    this.username = page.getByRole('textbox', { name: 'Username' });
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.logo = page.getByText('Swag Labs', { exact: true });
    this.error = page.getByRole('alert');
    this.dismissErrorButton = page.getByRole('button', { name: 'Dismiss error' });
  }

  async goto(): Promise<void> {
    await this.page.goto(SAUCE_DEMO_URL);
  }

  async login(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async expectLoginPage(): Promise<void> {
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.loginButton).toBeVisible();
    await expect(this.logo).toBeVisible();
  }
}
