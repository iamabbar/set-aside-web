import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('dev components preview has no accessibility violations', async ({
  page,
}) => {
  await page.goto('/dev/components');

  await expect(page.getByRole('heading', { name: 'Icon' })).toBeVisible();

  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
