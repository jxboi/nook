import { expect, test } from '@playwright/test';
import { inCupboard, kitchenCard, photograph, putInCupboard, settle, tap } from './steps';

test('opens on the home without asking for the camera', async ({ page }) => {
  await page.addInitScript(() => {
    const asked: string[] = [];
    Object.assign(window, { asked });
    if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = () => (asked.push('camera'), Promise.reject());
  });
  const outside: string[] = [];
  page.on('request', (r) => new URL(r.url()).hostname !== 'localhost' && outside.push(r.url()));
  await page.goto('/');
  await expect(kitchenCard(page)).toHaveCount(3);
  await photograph(page);
  await expect(page.getByRole('heading', { name: 'Teal umbrella' })).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { asked: string[] }).asked)).toEqual([]);
  expect(outside).toEqual([]);
});

test('adds a recognised item once, then undoes it', async ({ page }) => {
  await page.goto('/');
  await photograph(page);
  const add = page.getByRole('button', { name: 'Choose a room' });
  await expect(add).toBeVisible();
  await settle(page);
  const box = (await add.boundingBox())!;
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  await page.touchscreen.tap(x, y);
  await page.touchscreen.tap(x, y);
  await settle(page);
  await putInCupboard(page);
  await expect(inCupboard(page)).toHaveText(['Teal umbrella']);
  await settle(page);
  await tap(page, 'Undo');
  await expect(kitchenCard(page)).toHaveCount(3);
});

test('corrects a name', async ({ page }) => {
  await page.goto('/');
  await photograph(page);
  await expect(page.getByRole('button', { name: 'Choose a room' })).toBeVisible();
  await settle(page);
  await tap(page, 'Change the name');
  await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused();
  await page.getByRole('textbox', { name: 'Name' }).fill('  ');
  await expect(page.getByRole('button', { name: 'Choose a room' })).toBeDisabled();
  await page.getByRole('textbox', { name: 'Name' }).fill('Beach umbrella');
  await tap(page, 'Choose a room');
  await settle(page);
  await putInCupboard(page);
  await expect(inCupboard(page)).toHaveText(['Beach umbrella']);
});

test('claims no name when unsure', async ({ page }) => {
  await page.goto('/?scene=charger');
  await photograph(page);
  await expect(page.getByRole('heading', { name: 'What is this?' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Choose a room' })).toHaveCount(0);
  await settle(page);
  await tap(page, 'Phone charger');
  await expect(page.getByRole('heading', { name: 'Phone charger' })).toBeFocused();
  await tap(page, 'Choose a room');
  await settle(page);
  await putInCupboard(page);
  await expect(inCupboard(page)).toHaveText(['Phone charger']);
});

test('takes a typed name when no suggestion fits', async ({ page }) => {
  await page.goto('/?scene=charger');
  await photograph(page);
  await expect(page.getByRole('heading', { name: 'What is this?' })).toBeVisible();
  await settle(page);
  await tap(page, 'Something else');
  await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused();
  await expect(page.getByRole('button', { name: 'Choose a room' })).toBeDisabled();
  await page.getByRole('textbox', { name: 'Name' }).fill('Camera charger');
  await page.keyboard.press('Enter');
  await settle(page);
  await putInCupboard(page);
  await expect(inCupboard(page)).toHaveText(['Camera charger']);
});

test('skips a suggestion and saves nothing', async ({ page }) => {
  await page.goto('/');
  await photograph(page);
  await expect(page.getByRole('button', { name: 'Choose a room' })).toBeVisible();
  await settle(page);
  await tap(page, 'Back to camera');
  await tap(page, 'Close camera');
  await expect(kitchenCard(page)).toHaveCount(3);
});

test('keeps keyboard focus on the home screen', async ({ page }) => {
  const focused = () => page.evaluate(() => document.activeElement?.textContent);
  await page.goto('/');
  await tap(page, 'Add item');
  await tap(page, 'Close camera');
  expect(await focused()).toBe('Home');
  await photograph(page);
  await expect(page.getByRole('button', { name: 'Choose a room' })).toBeVisible();
  await settle(page);
  await tap(page, 'Choose a room');
  await tap(page, 'Cancel');
  expect(await focused()).toBe('Home');
});

test('can reach Choose a room on a very short screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 300 });
  await page.goto('/?scene=charger');
  await photograph(page);
  await expect(page.getByRole('button', { name: 'Phone charger' })).toBeVisible();
  await settle(page);
  await tap(page, 'Phone charger');
  await page.getByRole('button', { name: 'Choose a room' }).scrollIntoViewIfNeeded();
  await expect(page.getByRole('button', { name: 'Choose a room' })).toBeInViewport({ ratio: 1 });
});

test('says when nothing is in view or reading fails', async ({ page }) => {
  await page.goto('/?scene=empty');
  await photograph(page);
  await expect(page.getByText("Can't see anything. Try a different view.")).toBeVisible();
  await tap(page, 'Take the picture');
  await expect(page.getByRole('heading', { name: 'Teal umbrella' })).toBeVisible();
  await page.goto('/?reader=fail');
  await photograph(page);
  await expect(page.getByText("That didn't work. Try again.")).toBeVisible();
});

test('ignores an answer that arrives after leaving', async ({ page }) => {
  await page.goto('/?reader=slow');
  await photograph(page);
  await expect(page.getByRole('status')).toHaveText('Identifying item…');
  await expect(page.getByRole('button', { name: 'Take the picture' })).toBeHidden();
  await expect(page.getByRole('button', { name: 'Choose a room' })).toBeHidden();
  await tap(page, 'Close camera');
  await page.waitForTimeout(4200);
  await expect(page.getByRole('button', { name: 'Add item', exact: true })).toBeVisible();
  await expect(kitchenCard(page)).toHaveCount(3);
});

test('shows keyboard focus on the camera button', async ({ page }) => {
  await page.goto('/');
  await tap(page, 'Add item');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  const shutter = page.getByRole('button', { name: 'Take the picture' });
  await expect(shutter).toBeFocused();
  await expect(shutter).toHaveCSS('outline-style', 'solid');
  await expect(shutter).toHaveCSS('outline-color', 'rgb(47, 95, 208)');
});

test('a double tap on an answer does not also open name editing', async ({ page }) => {
  await page.goto('/?scene=charger');
  await photograph(page);
  const answer = page.getByRole('button', { name: 'Power adapter' });
  await expect(answer).toBeVisible();
  await settle(page);
  const box = (await answer.boundingBox())!;
  for (let i = 0; i < 2; i++) await page.touchscreen.tap(box.x + box.width - 12, box.y + box.height / 2);
  await expect(page.getByRole('heading', { name: 'Power adapter' })).toBeVisible();
  await expect(page.getByRole('textbox')).toHaveCount(0);
});
