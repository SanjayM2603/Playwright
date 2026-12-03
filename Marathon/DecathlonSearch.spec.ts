import { test, expect } from "@playwright/test";

test("Decathlon Search", async ({ page }) => {

    await page.goto("https://www.decathlon.in/");
    const title1 = await page.title();
    await console.log("Page Title:", title1);
    await expect(title1).toContain("Sportswear");

    const SearchIcon = await page.locator('//*[@type="search"]');
    await SearchIcon.click();
    await expect(SearchIcon).toBeEnabled();

    await SearchIcon.fill('shoes');
    await expect(SearchIcon).toHaveValue("shoes");

// Wait for search suggestions
await page.getByText("Top Products").waitFor();

// Select the relevant search suggestion if available
await SearchIcon.press("Enter");

// Wait for navigation
await page.waitForURL(/search/i, { timeout: 15000 });
    const title2 = await page.title();
    await console.log("Page Title:", title2);
    await expect(title2).toContain("Search | shoes");

    await page.locator('//*[@data-test-id="title:Category"]').click();
    const sportsShoeCheckbox = page.locator("//*[@data-test-id='filter-checkbox-nature_id_en-Sport Shoes']");
    await sportsShoeCheckbox.check();
    // await expect(sportsShoeCheckbox).toBeChecked();

    await page.locator('//*[@data-test-id="title:Gender"]').click();
    const GenderCheckBox = page.locator('//*[@data-test-id="filter-checkbox-gender_id_en-MEN"]');
    await GenderCheckBox.check();

    await page.locator('//*[@data-test-id="title:Size"]').click();
    const SizeCheckBox = page.locator('//*[@data-test-id="filter-checkbox-indian_size-UK 10.5 - EU 45"]');
    await SizeCheckBox.check();

    await page.locator('//*[@data-test-id="sort-bar-desktop:dropdown-button"]').click();
    //const SortOption = page.locator("//span[normalize-space()='Price (high → low)']").click();
    const SortOption = page.locator("//span[normalize-space()='Price (high → low)']");
    await SortOption.click();

   // await page.locator("[data-test-id='product-card-title']").first().click();
   await page.getByRole("link", {
    name: "Kuikma Padel Shoes PS Stab - Blue"
    }).click();
    
    await page.locator("//span[normalize-space()='UK 10.5 - EU 45']").click();

    await page.locator('//*[@data-test-id="pdp:add-to-cart-button"]').click();
    await page.locator('//*[@data-test-id="button"]').click();
    const totalPrice = page.locator("//*[@data-test-id='cart:cart-checkout-total-cart-value']");
    const price = await totalPrice.textContent();
    console.log("Total Price:", price);
    

});


