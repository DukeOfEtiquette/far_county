import { test, expect } from '@playwright/test';
import fs from 'fs';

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

test('export and import characters', async ({ page }) => {
  await page.goto('/');
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Export' }).click(),
  ]);
  const filePath = await download.path();
  const data = fs.readFileSync(filePath!, 'utf-8');
  expect(JSON.parse(data)[0].name).toBe('Tester');

  await page.evaluate(() => {
    localStorage.setItem('farcounty-characters', '[]');
  });
  await page.reload();

  await page.getByRole('button', { name: 'Import' }).click();
  await page.setInputFiles('input[type="file"]', filePath!);
  await expect(page.getByRole('heading', { name: 'Tester' })).toBeVisible();
});
