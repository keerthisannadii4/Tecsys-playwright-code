import { expect, test } from '@playwright/test';
import { TecsysFormsPage } from '../pages/tecsys-forms.page';
import { openMenuDestination, switchLocale } from '../workflows/tecsys-forms.workflow';

test.describe('Tecsys website navigation', () => {
  test('TC_01 verifies primary navigation menu routing', async ({ page }) => {
    const form = new TecsysFormsPage(page);

    await form.openHome();
    await form.dismissCookieConsent();

    await openMenuDestination(form, {
      parent: 'Solutions',
      child: 'Warehouse management',
      urlPath: /\/solutions\/warehouse-management(?:[/?]|$)/,
      heading: /Warehouse management system/i,
    });
    await expect(page.getByRole('heading', { level: 1, name: /Warehouse management system/i })).toBeVisible();

    await form.openHome();
    await form.dismissCookieConsent();
    await openMenuDestination(form, {
      parent: 'Platform',
      child: 'Platform overview',
      urlPath: /\/platform\/overview(?:[/?]|$)/,
      heading: /Tecsys Elite/i,
    });
    await expect(page.getByRole('heading', { level: 1, name: /Tecsys Elite/i })).toBeVisible();

    await form.openHome();
    await form.dismissCookieConsent();
    await form.hoverMenu('Industries');
    await form.hoverMenu('Healthcare');
    await form.clickVisibleMenuLink('Providers');
    await expect(page).toHaveURL(/\/industries\/healthcare-providers(?:[/?]|$)/);
    await expect(
      page.getByRole('heading', { level: 1, name: /Supply chain solutions for healthcare providers/i }),
    ).toBeVisible();
  });

  test('TC_02 verifies search auto-suggestions without submission', async ({ page }) => {
    const form = new TecsysFormsPage(page);
    const initialUrl = 'https://www.tecsys.com/';

    await form.openHome();
    await form.dismissCookieConsent();
    await form.openSearch();
    await expect(form.searchInput).toBeVisible();
    await expect(form.searchInput).toHaveAttribute('placeholder', 'Search');

    await form.searchInput.fill('Warehouse');
    await expect(form.searchInput).toHaveValue('Warehouse');
    await expect(
      page.locator('#global_header-desktop-autocomplete [role="option"]:visible')
        .filter({ hasText: /warehouse/i })
        .first(),
    ).toBeVisible();

    await form.searchInput.fill('xyznonexistent123');
    await expect(form.searchInput).toHaveValue('xyznonexistent123');
    await expect(
      page.locator('#global_header-desktop-autocomplete [role="option"]:visible')
        .filter({ hasText: /There are no autosuggest results/i }),
    ).toBeVisible();
    await expect(page).toHaveURL(initialUrl);
  });

  test('TC_03 switches English Canada to Français Canada and back', async ({ page }) => {
    const form = new TecsysFormsPage(page);

    await form.openHome();
    await form.dismissCookieConsent();
    await switchLocale(form, 'Français - Canada', /\/fr-ca\/(?:[?]|$)/);
    await expect(page).toHaveURL(/\/fr-ca\/(?:[?]|$)/);
    await expect(
      page.getByRole('heading', { level: 1, name: /cœur des chaînes d'approvisionnement modernes/i }),
    ).toBeVisible();

    await switchLocale(form, 'English - Canada', /\/en-ca\/(?:[?]|$)/);
    await expect(page).toHaveURL(/\/en-ca\/(?:[?]|$)/);
    await expect(
      page.getByRole('heading', { level: 1, name: /heartbeat of modern supply chains/i }),
    ).toBeVisible();
  });
});
