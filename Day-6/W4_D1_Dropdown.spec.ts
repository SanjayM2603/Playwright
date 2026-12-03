


// import {test,expect} from "@playwright/test";
// test("Dropdown validations", async ({page}) =>{
//     await page.goto("https://leafground.com/select.xhtml");
//     await page.locator("//select[@class='ui-selectonemenu']").click();
//     await page.locator("//select").first().selectOption({ label: "Playwright" });
//     let options = page.locator("(//select)[1]/option");
//     let count = await options.count();
//     console.log("Total Options: " + count);
//     for(let i=0;i<count;i++)
//     {
//         console.log(await options.nth(i).textContent());
        
//     }
//     await page.locator("(//div[contains(@class,'ui-selectonemenu-trigger')])[1]").click();
//     await page.locator("//li[text()='India']").click();

//     await page.locator("(//div[contains(@class,'ui-selectonemenu-trigger')])[2]").click();
//     await expect(page.locator("//li[text()='Chennai']")).toBeVisible();

//     await page.locator("//li[text()='Chennai']").click();


//     await page.locator("//button[@role='button' and @aria-label='Show Options']").click();

//     await page.locator("//li[normalize-space()='Selenium WebDriver']").click();
//     await page.locator("//button[@role='button' and @aria-label='Show Options']").click();
//     await page.locator("//li[normalize-space()='Playwright']").click();
//     await page.locator("//button[@role='button' and @aria-label='Show Options']").click();
//     await page.locator("//li[normalize-space()='JMeter']").click();

//     await page.keyboard.press("Escape");

//     //await page.locator("//h5[text()='Choose Language']").click();
//     await page.locator("(//div[contains(@class,'ui-selectonemenu-trigger')])[3]").click();
//     await page.locator("//li[text()='English']").click();

    
//     await page.locator("(//div[contains(@class,'ui-selectonemenu-trigger')])[4]").click();

//     let values = page.locator("//ul[@role='listbox']/li");
//     let valueCount = await values.count();

//     console.log("Values:",valueCount);

//     for (let i = 0; i < valueCount; i++) {
//         console.log(await values.nth(i).textContent());
//     }

    
//     await page.locator("//li[text()='Two']").click();

// });



import { test, expect } from "@playwright/test";

test("Validate dropdowns", async ({ page }) => {

    // Navigate to URL
    await page.goto("https://leafground.com/select.xhtml");

    // Select favorite UI automation tool
    await page.selectOption('//select[@class="ui-selectonemenu"]', { label: 'Selenium' });
    await page.selectOption('//select[@class="ui-selectonemenu"]', { index: 2 });

    // Get the count and print all the values
    const dropdownCounts = page.locator('//select[@class="ui-selectonemenu"]/option');
    const dropdownValues = await dropdownCounts.count();

    console.log('Favorite UI automation tool dropdown values count:', dropdownValues);
    console.log("Favorite UI automation tool dropdown values are:");

    for (let index = 1; index <= dropdownValues; index++) {
        console.log(await page.locator(`(//select[@class="ui-selectonemenu"]/option)[${index}]`).innerText());
    }

    // Choose your preferred Country
    await page.locator('//label[text()="Select Country"]').click();
    await page.locator('//div[@class="ui-selectonemenu-items-wrapper"]/ul/li[text()="Germany"]').click();

    await expect(page.locator('//div[contains(@id,"country")]/label')).toHaveText("Germany");

    console.log("Preferred country is selected as " + await page.locator('//div[contains(@id,"country")]/label').innerText());

    // Confirm cities
    console.log("Cities listed are:");

    await page.locator('//label[text()="Select City"]').click();

    const items = page.locator('//div[contains(@id,"city_panel")]//child::ul/li');
    const cityCount = await items.count();

    console.log('City count:', cityCount);

    for (let i = 0; i < cityCount; i++) {
        console.log(await items.nth(i).textContent());
    }

    // Choose any three courses from the dropdown
    for (let index = 1; index <= 3; index++) {

        await page.locator('//button[@aria-label="Show Options"]/span[@class="ui-button-text"]').click();

        await page.locator(`//span[contains(@id,"auto-complete_panel")]/ul/li[${index}]`).click();

    }

    console.log("Selected courses:");

    const selectedCourses = page.locator('//ul[contains(@class,"autocomplete-multiple-container")]/li/span[2]');

    console.log(await selectedCourses.allTextContents());

    await expect(selectedCourses).toHaveCount(3);

    // Choose Language
    await page.locator('//label[text()="Select Language"]').click();

    const languageDropdown = page.locator('//div[contains(@id,"lang_panel")]//ul[contains(@id,"lang_items")]/li');

    const languageCount = await languageDropdown.count();

    // Print all languages from dropdown
    console.log('Total languages:', languageCount);

    for (let index = 1; index <= languageCount; index++) {
        console.log(await page.locator(`//div[contains(@id,"lang_panel")]//ul[contains(@id,"lang_items")]/li[${index}]`).innerText());
    }

    // Select Tamil
    await page.locator('//ul[contains(@id,"lang_items")]/li[text()="Tamil"]').click();

    // Select Two irrespective of the language chosen
    await page.locator('//label[contains(@id,"value_label")]').click();

    await page.locator('//ul[contains(@id,"value_items")]/li[2]').click();

    console.log("Selected language is " + await page.locator('//label[contains(@id,"value_label")]').innerText());

});
