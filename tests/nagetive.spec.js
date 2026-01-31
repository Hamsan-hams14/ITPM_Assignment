const { test, expect } = require('@playwright/test');

import { test, expect } from '@playwright/test';

test('Neg_Fun_0002 - Email should not transliterate address', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('en email id test@gmail.com');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('என் email id test@gmail.com');
  expect(value).not.toContain('test@gmail.com');
  expect(value).toContain('ஜிமெயில்');
});

test('Neg_Fun_0003 - URL should remain unchanged', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('website https://google.com\n open pannunga');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('website https://google.com\n open பண்ணுங்க');
  expect(value).not.toContain('https://google.com');
  expect(value).toContain('எச்டிடிபிஎஸ்');
  expect(value).toContain('கூகுள்');
});

test('Neg_Fun_0004 - Hashtag formatting issue', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('#HappyDay romba nalla irukku');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('#HappyDay ரொம்ப நல்லா இருக்கு');
  expect(value).not.toContain('#HappyDay');
  expect(value).toContain('#ஹாப்பிடே');
});

test('Neg_Fun_0005 - File extension transliteration issue', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('.pdf download panninen');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('report.pdf download பண்ணினேன்');
  expect(value).not.toContain('report.pdf');
  expect(value).toContain('பிடிஎஃப்');
});

test('Neg_Fun_0006 - Employee ID token issue', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('Unnoda employee ID enga');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('உன்னோட  எம்ப்லாய்  ID  எங்க');
  expect(value).not.toContain(' ID ');
  expect(value).toContain('ஈத்');
});

test('Neg_Fun_0007 - Units, dates and measurement formatting issue', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type(
    'Naan 17-02-2026 la Chennai poganum nu plan panninen. Flight 06:30 AM la start aagum. Airport ku 2 hours munnaadu reach pannalam nu check panninen. Engeyo 3 kg sugar and 2 liters milk kooda vaangi ready panninen. Weather report 15-01-2026 ku 28°C to 32°C nu solluthu. Chennai la evening 05:00 PM ku 60% humidity irukum nu predict pannirukanga. Train la travel panna naaluku 5 km walk pannitu bus ku join panninen. School opening 01-06-2026 ku irukku, so children kku uniform measurements 34 inches chest, 28 inches waist, 36 inches length nu check panninen. Office ku new chair order panninen, adhu 1.2 meters height and 0.6 meters width irukum. Room la paint finish 25 liters color paint vaithirukkom, wall height 3 meters, length 5 meters. 18-01-2026 ku doctor appointment irukku, time 10:30 AM. Monthly electricity meter reading 250 kWh irundhadhu, gas cylinder 12 kg remaining irundhadhu. Naan next week la library visit panninen, distance 2.5 km walk panni reach panninen.'
  );
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('நான் 17-02-2026-ல் சென்னை போகணும்');
  expect(value).toContain('௧௭-௦௨-௨௦௨௬');
  expect(value).toContain('கவ்ஹ்');
});

test('Neg_Fun_0008 - Word today transliteration issue', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('today romba happy');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('today ரொம்ப happy');
  expect(value).not.toContain('today');
  expect(value).toContain('டுடே');
});

test('Neg_Fun_0009 - Percentage formatting issue', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('battery 80% irukku');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('battery 80% இருக்கு');
  expect(value).not.toContain('80%');
  expect(value).toContain('௮௦');
  expect(value).toContain('சதவீதம்');
});

test('Neg_Fun_0010 - Multiline English words conversion issue', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('ippo light illathathaal naanga\nroom vittu engada terrace porom');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('இப்போ light இல்லாததால்');
  expect(value).toContain('லைட்');
  expect(value).toContain('ரூம்');
  expect(value).toContain('டெர்ரஸ்');
});

test('Neg_Fun_0011 - Time and timezone formatting issue', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('meeting 9:00 AM IST');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('meeting 9:00 AM IST');
  expect(value).toContain('௯:௦௦');
  expect(value).toContain('ஐஎஸ்டி');
});

