import { expect, type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly heading: Locator;
  readonly items: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly cartBadge: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByText('Your Cart', { exact: true });
    this.items = page.locator('.cart_item');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  item(name: string): Locator {
    return this.items.filter({ hasText: name });
  }

  async removeProduct(name: string): Promise<void> {
    await this.item(name).getByRole('button', { name: 'Remove' }).click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async expectEmpty(): Promise<void> {
    await expect(this.items).toHaveCount(0);
    await expect(this.cartBadge).toHaveCount(0);
  }
}
