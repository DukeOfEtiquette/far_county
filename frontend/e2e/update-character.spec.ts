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

test('update improvements and inventory', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-testid="improvement-select"] + button').click();
  const charsAfterAbility = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('farcounty-characters') || '[]'),
  );
  expect(charsAfterAbility[0].improvements[0].name).toBe('Cheat Death');
  await page.getByTestId('add-button').click();
  await expect(
    page.locator('ul li').filter({ hasText: 'Hand Weapon' }),
  ).toBeVisible();
});
