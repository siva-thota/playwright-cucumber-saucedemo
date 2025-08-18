
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly productItem = '.inventory_item';
  readonly cartBadge = '.shopping_cart_badge';
  readonly cartLink = '.shopping_cart_link';

  constructor(page: Page) {
    super(page);
  }

  async addProductToCart(product: string) {
    const productLocator = this.locator(this.productItem).filter({ hasText: product });
    await productLocator.locator('button').click();
  }

  async removeProductFromCart(product: string) {
    const productLocator = this.locator(this.productItem).filter({ hasText: product });
    await productLocator.locator('button').click();
  }

  async getCartBadgeCount() {
    return this.locator(this.cartBadge);
  }

  async gotoCart() {
    await this.click(this.cartLink);
  }
}
