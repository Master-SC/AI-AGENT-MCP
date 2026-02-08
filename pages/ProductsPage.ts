import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  // Define locators
  readonly productCard = this.page.locator('.productName');
  readonly addToCartButtons = this.page.locator('button.btn-info');
  readonly checkoutLink = this.page.locator('a.btn-primary[href="#!/cart"]');

  constructor(page: Page) {
    super(page);
  }

  async addProductToCart(productName: string) {
    // Find the product card containing the product name
    const productLocator = this.page.locator(`.productName:has-text("${productName}")`);
    
    // Find the parent container and then the add to cart button
    const product = productLocator.locator('xpath=/ancestor::div[@class="col-lg-3"]');
    await product.locator('button.btn-info').click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToCart() {
    await this.checkoutLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getProductCount() {
    const products = await this.productCard.count();
    return products;
  }
}
