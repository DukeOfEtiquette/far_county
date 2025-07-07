import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('farcounty-characters', '[]');
  });
});

test('create a new character', async ({ page }) => {
  await page.goto('/create');
  await page.getByPlaceholder('Name').fill('Hero');
  await page.getByRole('button', { name: 'Create' }).click();
  await expect(page.getByRole('heading', { name: 'Hero' })).toBeVisible();
});
