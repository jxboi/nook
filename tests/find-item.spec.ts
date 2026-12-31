import { expect, test, type Page } from '@playwright/test';
import { holdUmbrella, inCupboard, kitchenCard, putInCupboard, tap } from './steps';

const things = (page: Page, place: string) => page.getByRole('region', { name: place, exact: true }).getByRole('listitem');
const results = (page: Page) => page.getByRole('listitem');
const find = async (page: Page, text: string) => {
  await tap(page, 'Find something');
  await expect(page.getByRole('textbox', { name: 'Find something' })).toBeFocused();
  await page.keyboard.type(text);
};

test('finds by a known word, and tells two mugs apart', async ({ page }) => {
  await page.goto('/');
  await find(page, 'camping');
  await expect(results(page)).toHaveCount(4);
  await page.getByRole('textbox').fill('mug');
  await expect(results(page)).toHaveText(['White mugKitchen, second drawer', 'White mugBedroom, bedside table']);
  await results(page).nth(1).getByRole('button').tap();
  await expect(page.getByRole('heading', { name: 'White mug' })).toBeFocused();
  await expect(page.getByText('Bedroom, bedside table')).toBeVisible();
  await page.waitForTimeout(450);
  await tap(page, 'Back');
  await expect(page.getByRole('textbox')).toHaveValue('mug');
  await expect(page.getByRole('textbox')).not.toBeFocused();
  await page.getByRole('textbox').fill('zebra');
  await expect(page.getByText('No match for that')).toBeVisible();
  await tap(page, 'Cancel');
  await expect(page.getByRole('heading', { name: 'Home' })).toBeFocused();
});

test('opens a room and a thing in it', async ({ page }) => {
  await page.goto('/');
  await tap(page, 'Storeroom');
  await expect(things(page, 'Blue box')).toHaveText(['Camping stove', 'Torch', 'Silver tent peg', 'Silver tent peg']);
  await tap(page, 'Torch');
  await expect(page.getByText('Storeroom, blue box')).toBeVisible();
  await tap(page, 'Back');
  await expect(page.getByRole('heading', { name: 'Storeroom' })).toBeFocused();
});

test('moves a thing, everywhere and after a reload', async ({ page }) => {
  await page.goto('/');
  await tap(page, 'Storeroom');
  await tap(page, 'Torch');
  await tap(page, 'Move');
  await tap(page, 'Cancel');
  await expect(page.getByText('Storeroom, blue box')).toBeVisible();
  await tap(page, 'Move');
  await putInCupboard(page);
  await expect(page.getByRole('status')).toContainText('Moved');
  await expect(inCupboard(page)).toHaveText(['Torch']);
  await page.reload();
  await expect(kitchenCard(page)).toHaveCount(4);
  await find(page, 'torch');
  await expect(results(page)).toHaveText(['TorchKitchen, cupboard']);
  await tap(page, 'Cancel');
  await tap(page, 'Storeroom');
  await expect(things(page, 'Blue box')).toHaveCount(3);
});

test('undoes a move', async ({ page }) => {
  await page.goto('/');
  await tap(page, 'Living room');
  await tap(page, 'Television');
  await tap(page, 'Move');
  await putInCupboard(page);
  await tap(page, 'Undo');
  await expect(page.getByText('Living room, TV stand')).toBeVisible();
});

test('removes one of two alike, with undo, everywhere and after a reload', async ({ page }) => {
  await page.goto('/');
  await find(page, 'peg');
  const remove = async () => {
    await results(page).first().getByRole('button').tap();
    await page.waitForTimeout(450);
    await tap(page, 'Remove');
    await expect(results(page)).toHaveCount(1);
  };
  await remove();
  await tap(page, 'Undo');
  await expect(results(page)).toHaveCount(2);
  await remove();
  await page.reload();
  await find(page, 'peg');
  await expect(results(page)).toHaveCount(1);
  await tap(page, 'Cancel');
  await tap(page, 'Storeroom');
  await expect(things(page, 'Blue box')).toHaveCount(3);
});

test('a room can be emptied', async ({ page }) => {
  await page.goto('/');
  await tap(page, 'Living room');
  await tap(page, 'Television');
  await tap(page, 'Remove');
  await expect(page.getByText('Nothing here yet')).toBeVisible();
  await tap(page, 'Undo');
  await expect(things(page, 'TV stand')).toHaveText(['Television']);
  await expect(page.getByRole('heading', { name: 'Living room' })).toBeFocused();
});

test('keeps a new thing after a reload, and says when it cannot', async ({ page }) => {
  await holdUmbrella(page);
  await putInCupboard(page);
  await page.reload();
  await expect(kitchenCard(page)).toHaveCount(4);
  await page.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('full'); }; });
  await tap(page, 'Kitchen');
  await tap(page, 'Teal umbrella');
  await tap(page, 'Remove');
  await tap(page, 'Back to home');
  await expect(page.getByRole('alert')).toContainText('could not save');
});
