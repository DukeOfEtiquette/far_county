import { render, screen, fireEvent } from '@testing-library/react';
import SkillRow from './SkillRow';
import { bgClasses } from '../theme/styles';
import type { Skill } from '../types';

const skill: Skill = {
  name: 'Stealth',
  type: 'Adventuring',
  rating: 30,
  success: false,
  failure: false,
};

test('calls update on success click', () => {
  const update = jest.fn();
  render(
    <SkillRow
      skill={skill}
      base={30}
      bonus={0}
      save={() => {}}
      update={update}
      improve={() => {}}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByText('S'));
  expect(update).toHaveBeenCalledWith('Stealth', 'success');
});

test('applies theme', () => {
  const { container } = render(
    <SkillRow
      skill={skill}
      base={30}
      bonus={0}
      save={() => {}}
      update={() => {}}
      improve={() => {}}
      theme="western"
    />,
  );
  const div = container.firstChild as HTMLElement;
  expect(div.className).toContain(bgClasses.western);
});
