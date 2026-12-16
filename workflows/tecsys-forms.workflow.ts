import { Page, Route } from '@playwright/test';
import { TecsysFormsPage } from '../pages/tecsys-forms.page';

export async function trackFormPostRequests(page: Page): Promise<() => number> {
  let submissionCount = 0;
  await page.route('**/*', async (route: Route) => {
    const request = route.request();
    if (
      request.method() === 'POST' &&
      /(?:\/submissions\/|\/_hcms\/forms\/|hubspot)/i.test(request.url())
    ) {
      submissionCount += 1;
    }
    await route.continue();
  });
  return () => submissionCount;
}

export async function fillContactForm(
  form: TecsysFormsPage,
  email: string,
): Promise<void> {
  await form.firstName.fill('Alex');
  await form.lastName.fill('Rivera');
  await form.businessEmail.fill(email);
}

export async function fillResourceForm(form: TecsysFormsPage): Promise<void> {
  const resourceForm = form.page.locator('form').filter({ has: form.page.locator('input[name="firstname"]') }).first();
  await resourceForm.getByLabel(/first name/i).fill('Jordan');
  await resourceForm.getByLabel(/last name/i).fill('Lee');
  await resourceForm.getByLabel(/business email/i).fill('jordan.lee@example-health.org');
  await resourceForm.getByLabel(/company name/i).fill('Metro Health Network');
}
