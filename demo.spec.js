import {test, expect} from '@playwright/test'

test('amazon search',async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.waitForLoadState('networkidle');
    await page.selectOption('//select[@name="url"]',{value:"search-alias=amazon-devices"})
    await page.locator('input#twotabsearchtextbox').pressSequentially(
        'Amazon fire stick',
        { delay: 120 }
    );
    await page.locator("input#nav-search-submit-button").click()
})