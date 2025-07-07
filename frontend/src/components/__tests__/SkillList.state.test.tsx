import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import SkillList from '@src/components/SkillList';
import type { Character } from '@src/types';
import { baseCharacter } from '@src/components/testUtils/testData';

afterEach(() => {
  cleanup();
  jest.restoreAllMocks();
});

describe('SkillList state toggling', () => {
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
      notes: [],
      skills: [
        { ...baseCharacter.skills[0], success: true },
        baseCharacter.skills[1],
      ],
    };
    const onUpdate = jest.fn();
    render(
      <SkillList character={character} onUpdate={onUpdate} theme="dark" />,
    );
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
      notes: [],
      skills: [
        baseCharacter.skills[0],
        { ...baseCharacter.skills[1], failure: true },
      ],
    };
    const onUpdate = jest.fn();
    render(
      <SkillList character={character} onUpdate={onUpdate} theme="dark" />,
    );
    fireEvent.click(screen.getAllByText('F')[1]);
    expect(onUpdate).toHaveBeenCalledWith(baseCharacter);
  });
});
