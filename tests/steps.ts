import { expect, type Page } from '@playwright/test';

/** Buttons ignore taps for a moment after a new screen appears. */
export const settle = (page: Page) => page.waitForTimeout(450);
export const tap = async (page: Page, name: string) => {
  await page.getByRole('button', { name, exact: true }).tap();
  await settle(page);
};
export const photograph = async (page: Page) => {
  await tap(page, 'Add item');
  await tap(page, 'Take the picture');
};
/** From the home screen to "Which room?", holding the teal umbrella. */
export const holdUmbrella = async (page: Page) => {
  await page.goto('/');
  await photograph(page);
  await expect(page.getByRole('heading', { name: 'Teal umbrella' })).toBeVisible();
  await settle(page);
  await tap(page, 'Choose a room');
};
/** The kitchen cupboard starts empty, so it holds only what a test puts there. */
export const inCupboard = (page: Page) => page.getByRole('region', { name: 'Cupboard' }).getByRole('listitem');
export const putInCupboard = async (page: Page) => {
  await tap(page, 'Kitchen');
  await tap(page, 'Cupboard');
};
/** How many things the Kitchen card shows. It starts with 3. */
export const kitchenCard = (page: Page) => page.getByRole('button', { name: 'Kitchen', exact: true }).locator('.sticker');
