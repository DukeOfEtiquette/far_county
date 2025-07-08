import { test, expect } from '@playwright/test';

const character = {
  id: '1',
  name: 'Tester',
  class: {
    name: 'Adventurer',
    skillBonuses: {},
    improvements: [],
    inventory: [],
    spells: [],
    lore: [],
  },
  level: 1,
  sessions: 0,
  skills: [],
  improvements: [],
  inventory: [],
  spells: [],
  lore: [],
  hp: 10,
  wounds: 0,
  damage: 0,
  dodge: 1,
  guard: 1,
};

test.beforeEach(async ({ page }) => {
  await page.addInitScript(
    ([c]) => {
      localStorage.setItem('farcounty-characters', JSON.stringify([c]));
    },
    [character],
  );
});

test('navigate between pages', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Tester/i })).toBeVisible();

  await page.getByRole('link', { name: 'Create', exact: true }).click();
  await expect(page.getByPlaceholder('Name')).toBeVisible();

  await page.getByRole('link', { name: 'Rules' }).click();
  await expect(page.getByText(/Core Rules/i)).toBeVisible();

  await page.getByRole('link', { name: 'Classes' }).click();
  await expect(page.getByRole('heading', { name: 'Adventurer' })).toBeVisible();
});
