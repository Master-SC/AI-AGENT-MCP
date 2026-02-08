import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // Define locators
  readonly usernameInput = this.page.locator('input[name="username"]');
  readonly passwordInput = this.page.locator('input[name="password"]');
  readonly signInButton = this.page.locator('input#signInBtn');
  readonly errorMessage = this.page.locator('.alert-danger');

  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await this.goto('https://rahulshettyacademy.com/loginpagePractise/');
  }

  async signIn(username: string, password: string) {
    await this.usernameInput.waitFor({ state: 'visible' });
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }
}
