import { render, screen, fireEvent } from '@testing-library/react';
import { useState } from 'react';
import SkillRow from './SkillRow';
import { bgClasses, skillLightBgClasses } from '@src/theme/styles';
import type { Skill } from '@src/types';
import type { Theme } from '@src/hooks/useTheme';

const skill: Skill = {
  name: 'Stealth',
  type: 'Adventuring',
  rating: 30,
  success: false,
  failure: false,
};

const saveSkill: Skill = {
  name: 'Grit',
  type: 'Saves',
  rating: 20,
  success: false,
  failure: false,
};

function Wrapper(props: {
  skill: Skill;
  base: number;
  bonus: number;
  update?: (name: string, f: 'success' | 'failure') => void;
  theme?: Theme;
}) {
  const [tip, setTip] = useState<string | null>(null);
  return (
    <SkillRow
      skill={props.skill}
      base={props.base}
      bonus={props.bonus}
      activeTip={tip}
      setActiveTip={setTip}
      save={() => {}}
      update={props.update ?? (() => {})}
      improve={() => {}}
      theme={props.theme ?? 'dark'}
    />
  );
}

test('calls update on success click', () => {
  const update = jest.fn();
  render(<Wrapper skill={skill} base={30} bonus={0} update={update} />);
  fireEvent.click(screen.getByText('S'));
  expect(update).toHaveBeenCalledWith('Stealth', 'success');
});

test('shows tooltip with formula', () => {
  render(<Wrapper skill={skill} base={20} bonus={5} />);
  const tip = screen.getByRole('tooltip');
  expect(tip.textContent).toBe('20 + 5 + 5 = 30');
  expect(tip.className).toContain('pointer-events-none');
});

test('applies theme', () => {
  const { container } = render(
    <Wrapper skill={skill} base={30} bonus={0} theme="western" />,
  );
  const div = container.firstChild as HTMLElement;
  expect(div.className).toContain(skillLightBgClasses.western);
});

test('uses dark background for save skills', () => {
  const { container } = render(
    <Wrapper skill={saveSkill} base={20} bonus={0} theme="dark" />,
  );
  const div = container.firstChild as HTMLElement;
  expect(div.className).toContain(bgClasses.dark);
});

test('clicking name toggles tooltip visibility', () => {
  render(<Wrapper skill={skill} base={30} bonus={0} />);
  const name = screen.getByText('Stealth');
  const tip = screen.getByRole('tooltip');
  expect(tip.className).toContain('hidden');
  fireEvent.click(name);
  expect(tip.className).not.toContain('hidden');
  fireEvent.click(name);
  expect(tip.className).toContain('hidden');
});
