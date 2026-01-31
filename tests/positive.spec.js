/*const { test, expect } = require('@playwright/test');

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

// Pos_Fun_0002
test('Pos_Fun_0002 - careful aa iru', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('careful aa iru');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('careful aa iru');
});

// Pos_Fun_0003
test('Pos_Fun_0003 - veetukku pogalam', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('veetukku pogalam');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('veetukku pogalam');
});

// Pos_Fun_0004
test('Pos_Fun_0004 - romba santhosham', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('romba santhosham');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('romba santhosham');
});

// Pos_Fun_0005
test('Pos_Fun_0005 - seri okay', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('seri okay');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('seri okay');
});

// Pos_Fun_0006
test('Pos_Fun_0006 - naan veetla iruken', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('naan veetla iruken');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('naan veetla iruken');
});

// Pos_Fun_0007
test('Pos_Fun_0007 - call pannu', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('call pannu');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('call pannu');
});

// Pos_Fun_0008
test('Pos_Fun_0008 - Tamilnadu oru periya state', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('Tamilnadu oru periya state.');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('Tamilnadu oru periya state.');
});

// Pos_Fun_0009
test('Pos_Fun_0009 - enakku velai irukku naan poren', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('enakku velai irukku naan poren.');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('enakku velai irukku naan poren.');
});

// Pos_Fun_0010
test('Pos_Fun_0010 - Naan saapida poren', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('Naan saapida poren.');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('Naan saapida poren.');
});

// Pos_Fun_0011
test('Pos_Fun_0011 - konjam late aagum', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('konjam late aagum');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('konjam late aagum');
});

// Pos_Fun_0012
test('Pos_Fun_0012 - Avargal vanthaargal', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('Avargal vanthaargal');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('Avargal vanthaargal');
});

// Pos_Fun_0013
test('Pos_Fun_0013 - nalla pannuva', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('nalla pannuva');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('nalla pannuva');
});

// Pos_Fun_0014
test('Pos_Fun_0014 - illa vendam', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('illa vendam');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('illa vendam');
});

// Pos_Fun_0015
test('Pos_Fun_0015 - sari vidu', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('sari, vidu.');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('sari, vidu.');
});

// Pos_Fun_0016
test('Pos_Fun_0016 - naan trip poren', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('naan trip poren');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('naan trip poren');
});

// Pos_Fun_0017
test('Pos_Fun_0017 - naan sammatham', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('naan sammatham');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('naan sammatham');
});

// Pos_Fun_0018
test('Pos_Fun_0018 - door saathunga', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('door saathunga');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('door saathunga');
});

// Pos_Fun_0019
test('Pos_Fun_0019 - dei seekiram vaa', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('dei seekiram vaa');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('dei seekiram vaa');
});

// Pos_Fun_0020
test('Pos_Fun_0020 - ava ellam ready', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('textarea').first();
  await inputBox.type('ava ellam ready, neeum ready aay');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);
  const value = await inputBox.inputValue();
  expect(value).not.toContain('ava ellam ready, neeum ready aay');
});
*/