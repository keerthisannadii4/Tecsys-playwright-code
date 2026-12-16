import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

const HOME_URL = 'https://www.tecsys.com/';
const CONTACT_URL = 'https://www.tecsys.com/contact-us';
const RESOURCE_URL =
  'https://infohub.tecsys.com/ebook/pharma-manufacturers-guide-to-reducing-cost-burden-through-supply-chain-optimization';

export class TecsysFormsPage extends BasePage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly businessEmail: Locator;
  readonly company: Locator;
  readonly contactSubmit: Locator;
  readonly resourceSubmit: Locator;
  readonly newsletterEmail: Locator;
  readonly newsletterSubmit: Locator;

  constructor(readonly page: Page) {
    super(page);
    const contactForm = page.locator('form').filter({ has: page.locator('input[name="firstname"]') }).first();
    this.firstName = contactForm.getByLabel(/first name/i);
    this.lastName = contactForm.getByLabel(/last name/i);
    this.businessEmail = contactForm.getByLabel(/business email/i);
    this.company = contactForm.getByLabel(/company name/i);
    this.contactSubmit = contactForm.getByRole('button', { name: /^submit$/i });
    this.resourceSubmit = page.locator('input[type="submit"][value="SUBMIT"]');
    this.newsletterEmail = page
      .getByRole('contentinfo')
      .getByRole('textbox', { name: /email/i });
    this.newsletterSubmit = page
      .getByRole('contentinfo')
      .getByRole('button', { name: /subscribe|submit/i });
  }

  async openHome(): Promise<void> {
    await this.goto(HOME_URL);
  }

  async openContactForm(): Promise<void> {
    await this.goto(CONTACT_URL);
  }

  async openResourceForm(): Promise<void> {
    await this.goto(RESOURCE_URL);
  }

  async clickContactCta(): Promise<void> {
    await this.page.getByRole('link', { name: 'Contact', exact: true }).click();
  }

  async fillOptionalTextField(label: RegExp, value: string): Promise<void> {
    const field = this.page.getByRole('textbox', { name: label }).first();
    if (await field.count()) {
      await field.fill(value);
    }
  }

  async selectOptionalField(label: RegExp, optionLabel: string): Promise<void> {
    const field = this.page.getByLabel(label).first();
    if (await field.count()) {
      await field.selectOption({ label: optionLabel });
    }
  }
}
