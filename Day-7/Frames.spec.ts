
import { test } from "@playwright/test";

test("Learn to handle webelelements within the iframe",async ({page}) => {


    await page.goto("https://leafground.com/frame.xhtml");

    const allframe = page.frames() // frames is an inbuilt method to retreive thw number frames present in the web page
    const frameCount = allframe.length

    console.log(`The number of frames is ${frameCount}`);


    await allframe[0].title()// first main page =>First frame => title of the main page 

    for (let index = 0; index < frameCount; index++) { 
       
        let title = await allframe[index].title()

        console.log(`The title of the iframe are ${title}`);
        
    }

    const frameRef = page.frameLocator('[src="default.xhtml"]'); // frame that is inside the main page

    await frameRef.locator("#Click").click();

    //  await page.locator("").click() => it will automatically switch to the main page by using page reference in playwright

    await page.waitForTimeout(3000)

    const InsideFrame = await page.locator('//h5[contains(text(),"Click Me (Inside frame)")]').innerText()

    console.log(InsideFrame);

    const frame_outerFrame = page.frameLocator('[src="page.xhtml"]');

    const frame_innerFrame = frame_outerFrame.frameLocator('[id="frame2"]');

    await frame_innerFrame.locator('#Click').click();

    const InsideNestedFrame = await page.locator('//h5[contains(text(),"Click Me (Inside Nested frame)")]').innerText()

    console.log(InsideNestedFrame);


})
