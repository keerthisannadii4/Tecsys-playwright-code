import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

const HOME_URL = 'https://www.tecsys.com/';

export class TecsysFormsPage extends BasePage {
  readonly searchInput: Locator;

  constructor(readonly page: Page) {
    super(page);
    this.searchInput = page
      .getByRole('combobox', { name: /search field/i })
      .filter({ visible: true })
      .first();
  }

  async openHome(): Promise<void> {
    await this.goto(HOME_URL);
  }

  async openSearch(): Promise<void> {
    await this.page.locator('.hdr_search_icon').filter({ visible: true }).click();
  }

  menuItem(name: string): Locator {
    return this.page
      .getByRole('listitem')
      .filter({ has: this.page.getByRole('link', { name, exact: true }) })
      .filter({ visible: true })
      .first();
  }

  async hoverMenu(name: string): Promise<void> {
    await this.menuItem(name).hover();
  }

  visibleMenuLink(name: string): Locator {
    return this.page
      .getByRole('link', { name, exact: true })
      .filter({ visible: true })
      .first();
  }

  async clickVisibleMenuLink(name: string): Promise<void> {
    await this.visibleMenuLink(name).click();
  }

  visibleLocaleLink(name: 'English - Canada' | 'Français - Canada'): Locator {
    return this.page
      .getByRole('link', { name, exact: true })
      .filter({ visible: true })
      .first();
  }

  async openLocaleMenu(): Promise<void> {
    await this.page.locator('.language_wrapper.position-relative').click();
  }
}
