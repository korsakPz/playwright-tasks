import { test, expect } from '@playwright/test';

test('Fill form and make order', async ({ page }) => {
    await page.goto('https://osstep.github.io/locators/actions');
    await page.getByLabel('Name').fill('Ivan Ivanov');
    await page.getByLabel('Email').fill('tests@ivanov.ru');
    await page.getByLabel('Country').selectOption('US');
    await page.getByLabel('I accept the terms').check();
    await page.getByLabel('Express delivery').check();

    //Dowunload file
    await page.getByLabel('Invoice file').setInputFiles('tests/files/Журавль1.jpg');

});

test('Make some with card product', async ({ page }) => {
    await page.goto('https://osstep.github.io/locators/actions');
    const product = page.getByRole('article', { name:  'Product' });
    await product.hover();
    await product.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByTestId('order-total')).toHaveText('$199.99');
  
});

test('Make drug and drop', async ({ page }) => {
    await page.goto('https://osstep.github.io/locators/actions');
    const product = page.getByRole('article', { name: 'Product' });
    await product.dragTo(page.getByText('Drop product here'));
    await expect(page.getByText('Product dropped!')).toHaveText('Product dropped!');
    await expect(page.getByTestId('order-total')).toHaveText('$199.99');
  
});



