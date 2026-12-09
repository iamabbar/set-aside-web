import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('loads the page with no accessibility violations', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Set Aside');

  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
