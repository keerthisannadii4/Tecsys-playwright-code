import { Page } from '@playwright/test';

export abstract class BasePage {
  constructor(readonly page: Page) {}

  async goto(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async dismissCookieConsent(): Promise<void> {
    const rejectAll = this.page.getByRole('button', { name: /reject all/i });
    if (await rejectAll.count()) {
      await rejectAll.click();
    }
  }
}
