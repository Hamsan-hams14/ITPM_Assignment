const { test, expect } = require('@playwright/test');

// Pos_Fun_0001
test('Pos_Fun_0001 - konjam help pannunga', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('konjam help pannunga');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('konjam help pannunga');
});