import { test, expect } from '@playwright/test';

test.describe('Playwright Hooks Demo', () => {
  // Runs before each test: opens the Playwright homepage
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playwright.dev');
  });

  // Runs after each test: logs test status
  test.afterEach(async ({}, testInfo) => {
    console.log(`${testInfo.title}: ${testInfo.status}`);
  });

  test('verify Get started link is visible', async ({ page }) => {
    // Without beforeEach hook, we would repeat this in every test:
    // await page.goto('https://playwright.dev');

    await expect(page.getByRole('link', { name: 'Get started' })).toBeVisible();
  });

  test('verify Docs link is visible', async ({ page }) => {
    // Without beforeEach hook, we would repeat this in every test:
    // await page.goto('https://playwright.dev');

    await expect(page.getByRole('link', { name: 'Docs' })).toBeVisible();
  });
});
