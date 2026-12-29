import{test} from '@playwright/test'
//import { title } from 'node:process';
//import { text } from 'node:stream/consumers';

    test ('EditLead', async({page}) => {

    
        await page.goto("http://leaftaps.com/opentaps/control/main");
        await page.locator('#username').fill('Demosalesmanager');
        await page.locator('#password').fill('crmsfa');
        await page.locator('.decorativeSubmit').click();
        await page.locator("a:text('CRM/SFA')").click();
        await page.locator('a:text("Leads")').click();
        await page.getByRole('link', { name: 'Find Leads' }).click();
        await page.getByRole('textbox', { name: 'First name' }).fill('Sanjay');
        await page.getByRole('button', { name: 'Find Leads' }).click();
        await page.locator("(//a[contains(@href,'viewLead')])[8]").click();
        await page.getByText('Edit').click();
        await page.locator("//input[@id='updateLeadForm_companyName']").fill('Deloitte');
        await page.locator("//input[@id='updateLeadForm_annualRevenue']").fill('5000000');
        await page.locator("//input[@id='updateLeadForm_departmentName']").fill('Architect');
        await page.locator("//*[@id='updateLeadForm_description']").fill('One Day');
        await page.locator("//input[@value='Update']").click();
        console.log('Page Title:', await page.title());



});