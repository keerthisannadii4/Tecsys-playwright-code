import { expect, Page } from '@playwright/test';
import { TecsysFormsPage } from '../pages/tecsys-forms.page';

export interface MenuDestination {
  parent: string;
  child: string;
  urlPath: RegExp;
  heading: RegExp;
}

export async function openMenuDestination(
  form: TecsysFormsPage,
  destination: MenuDestination,
): Promise<Page> {
  await form.hoverMenu(destination.parent);
  await form.clickVisibleMenuLink(destination.child);
  await expect(form.page).toHaveURL(destination.urlPath);
  await expect(form.page).toHaveTitle(/.+/);
  return form.page;
}

export async function switchLocale(
  form: TecsysFormsPage,
  locale: 'English - Canada' | 'Français - Canada',
  urlPath: RegExp,
): Promise<void> {
  await form.openLocaleMenu();
  await form.visibleLocaleLink(locale).click();
  await expect(form.page).toHaveURL(urlPath);
}
