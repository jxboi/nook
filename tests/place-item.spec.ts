import { expect, test } from '@playwright/test';
import { holdUmbrella, inCupboard, kitchen, KITCHEN_AT_START, putInCupboard, settle, tap } from './steps';

test('puts one item in the chosen spot', async ({ page }) => {
  await holdUmbrella(page);
  await expect(page.getByRole('heading', { name: 'Which room?' })).toBeFocused();
  await tap(page, 'Kitchen');
  await expect(page.getByRole('heading', { name: 'Where in the kitchen?' })).toBeFocused();
  const box = (await page.getByRole('button', { name: 'Cupboard' }).boundingBox())!;
  for (let i = 0; i < 2; i++) await page.touchscreen.tap(box.x + 40, box.y + 30);
  await expect(page.getByRole('heading', { name: 'Kitchen' })).toBeVisible();
  await expect(inCupboard(page)).toHaveText(['Teal umbrella']);
  await settle(page);
  await tap(page, 'Back to home');
  await expect(kitchen(page)).toHaveAccessibleName(`${KITCHEN_AT_START}, Teal umbrella`);
});

test('reaches a nested spot, clear of the Undo bar', async ({ page }) => {
  await holdUmbrella(page);
  await tap(page, 'Storeroom');
  await tap(page, 'Hooks');
  const thing = (await page.getByRole('region', { name: 'Hooks' }).getByRole('listitem').boundingBox())!;
  const bar = (await page.getByRole('status').boundingBox())!;
  expect(thing.y + thing.height).toBeLessThanOrEqual(bar.y);
  await tap(page, 'Undo');
  await holdUmbrella(page);
  await tap(page, 'Bedroom');
  await tap(page, 'Wardrobe, top shelf');
  await expect(page.getByRole('region', { name: 'Wardrobe, top shelf' }).getByRole('listitem')).toHaveText(['Red backpack', 'Teal umbrella']);
});

test('goes back to choose another room', async ({ page }) => {
  await holdUmbrella(page);
  await tap(page, 'Bedroom');
  await tap(page, 'Back to rooms');
  await putInCupboard(page);
  await expect(inCupboard(page)).toHaveText(['Teal umbrella']);
});

test('cancel and undo leave the home as it was', async ({ page }) => {
  await holdUmbrella(page);
  await tap(page, 'Cancel');
  await expect(kitchen(page)).toHaveAccessibleName(KITCHEN_AT_START);
  await holdUmbrella(page);
  await putInCupboard(page);
  await tap(page, 'Undo');
  await expect(kitchen(page)).toHaveAccessibleName(KITCHEN_AT_START);
});

test('drags the item to a room, and a missed drop does nothing', async ({ page }) => {
  await holdUmbrella(page);
  const held = (await page.locator('.can-drag').boundingBox())!;
  const room = (await page.getByRole('button', { name: 'Bedroom' }).boundingBox())!;
  const drag = async (x: number, y: number) => {
    await page.mouse.move(held.x + 38, held.y + 38);
    await page.mouse.down();
    await page.mouse.move(x, y, { steps: 5 });
  };
  await drag(held.x + 150, held.y + 20);
  await page.mouse.up();
  await expect(page.getByRole('heading', { name: 'Which room?' })).toBeVisible();
  await expect.poll(() => page.locator('.can-drag').boundingBox()).toEqual(held);
  await drag(room.x + 60, room.y + 60);
  await expect(page.getByRole('button', { name: 'Bedroom' })).toHaveClass(/is-over/);
  await page.mouse.up();
  await expect(page.getByRole('heading', { name: 'Where in the bedroom?' })).toBeVisible();
});

test('a double tap on Something else keeps focus in the name box', async ({ page }) => {
  await page.goto('/?scene=charger');
  await tap(page, 'Add');
  await tap(page, 'Take the picture');
  const other = page.getByRole('button', { name: 'Something else' });
  await expect(other).toBeVisible();
  await settle(page);
  const box = (await other.boundingBox())!;
  for (let i = 0; i < 2; i++) await page.touchscreen.tap(box.x + 60, box.y + 30);
  await page.waitForTimeout(100);
  await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused();
});

test('a second finger does not take over a drag', async ({ page }) => {
  await holdUmbrella(page);
  const held = (await page.locator('.can-drag').boundingBox())!;
  const room = (await page.getByRole('button', { name: 'Kitchen' }).boundingBox())!;
  const touch = await page.context().newCDPSession(page);
  const first = { x: held.x + 30, y: held.y + 40, id: 1 };
  const second = { x: held.x + 50, y: held.y + 40, id: 2 };
  const onRoom = { x: room.x + 60, y: room.y + 60 };
  const send = (type: 'touchStart' | 'touchMove' | 'touchEnd', touchPoints: object[]) =>
    touch.send('Input.dispatchTouchEvent', { type, touchPoints: touchPoints as [] });
  await send('touchStart', [first]);
  await send('touchStart', [first, second]);
  await send('touchMove', [first, { ...second, ...onRoom }]);
  await send('touchMove', [first]); // leaving a finger out lifts it
  await expect(page.getByRole('heading', { name: 'Which room?' })).toBeVisible();
  await send('touchMove', [{ ...first, ...onRoom }]);
  await send('touchEnd', []);
  await expect(page.getByRole('heading', { name: 'Where in the kitchen?' })).toBeVisible();
});

test('an item grabbed while gliding home stays under the finger', async ({ page }) => {
  await holdUmbrella(page);
  const item = page.locator('.can-drag');
  const held = (await item.boundingBox())!;
  // In the page, so the second grab lands well inside the 0.18 second glide.
  const gap = await item.evaluate(async (el, { x, y }) => {
    const fire = (type: string, clientX: number, clientY: number) =>
      el.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 1, isPrimary: true, clientX, clientY }));
    const frames = async (n: number) => { for (let i = 0; i < n; i++) await new Promise(requestAnimationFrame); };
    el.setPointerCapture = () => {};
    fire('pointerdown', x, y);
    fire('pointermove', x + 200, y);
    await frames(2);
    fire('pointerup', x + 200, y);
    await frames(4);
    const at = el.getBoundingClientRect();
    const [px, py] = [at.x + at.width / 2, at.y + at.height / 2];
    fire('pointerdown', px, py);
    fire('pointermove', px + 5, py);
    await frames(2);
    const now = el.getBoundingClientRect();
    return { glide: at.x, off: Math.abs(now.x + now.width / 2 - px - 5) };
  }, { x: held.x + 38, y: held.y + 38 });
  expect(gap.glide).toBeGreaterThan(held.x + 5);
  expect(gap.off).toBeLessThan(25);
});
