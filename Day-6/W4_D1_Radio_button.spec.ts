
import { test, expect } from "@playwright/test";

test("Radiobutton validations", async ({ page }) => {

    // Navigate to URL
    await page.goto("https://leafground.com/radio.xhtml");

    // Default selected browser
    await expect(page.locator("//input[@id='j_idt87:console2:2']")).toBeChecked();

    const defaultBrowser = await page.locator("//label[@for='j_idt87:console2:2']").textContent();
    console.log("Default selected browser: " + defaultBrowser);


    // Select Chrome
    await page.locator("(//label[text()='Chrome'])[1]").click();

    await expect(page.locator("//input[@id='j_idt87:console1:0']")).toBeChecked();

    const browser = await page.locator("//label[@for='j_idt87:console1:0']").textContent();
    console.log("Favorite browser selected: " + browser);


    // Select Chennai
    await page.locator("//label[text()='Chennai']").click();

    const city = await page.locator("//label[text()='Chennai']").textContent();
    console.log("City selected: " + city);


    // Age group validation
    await expect(page.locator("//input[@id='j_idt87:age:1']")).toBeChecked();

    const age = await page.locator("//label[@for='j_idt87:age:1']").textContent();
    console.log("Age group selected: " + age);

});


