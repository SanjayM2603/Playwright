
import { test, expect } from "@playwright/test";

test("Handle Confirm Alert", async ({ page }) => {

    // 1. Navigate to the URL
    await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm");

    // 2. Handle the alert
    page.on("dialog", async (dialog) => {

        // Get alert message
        console.log("Alert Message:", dialog.message());

        // Get alert type
        console.log("Alert Type:", dialog.type());

        // Accept the alert
        await dialog.accept();
    });

    // 3. Locate the iframe and click Try it
    const frame = page.frameLocator("#iframeResult");

    await frame.getByRole("button", { name: "Try it" }).click();

    // 4. Verify the displayed message
    const result = frame.locator("#demo");

    await expect(result).toHaveText("You pressed OK!");

    //console.log("Displayed Text:", await result.textContent());

        console.log("Displayed Text:", await result.innerText());


});
