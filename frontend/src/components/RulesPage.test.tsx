import { render, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RulesPage from './RulesPage';
import rulesMd from '../../../far_county_rules.md?raw';

afterEach(() => cleanup());

const headings = [
  'CORE RULES',
  'Classes, Templates, and Advances',
  'Tests',
  'Skills',
  'Skill Bonuses',
  'Combat',
  'Bonus Hits by Weapon and Distance',
  'Hit Protection, Wounds, and Recovery',
  'Spellcasting',
  'Lore',
  'Inventory and Encumbrance',
  'EXPLORATION PROCEDURES',
  'SAFE HAVEN PROCEDURES',
  'Downtime Actions',
  'Estates and Strongholds',
];

describe('RulesPage', () => {
  it('includes all rule sections in markdown', () => {
    headings.forEach((h) => {
      expect(rulesMd.includes(h)).toBe(true);
    });
  });

  it('renders without crashing', () => {
    render(
      <MemoryRouter>
        <RulesPage theme="dark" />
      </MemoryRouter>,
    );
  });
});
