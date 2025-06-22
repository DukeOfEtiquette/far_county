import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import SkillList from './SkillList';
import type { Character } from '../types';
import { bgClasses, buttonClasses } from '../theme/styles';

afterEach(() => {
  cleanup();
  jest.restoreAllMocks();
});

const baseCharacter: Character = {
  id: '1',
  name: 'Hero',
  class: {
    name: 'Adventurer',
    skillBonuses: {},
    abilities: [],
    inventory: [],
    spells: [],
    lore: [],
  },
  level: 1,
  sessions: 0,
  skills: [
    {
      name: 'Stealth',
      type: 'Adventuring',
      rating: 30,
      success: false,
      failure: false,
    },
    {
      name: 'Medicine',
      type: 'Adventuring',
      rating: 40,
      success: false,
      failure: false,
    },
  ],
  abilities: [],
  inventory: [],
  spells: [],
  lore: [],
  hp: 8,
  wounds: 0,
  damage: 0,
  dodge: 2,
  guard: 1,
};

test('clicking S toggles success flag on', () => {
  const onUpdate = jest.fn();
  render(
    <SkillList character={baseCharacter} onUpdate={onUpdate} theme="dark" />,
  );
  fireEvent.click(screen.getAllByText('S')[0]);
  expect(onUpdate).toHaveBeenCalledWith({
    ...baseCharacter,
    skills: [
      { ...baseCharacter.skills[0], success: true },
      baseCharacter.skills[1],
    ],
  });
});

test('clicking S when active toggles it off', () => {
  const character: Character = {
    ...baseCharacter,
    skills: [
      { ...baseCharacter.skills[0], success: true },
      baseCharacter.skills[1],
    ],
  };
  const onUpdate = jest.fn();
  render(<SkillList character={character} onUpdate={onUpdate} theme="dark" />);
  fireEvent.click(screen.getAllByText('S')[0]);
  expect(onUpdate).toHaveBeenCalledWith(baseCharacter);
});

test('clicking F toggles failure flag on', () => {
  const onUpdate = jest.fn();
  render(
    <SkillList character={baseCharacter} onUpdate={onUpdate} theme="dark" />,
  );
  fireEvent.click(screen.getAllByText('F')[1]);
  expect(onUpdate).toHaveBeenCalledWith({
    ...baseCharacter,
    skills: [
      baseCharacter.skills[0],
      { ...baseCharacter.skills[1], failure: true },
    ],
  });
});

test('clicking F when active toggles it off', () => {
  const character: Character = {
    ...baseCharacter,
    skills: [
      baseCharacter.skills[0],
      { ...baseCharacter.skills[1], failure: true },
    ],
  };
  const onUpdate = jest.fn();
  render(<SkillList character={character} onUpdate={onUpdate} theme="dark" />);
  fireEvent.click(screen.getAllByText('F')[1]);
  expect(onUpdate).toHaveBeenCalledWith(baseCharacter);
});

test('improveSkill updates rating based on mocked roll', () => {
  const character: Character = {
    ...baseCharacter,
    skills: [
      {
        name: 'Stealth',
        type: 'Adventuring',
        rating: 50,
        success: true,
        failure: true,
      },
    ],
  };
  jest.spyOn(Math, 'random').mockReturnValueOnce(0.4); // roll(5) -> 3
  const onUpdate = jest.fn();
  render(<SkillList character={character} onUpdate={onUpdate} theme="dark" />);
  fireEvent.click(screen.getByText('Improve'));
  expect(onUpdate).toHaveBeenCalledWith({
    ...character,
    skills: [
      {
        name: 'Stealth',
        type: 'Adventuring',
        rating: 53,
        success: false,
        failure: false,
      },
    ],
  });
});

test('improveSkill always increases by at least 1', () => {
  const character: Character = {
    ...baseCharacter,
    skills: [
      {
        name: 'Stealth',
        type: 'Adventuring',
        rating: 20,
        success: true,
        failure: true,
      },
    ],
  };
  jest.spyOn(Math, 'random').mockReturnValueOnce(0); // roll(5) -> 1
  const onUpdate = jest.fn();
  render(<SkillList character={character} onUpdate={onUpdate} theme="dark" />);
  fireEvent.click(screen.getByText('Improve'));
  expect(onUpdate).toHaveBeenCalledWith({
    ...character,
    skills: [
      {
        name: 'Stealth',
        type: 'Adventuring',
        rating: 21,
        success: false,
        failure: false,
      },
    ],
  });
});

test('improveSkill does not exceed rating 90', () => {
  const character: Character = {
    ...baseCharacter,
    skills: [
      {
        name: 'Stealth',
        type: 'Adventuring',
        rating: 88,
        success: true,
        failure: true,
      },
    ],
  };
  jest.spyOn(Math, 'random').mockReturnValueOnce(0.99); // roll(5) -> 5
  const onUpdate = jest.fn();
  render(<SkillList character={character} onUpdate={onUpdate} theme="dark" />);
  fireEvent.click(screen.getByText('Improve'));
  expect(onUpdate).toHaveBeenCalledWith({
    ...character,
    skills: [
      {
        name: 'Stealth',
        type: 'Adventuring',
        rating: 90,
        success: false,
        failure: false,
      },
    ],
  });
});

test('editing a rating saves the new value on enter', () => {
  const onUpdate = jest.fn();
  render(
    <SkillList character={baseCharacter} onUpdate={onUpdate} theme="dark" />,
  );
  fireEvent.click(screen.getByText('30%'));
  const input = screen.getByDisplayValue('30');
  fireEvent.change(input, { target: { value: '55' } });
  fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });
  expect(onUpdate).toHaveBeenCalledWith({
    ...baseCharacter,
    skills: [
      { ...baseCharacter.skills[0], rating: 55 },
      baseCharacter.skills[1],
    ],
  });
});

test('blank rating keeps original value', () => {
  const onUpdate = jest.fn();
  render(
    <SkillList character={baseCharacter} onUpdate={onUpdate} theme="dark" />,
  );
  fireEvent.click(screen.getByText('30%'));
  const input = screen.getByDisplayValue('30');
  fireEvent.change(input, { target: { value: '' } });
  fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });
  expect(onUpdate).toHaveBeenCalledWith({
    ...baseCharacter,
    skills: [
      { ...baseCharacter.skills[0], rating: 30 },
      baseCharacter.skills[1],
    ],
  });
});

test('applies theme styles', () => {
  const { container } = render(
    <SkillList character={baseCharacter} onUpdate={() => {}} theme="western" />,
  );
  const div = container.querySelector('div.flex') as HTMLElement;
  expect(div.className).toContain(bgClasses.western);
  const btn = screen.getAllByText('Improve')[0] as HTMLElement;
  expect(btn.className).toContain(buttonClasses.western);
});
