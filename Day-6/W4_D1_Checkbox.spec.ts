


import {test,expect} from "@playwright/test"
    test("Checkbox validations",async({page})=>{
        await page.goto("https://leafground.com/checkbox.xhtml");
        await page.locator("(//div[contains(@class,'ui-chkbox-box')])[1]").click();
        await page.locator("(//div[contains(@class,'ui-chkbox-box')])[2]").click();
        
        await expect(page.locator("//span[text()='Checked']")).toBeVisible();
        await page.locator("//label[text()='Java']/preceding-sibling::div").click();
        await page.locator("(//div[contains(@class,'ui-chkbox-box')])[8]").click();
        
        await expect(page.locator("//p[contains(text(),'State =')]")).toBeVisible();
        console.log(await page.locator("//p[contains(text(),'State =')]").textContent());
        await page.locator("//div[@class='ui-toggleswitch-slider']").click();
        
        await expect(page.locator("//span[text()='Checked']")).toBeVisible();
        await page.locator("//span[@class='ui-icon ui-icon-triangle-1-s']").click();
        await page.locator("//label[text()='Miami']/preceding-sibling::div").click();
        await page.locator("//label[text()='London']/preceding-sibling::div").click();
        await page.locator("//label[text()='Paris']/preceding-sibling::div").click();
        

    })



