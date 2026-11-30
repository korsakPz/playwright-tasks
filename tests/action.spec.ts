import { test, expect } from '@playwright/test';

test('Fill form and make order', async ({ page }) => {
    await page.goto('https://osstep.github.io/locators/actions');
    await page.getByLabel('Name').fill('Ivan Ivanov');
    await page.getByLabel('Email').fill('tests@ivanov.ru');
    await page.getByLabel('Country').selectOption('US');
    await page.getByLabel('I accept the terms').check();
    await page.getByLabel('Express delivery').check();


 
});

