import { test, expect } from '@playwright/test';

test('Check header usbility', async ({ page }) => {
    await page.goto('https://osstep.github.io/locators/assertations');
    await expect(page.getByRole('heading', { name: 'Header' })).toBeVisible();

});

test('Value assertions vs Web-asertions', async ({ page }) => {
    await page.goto('https://osstep.github.io/locators/assertions');
    const title = await page.title();
    expect(title).toBe('Assertions demo');
    await expect(page.getByTestId('status')).toHaveText('Idle');
});

