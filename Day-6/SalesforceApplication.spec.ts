import { test, expect } from "@playwright/test";

test.use({
  storageState: "Data/login_salesforce.json"
});

test("Create Lead", async ({ page }) => {

  await page.goto("https://testleaf22-dev-ed.develop.my.salesforce.com/lightning/page/home");

  await page.getByRole("button", { name: "App Launcher" }).click();

  await page.getByRole("button", { name: "View All" }).click();

  await page.getByPlaceholder("Search apps and items...").fill("Sales");

  await page.getByText("Sales").click();

  await page.getByRole("link", { name: "Leads" }).click();

  await page.getByRole("button", { name: "New" }).click();

  await page.locator("//button[@name='salutation']").click();
  await page.locator("//span[text()='Ms.']").click();

  await page.locator("//input[@name='lastName']").fill("Soundharrajan");

  await page.locator("//input[@name='Company']").fill("TCS");

  await page.getByRole("button", { name: "Save", exact: true }).click();

  await expect(page.locator("//slot[@name='primaryField']")).toContainText("Soundharrajan");

});