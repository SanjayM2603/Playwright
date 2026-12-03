

import { test, expect } from '@playwright/test';
test('Validating Text Box States', async ({ page })=> {

    await page.goto('https://leafground.com/input.xhtml');

    let disLoc = await page.locator('//*[@placeholder="Disabled"]');
    await expect(disLoc).toBeDisabled();

   let EnabName = await page.locator('//*[@placeholder="Babu Manickam"]');
   await expect(EnabName).toBeEditable();
   await EnabName.fill("Sanjay");

   let EnabAnotherExm = await page.locator('//*[@value="Chennai"]');
   await expect.soft(EnabAnotherExm).toBeDisabled();

   let TextBoxx = await page.locator('//*[@value="Can you clear me, please?"]');
   await TextBoxx.fill("");
   await TextBoxx.fill("Playwright Learning");


});