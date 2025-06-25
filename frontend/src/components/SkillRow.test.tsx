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

test('shows tooltip with formula', () => {
  render(
    <SkillRow
      skill={skill}
      base={20}
      bonus={5}
      save={() => {}}
      update={() => {}}
      improve={() => {}}
      theme="dark"
    />,
  );
  const tip = screen.getByRole('tooltip');
  expect(tip.textContent).toBe('20 + 5 + 5 = 30');
  expect(tip.className).toContain('pointer-events-none');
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

test('clicking name toggles tooltip visibility', () => {
  render(
    <SkillRow
      skill={skill}
      base={30}
      bonus={0}
      save={() => {}}
      update={() => {}}
      improve={() => {}}
      theme="dark"
    />,
  );
  const name = screen.getByText('Stealth');
  const tip = screen.getByRole('tooltip');
  expect(tip.className).toContain('hidden');
  fireEvent.click(name);
  expect(tip.className).not.toContain('hidden');
  fireEvent.click(name);
  expect(tip.className).toContain('hidden');
});
