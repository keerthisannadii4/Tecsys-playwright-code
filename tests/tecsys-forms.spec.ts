// import { expect, test } from '@playwright/test';
// import { TecsysFormsPage } from '../pages/tecsys-forms.page';
// import {
//   fillContactForm,
//   fillResourceForm,
//   trackFormPostRequests,
// } from '../workflows/tecsys-forms.workflow';

// test.describe('Tecsys public forms', () => {
//   test('TC-01 populates the contact form without submitting', async ({ page }) => {
//     const form = new TecsysFormsPage(page);
//     const getPostCount = await trackFormPostRequests(page);

//     await form.openHome();
//     await form.dismissCookieConsent();
//     await form.clickContactCta();
//     await fillContactForm(form, 'alex.rivera@example-supplychain.com');
//     await expect(form.company).toBeVisible();
//     await form.company.fill('NorthStar Logistics');
//     await form.fillOptionalTextField(/job title/i, 'Supply Chain Director');
//     await form.selectOptionalField(/country|region/i, 'Canada');
//     await form.fillOptionalTextField(/province|state/i, 'Ontario');
//     await form.fillOptionalTextField(
//       /comments|how can we help|message/i,
//       'Interested in warehouse management system demo.',
//     );

//     await expect(form.firstName).toHaveValue('Alex');
//     await expect(form.lastName).toHaveValue('Rivera');
//     await expect(form.businessEmail).toHaveValue('alex.rivera@example-supplychain.com');
//     await expect(form.contactSubmit).toBeVisible();
//     await expect(form.contactSubmit).toBeEnabled();
//     expect(getPostCount()).toBe(0);
//   });

//   test('TC-02 shows required-field errors on blur', async ({ page }) => {
//     const form = new TecsysFormsPage(page);
//     const getPostCount = await trackFormPostRequests(page);

//     await form.openContactForm();
//     await form.dismissCookieConsent();

//     await form.firstName.focus();
//     await form.firstName.press('Tab');
//     await form.lastName.focus();
//     await form.lastName.press('Tab');
//     await form.businessEmail.focus();
//     await form.businessEmail.press('Tab');
//     await expect(form.company).toBeVisible();
//     await form.company.focus();
//     await form.company.press('Tab');

//     await expect(page.getByText('Please complete this required field.', { exact: true })).toHaveCount(4);
//     expect(getPostCount()).toBe(0);
//   });

//   test('TC-03 rejects malformed email and allows a work-style email on blur', async ({ page }) => {
//     const form = new TecsysFormsPage(page);
//     const getPostCount = await trackFormPostRequests(page);

//     await form.openResourceForm();
//     await form.dismissCookieConsent();
//     await fillResourceForm(form);

//     const resourceForm = page.locator('form').filter({ has: page.locator('input[name="firstname"]') }).first();
//     const email = resourceForm.getByLabel(/business email/i);
//     await email.fill('alex.rivera@invalid');
//     await email.press('Tab');
//     await expect(resourceForm.getByText('Email must be formatted correctly.', { exact: true })).toBeVisible();

//     await email.fill('alex.rivera@gmail.com');
//     await email.press('Tab');
//     await expect(resourceForm.getByText('Email must be formatted correctly.', { exact: true })).toHaveCount(0);
//     expect(getPostCount()).toBe(0);
//   });

//   test('TC-04 populates the gated resource form without submitting', async ({ page }) => {
//     const form = new TecsysFormsPage(page);
//     const getPostCount = await trackFormPostRequests(page);
//     const consoleErrors: string[] = [];
//     page.on('console', (message) => {
//       if (message.type() === 'error') {
//         consoleErrors.push(message.text());
//       }
//     });

//     await form.openResourceForm();
//     await form.dismissCookieConsent();
//     await fillResourceForm(form);

//     const resourceForm = page.locator('form').filter({ has: page.locator('input[name="firstname"]') }).first();
//     await expect(resourceForm.getByLabel(/first name/i)).toHaveValue('Jordan');
//     await expect(resourceForm.getByLabel(/last name/i)).toHaveValue('Lee');
//     await expect(resourceForm.getByLabel(/business email/i)).toHaveValue('jordan.lee@example-health.org');
//     await expect(resourceForm.getByLabel(/company name/i)).toHaveValue('Metro Health Network');
//     await expect(form.resourceSubmit).toBeVisible();
//     await expect(form.resourceSubmit).toBeEnabled();
//     expect(getPostCount()).toBe(0);
//     expect(consoleErrors).toEqual([]);
//   });

//   test('TC-05 verifies newsletter availability', async ({ page }) => {
//     const form = new TecsysFormsPage(page);
//     const getPostCount = await trackFormPostRequests(page);
//     await form.openHome();
//     await form.dismissCookieConsent();

//     await expect(form.newsletterEmail).toBeVisible();
//     await form.newsletterEmail.focus();
//     await form.newsletterEmail.press('Tab');
//     await form.newsletterEmail.fill('qa.test@invalid');
//     await form.newsletterEmail.press('Tab');
//     await expect(form.newsletterEmail).toBeInvalid();
//     await form.newsletterEmail.fill('qa.test@example-supplychain.com');
//     await form.newsletterEmail.press('Tab');
//     await expect(form.newsletterEmail).toBeValid();
//     expect(getPostCount()).toBe(0);
//   });
// });
