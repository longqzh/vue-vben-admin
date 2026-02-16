import type { Page } from '@playwright/test';

import { expect } from '@playwright/test';

export async function authLogin(page: Page) {
  // Ensure login form is present
  const usernameInput = await page.locator(`input[name='username']`);
  await expect(usernameInput).toBeVisible();

  const passwordInput = await page.locator(`input[name='password']`);
  await expect(passwordInput).toBeVisible();

  const sliderCaptcha = await page.locator(`div[name='captcha']`);
  const sliderCaptchaAction = await page.locator(`div[name='captcha-action']`);
  await expect(sliderCaptcha).toBeVisible();
  await expect(sliderCaptchaAction).toBeVisible();

  // Drag the captcha slider
  // Get the bounding box of the draggable button
  const sliderCaptchaBox = await sliderCaptcha.boundingBox();
  if (!sliderCaptchaBox) throw new Error('滑块未找到');

  const actionBoundingBox = await sliderCaptchaAction.boundingBox();
  if (!actionBoundingBox) throw new Error('要拖动的按钮未找到');

  // Calculate start and target positions
  const startX = actionBoundingBox.x + actionBoundingBox.width / 2; // x coordinate of div center
  const startY = actionBoundingBox.y + actionBoundingBox.height / 2; // y coordinate of div center

  const targetX = startX + sliderCaptchaBox.width + actionBoundingBox.width; // drag distance to the right
  const targetY = startY; // y coordinate remains the same

  // Simulate mouse drag
  await page.mouse.move(startX, startY); // Move to the center of the action
  await page.mouse.down(); // Press the mouse
  await page.mouse.move(targetX, targetY, { steps: 20 }); // Drag to the target position
  await page.mouse.up(); // Release the mouse

  // After dragging, assert that the action moved to the expected position
  const newActionBoundingBox = await sliderCaptchaAction.boundingBox();
  expect(newActionBoundingBox?.x).toBeGreaterThan(actionBoundingBox.x);

  // Verification succeeded — click to log in
  await page.waitForTimeout(300);
  await page.getByRole('button', { name: 'login' }).click();
}
