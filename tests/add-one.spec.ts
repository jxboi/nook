import { expect, test, type Page } from '@playwright/test';

/** Buttons ignore taps for a moment after a new screen appears. */
const settle = (page: Page) => page.waitForTimeout(450);
const tap = async (page: Page, name: string) => {
  await page.getByRole('button', { name, exact: true }).tap();
  await settle(page);
};
const stickers = (page: Page) => page.locator('.sticker');
const unplaced = (page: Page) => page.getByRole('region', { name: 'Not put away yet' });
const photograph = async (page: Page, skipScenes = 0) => {
  await tap(page, 'Add something');
  for (let i = 0; i < skipScenes; i++) await tap(page, 'Point at something else');
  await tap(page, 'Take the picture');
};

test('opens on the home without asking for the camera', async ({ page }) => {
  await page.addInitScript(() => {
    const asked: string[] = [];
    Object.assign(window, { asked });
    if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = () => (asked.push('camera'), Promise.reject());
  });
  const outside: string[] = [];
  page.on('request', (r) => new URL(r.url()).hostname !== 'localhost' && outside.push(r.url()));
  await page.goto('/');
  await expect(stickers(page)).toHaveCount(10);
  await photograph(page);
  await expect(page.getByRole('heading', { name: 'Teal umbrella' })).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { asked: string[] }).asked)).toEqual([]);
  expect(outside).toEqual([]);
});

test('adds a recognised item once, then undoes it', async ({ page }) => {
  await page.goto('/');
  await photograph(page);
  const add = page.getByRole('button', { name: 'Add it' });
  await expect(add).toBeVisible();
  await settle(page);
  const box = (await add.boundingBox())!;
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  await page.touchscreen.tap(x, y);
  await page.touchscreen.tap(x, y);
  await expect(unplaced(page).getByText('Teal umbrella')).toBeVisible();
  await expect(stickers(page)).toHaveCount(11);
  await settle(page);
  await tap(page, 'Undo');
  await expect(stickers(page)).toHaveCount(10);
});

test('corrects a name', async ({ page }) => {
  await page.goto('/');
  await photograph(page);
  await expect(page.getByRole('button', { name: 'Add it' })).toBeVisible();
  await settle(page);
  await tap(page, 'Change the name');
  await expect(page.getByLabel('What is it?')).toBeFocused();
  await page.getByLabel('What is it?').fill('  ');
  await expect(page.getByRole('button', { name: 'Add it' })).toBeDisabled();
  await page.getByLabel('What is it?').fill('Beach umbrella');
  await tap(page, 'Add it');
  await expect(unplaced(page).getByText('Beach umbrella')).toBeVisible();
});

test('claims no name when unsure', async ({ page }) => {
  await page.goto('/');
  await photograph(page, 1);
  await expect(page.getByRole('heading', { name: 'Not sure. Is it one of these?' })).toBeVisible();
  await expect(page.getByLabel('What is it?')).toHaveValue('');
  await expect(page.getByRole('button', { name: 'Add it' })).toBeDisabled();
  await settle(page);
  await tap(page, 'Phone charger');
  await tap(page, 'Add it');
  await expect(unplaced(page).getByText('Phone charger')).toBeVisible();
});

test('skips a suggestion and saves nothing', async ({ page }) => {
  await page.goto('/');
  await photograph(page);
  await expect(page.getByRole('button', { name: 'Skip this' })).toBeVisible();
  await settle(page);
  await tap(page, 'Skip this');
  await expect(stickers(page)).toHaveCount(10);
});

test('keeps keyboard focus on the home screen', async ({ page }) => {
  const focused = () => page.evaluate(() => document.activeElement?.textContent);
  await page.goto('/');
  await tap(page, 'Add something');
  await tap(page, 'Close camera');
  expect(await focused()).toBe('My home');
  await photograph(page);
  await expect(page.getByRole('button', { name: 'Add it' })).toBeVisible();
  await settle(page);
  await tap(page, 'Add it');
  await tap(page, 'Undo');
  expect(await focused()).toBe('My home');
});

test('can reach Add it on a very short screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 300 });
  await page.goto('/');
  await photograph(page, 1);
  await expect(page.getByRole('button', { name: 'Phone charger' })).toBeVisible();
  await settle(page);
  await tap(page, 'Phone charger');
  await page.getByRole('button', { name: 'Add it' }).scrollIntoViewIfNeeded();
  await expect(page.getByRole('button', { name: 'Add it' })).toBeInViewport({ ratio: 1 });
});

test('says when nothing is in view or reading fails', async ({ page }) => {
  await page.goto('/');
  await photograph(page, 3);
  await expect(page.getByText("Can't see anything. Try a different view.")).toBeVisible();
  await page.goto('/?reader=fail');
  await photograph(page);
  await expect(page.getByText('That did not work. Try again.')).toBeVisible();
});

test('ignores an answer that arrives after leaving', async ({ page }) => {
  await page.goto('/?reader=slow');
  await photograph(page);
  await expect(page.getByText('Looking')).toBeVisible();
  await tap(page, 'Close camera');
  await page.waitForTimeout(4200);
  await expect(page.getByRole('button', { name: 'Add something' })).toBeVisible();
  await expect(stickers(page)).toHaveCount(10);
});
