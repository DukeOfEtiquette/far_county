import { render, screen, fireEvent } from '@testing-library/react';
import SkillSection from './SkillSection';
import { baseSkills } from '@src/constants/defaultData';
import { textClasses } from '@src/theme/styles';

const chosen: Record<string, number> = {};

it('triggers actions and toggle', () => {
  const toggle = jest.fn();
  const rand = jest.fn();
  const clear = jest.fn();
  render(
    <SkillSection
      chosen={chosen}
      toggle={toggle}
      randomizeStats={rand}
      clearStats={clear}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByText('Random'));
  fireEvent.click(screen.getByText('Clear'));
  fireEvent.click(screen.getAllByText('60')[0]);
  expect(rand).toHaveBeenCalled();
  expect(clear).toHaveBeenCalled();
  expect(toggle).toHaveBeenCalledWith(baseSkills[0], 60);
});

it('applies theme classes', () => {
  render(
    <SkillSection
      chosen={chosen}
      toggle={() => {}}
      randomizeStats={() => {}}
      clearStats={() => {}}
      theme="western"
    />,
  );
  const p = screen.getByText('Pick 2 skills at 60, 2 at 50, 2 at 40');
  expect(p.className).toContain(textClasses.western);
});
