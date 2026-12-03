

import{test} from '@playwright/test'
//import { title } from 'node:process';
//import { text } from 'node:stream/consumers';

    test ('CssAssignment', async({page}) => {

    
        await page.goto("http://leaftaps.com/opentaps/control/main");
        await page.locator('#username').fill('Demosalesmanager');
        await page.locator('#password').fill('crmsfa');
        await page.locator('.decorativeSubmit').click();
        await page.locator("a:text('CRM/SFA')").click();
        await page.locator('a:text("Leads")').click();
        await page.locator("a:text('Create Lead')").click();
        await page.locator('#createLeadForm_companyName').fill('EY');
        await page.locator('#createLeadForm_firstName').fill('Sanjayyy');
        await page.locator('#createLeadForm_lastName').fill('M');
        await page.locator('#createLeadForm_personalTitle').fill('Mr.');
        await page.locator('#createLeadForm_generalProfTitle').fill('Test Engineer');
        await page.locator('#createLeadForm_annualRevenue').fill('5000000');
        await page.locator('#createLeadForm_departmentName').fill('Testing');
        await page.locator('#createLeadForm_primaryPhoneNumber').fill('8475996315');
        await page.locator('.smallSubmit').click();
           // await page.locator('input[name="submitButton"]').click();

        console.log('Page Title:', await page.title());

    
    })

