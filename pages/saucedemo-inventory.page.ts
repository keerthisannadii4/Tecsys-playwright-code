import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class SauceDemoInventoryPage extends BasePage {
  readonly title: Locator;
  readonly shoppingCart: Locator;
  readonly productCards: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.getByText('Products', { exact: true });
    this.shoppingCart = page.getByRole('button', {
      name: 'Cart, empty',
      exact: true,
    });
    this.productCards = page.getByTestId('inventory-item');
  }
}
