import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ExamplePage extends BasePage {
  // Define locators
  readonly titleLocator = this.page.locator('h1');
  readonly buttonLocator = this.page.locator('button:has-text("Click me")');

  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await this.goto('/');
  }

  async getTitle() {
    return await this.titleLocator.textContent();
  }

  async clickButton() {
    await this.buttonLocator.click();
  }
}
