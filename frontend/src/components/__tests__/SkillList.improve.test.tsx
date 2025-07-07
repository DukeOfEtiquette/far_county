import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import SkillList from '@src/components/SkillList';
import type { Character } from '@src/types';
import { baseCharacter } from '@src/components/testUtils/testData';
import * as random from '@src/utils/random';

afterEach(() => {
  cleanup();
  jest.restoreAllMocks();
});

describe('SkillList improvement logic', () => {
  test('improveSkill updates rating based on mocked roll', () => {
    const character: Character = {
      ...baseCharacter,
      notes: [],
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
    jest
      .spyOn(random, 'roll')
      .mockImplementationOnce((s) => Math.floor(0.4 * s) + 1);
    const onUpdate = jest.fn();
    render(
      <SkillList character={character} onUpdate={onUpdate} theme="dark" />,
    );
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
    jest
      .spyOn(random, 'roll')
      .mockImplementationOnce((s) => Math.floor(0 * s) + 1);
    const onUpdate = jest.fn();
    render(
      <SkillList character={character} onUpdate={onUpdate} theme="dark" />,
    );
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
    jest
      .spyOn(random, 'roll')
      .mockImplementationOnce((s) => Math.floor(0.99 * s) + 1);
    const onUpdate = jest.fn();
    render(
      <SkillList character={character} onUpdate={onUpdate} theme="dark" />,
    );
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
      baseStats: { ...baseCharacter.baseStats, Stealth: 55 },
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
      baseStats: { ...baseCharacter.baseStats, Stealth: 30 },
      skills: [
        { ...baseCharacter.skills[0], rating: 30 },
        baseCharacter.skills[1],
      ],
    });
  });

  test('editing base with bonus preserves improvement', () => {
    const character: Character = {
      ...baseCharacter,
      class: { ...baseCharacter.class, skillBonuses: { Stealth: 10 } },
      skills: [
        { ...baseCharacter.skills[0], rating: 55 },
        baseCharacter.skills[1],
      ],
      baseStats: { ...baseCharacter.baseStats, Stealth: 45 },
    };
    const onUpdate = jest.fn();
    render(
      <SkillList character={character} onUpdate={onUpdate} theme="dark" />,
    );
    fireEvent.click(screen.getByText('55%'));
    const input = screen.getByDisplayValue('45');
    fireEvent.change(input, { target: { value: '50' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });
    expect(onUpdate).toHaveBeenCalledWith({
      ...character,
      baseStats: { ...character.baseStats, Stealth: 50 },
      skills: [{ ...character.skills[0], rating: 60 }, character.skills[1]],
    });
  });
});
