import { render, screen, fireEvent } from '@testing-library/react';
import SkillName from './SkillName';

const setup = (showTip = false) => {
  const setActiveTip = jest.fn();
  render(
    <SkillName
      name="Stealth"
      showTip={showTip}
      tooltip="Hide in shadows"
      theme="dark"
      setActiveTip={setActiveTip}
    />,
  );
  return setActiveTip;
};

test('shows tooltip when showTip is true', () => {
  setup(true);
  const tip = screen.getByRole('tooltip');
  expect(tip.className).toContain('block');
});

test('handles events', () => {
  const setActiveTip = setup();
  const span = screen.getByText('Stealth');
  fireEvent.mouseEnter(span);
  expect(setActiveTip).toHaveBeenCalledWith('Stealth');
  fireEvent.mouseLeave(span);
  expect(setActiveTip).toHaveBeenCalledWith(null);
  fireEvent.click(span);
  expect(setActiveTip).toHaveBeenLastCalledWith('Stealth');
});
