import { Page } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly productItem = '.inventory_item';
  readonly cartBadge = '.shopping_cart_badge';
  readonly cartLink = '.shopping_cart_link';

  constructor(page: Page) {
    this.page = page;
  }

  async addProductToCart(product: string) {
    const productLocator = this.page.locator(this.productItem).filter({ hasText: product });
    await productLocator.locator('button').click();
  }

  async removeProductFromCart(product: string) {
    const productLocator = this.page.locator(this.productItem).filter({ hasText: product });
    await productLocator.locator('button').click();
  }

  async getCartBadgeCount() {
    return this.page.locator(this.cartBadge);
  }

  async gotoCart() {
    await this.page.click(this.cartLink);
  }
}
