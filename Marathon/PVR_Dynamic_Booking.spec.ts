// import { test, expect } from "@playwright/test";

// test("Pvr Ticket Booking", async ({ page, context }) => {

//     await context.grantPermissions(['geolocation']);
//     await page.goto('https://www.pvrcinemas.com/');
//     await page.locator("(//img[@alt='map'])[2]").click();
//     await page.locator("//span[text()='Cinema']").click();
//     await page.locator("//*[@id='cinema']").click();
//     await page.locator("//span[text()='INOX The Marina Mall, OMR, Chennai']").click();
//     await page.locator("//span[text()='3 Dec']").click();
//     await page.locator("//span[text()='MAYAN-BEYOND THE SHADOWS']").click();
//     await page.locator("//span[text()='07:40 PM']").click();
//     await page.locator('//*[@aria-label="Submit"]').click();
//     await page.locator("//button[text()='Accept']").click();
//     await page.locator("//*[@id='EX.EXECUTIVE|J:10']").click();

//     const SeatNum = page.locator("//*[@class='seat-number']");
//     await expect(SeatNum).toBeVisible();

//     const SeatNumber = await SeatNum.textContent();
//     console.log("The Selected Seat Num is:", SeatNumber);

//     const GrandTotal = page.locator("//*[@class='grand-prices']");
//     await expect(GrandTotal).toBeVisible();

//     const TotalAmount = await GrandTotal.textContent();
//     console.log("The Grand Total Amount is:", TotalAmount);

//     const title = await page.title();
//     console.log(title);
//     await page.locator("//*[text()='Proceed']").click();
    

// });






import { test, expect } from '@playwright/test';

test('Verify dynamic movie ticket booking flow in PVR Cinemas', async ({ browser }) => {

    // 1. Create browser context with location permission
    const context = await browser.newContext({
        permissions: ['geolocation'],
        geolocation: {
            latitude: 13.0827,
            longitude: 80.2707
        }
    });

    const page = await context.newPage();

    // 2. Launch PVR website
    await page.goto('https://www.pvrcinemas.com/');

    await page.waitForLoadState('domcontentloaded');

    console.log('PVR website launched successfully');

    // 3. Select Chennai city
    const city = page.getByText('Chennai', { exact: true }).first();

    if (await city.isVisible().catch(() => false)) {
        await city.click();
        console.log('Chennai city selected');
    }

    // 4. Click Cinema option
    await page.getByText('Cinema', { exact: true }).first().click();

    // 5. Select Cinema
    const cinemaDropdown = page.locator('select').first();

    if (await cinemaDropdown.isVisible().catch(() => false)) {

        const options = cinemaDropdown.locator('option');

        const count = await options.count();

        if (count > 1) {
            const value = await options.nth(1).getAttribute('value');

            if (value) {
                await cinemaDropdown.selectOption(value);
                console.log('Cinema selected');
            }
        }
    }

    // 6. Select a future date (exclude Today)
    const dateOptions = page.getByRole('button').filter({
        hasText: /Tomorrow|Dec|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov/i
    });

    if (await dateOptions.count() > 0) {
        await dateOptions.first().click();
        console.log('Future date selected');
    } else {
        console.log('No future date options found');
    }

    // 7. Select Hail Mary movie only

const movie = page.getByText('Hail Mary', { exact: true }).first();

await expect(movie).toBeVisible();

await movie.click();

console.log('Hail Mary movie selected');

// 8. Select available showtime
const showTimes = page.locator('YOUR_SHOWTIME_LOCATOR');

// Verify showtime availability
await expect(showTimes.first()).toBeVisible();

// Select first available showtime
await showTimes.first().click();

console.log('Hail Mary showtime selected');

    // 9. Click Submit button
    const submitButton = page.getByRole('button', {
        name: /submit/i
    });

    if (await submitButton.isVisible().catch(() => false)) {
        await submitButton.click();
    }

    // 10. Handle consent popup
    const consentButton = page.getByRole('button', {
        name: /accept|agree|allow/i
    });

    if (await consentButton.isVisible().catch(() => false)) {
        await consentButton.click();
    }

    // 11. Handle confirmation popup
    const confirmationButton = page.getByRole('button', {
        name: /confirm|continue|yes/i
    });

    if (await confirmationButton.isVisible().catch(() => false)) {
        await confirmationButton.click();
    }

    // 12. Select available seat
const availableSeats = page.locator(
    '[class*="available"], [class*="Available"]'
);

const seatCount = await availableSeats.count();

expect(seatCount, 'No available seats found').toBeGreaterThan(0);

await availableSeats.first().click();

console.log('Seat selected');

// 13. Verify selected seat
const selectedSeats = page.locator(
    '[class*="selected"], [class*="Selected"]'
);

await expect(selectedSeats.first()).toBeVisible();

console.log(
    'Selected seat:',
    await selectedSeats.first().innerText()
);

// 14. Verify ticket amount
const totalAmount = page.getByText(/₹\s*[\d,]+/);

await expect(totalAmount.first()).toBeVisible();

console.log(
    'Ticket amount:',
    await totalAmount.first().innerText()
);

// 15. Verify page title
console.log('Current page title:', await page.title());

// 16. Click Proceed button
const proceedButton = page.getByRole('button', {
    name: /proceed/i
});

await expect(proceedButton).toBeVisible();

await expect(proceedButton).toBeEnabled();

await proceedButton.click();

console.log('Successfully proceeded with movie booking');

await context.close();

});