import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  // Define locators
  readonly cartItems = this.page.locator('tr.ng-star-inserted td:nth-child(2)');
  readonly productNames = this.page.locator('tr.ng-star-inserted td:first-child');
  readonly checkoutButton = this.page.locator('button.btn-success');

  constructor(page: Page) {
    super(page);
  }

  async getCartItems() {
    await this.page.waitForSelector('tr.ng-star-inserted');
    const items = await this.productNames.allTextContents();
    return items;
  }

  async getCartItemsCount() {
    const items = await this.getCartItems();
    return items.length;
  }

  async validateItemInCart(itemName: string) {
    const items = await this.getCartItems();
    return items.some(item => item.includes(itemName));
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }
}
