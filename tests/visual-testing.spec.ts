import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('Visual Testing', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Owners' }).click();
  await page.getByRole('link', { name: 'ADD NEW' }).click();

  const addOwnerButton = page.getByRole('button', { name: 'Add Owner' });
  await expect(addOwnerButton).toBeDisabled();
  await expect(addOwnerButton).toHaveScreenshot('add-owner-disabled.png');

  await page.locator('#firstName').fill(faker.person.firstName());
  await page.locator('#lastName').fill(faker.person.lastName());
  await page.locator('#address').fill(faker.location.country());
  await page.locator('#city').fill(faker.location.city());
  await page.locator('#telephone').fill(faker.string.numeric(8));

  await expect(addOwnerButton).toBeEnabled();
  await expect(addOwnerButton).toHaveScreenshot('add-owner-enabled.png');
});
