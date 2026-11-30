import { test } from '../fixture';
import { expect } from '@playwright/test';

test('Test with fixture', async ({ testOwner, page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Owners' }).click();
  await page.getByRole('link', { name: ' Search' }).click();
  await page.getByRole('link', { name: `${testOwner.firstName} ${testOwner.lastName}` }).click();
  const ownerPetSection = page.locator('app-pet-list');
  const description = testOwner.pets[0].visits[0].description;
  const visitRow = ownerPetSection.locator('app-visit-list').getByRole('row').filter({ has: page.getByRole('cell', { name: description }) });
  await expect(visitRow).toBeVisible();
  await visitRow.getByRole('button', { name: 'Delete Visit' }).click();
  await expect(visitRow).toHaveCount(0);

  const petSection = page.locator('app-pet-list', { hasText: testOwner.pets[0].name });
  await petSection.getByRole('button', { name: 'Delete Pet' }).click();
  await expect(petSection).toHaveCount(0);
});

