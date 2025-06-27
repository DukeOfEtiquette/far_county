import { render, screen } from '@testing-library/react';
import AddItemInput from './AddItemInput';
import { bgClasses } from '@src/theme/styles';
import { COMBAT_TOOLS } from '@src/constants/combatTools';

test('renders select in combat mode', () => {
  render(
    <AddItemInput
      mode="combat"
      tool={COMBAT_TOOLS[0]}
      text=""
      setTool={() => {}}
      setText={() => {}}
      theme="dark"
    />,
  );
  const select = screen.getByTestId('tool-select');
  expect(select).toBeInTheDocument();
  expect(select).toHaveAttribute('aria-label', 'Combat tool');
});

test('renders input in sundry mode', () => {
  render(
    <AddItemInput
      mode="sundry"
      tool={COMBAT_TOOLS[0]}
      text="test"
      setTool={() => {}}
      setText={() => {}}
      theme="dark"
    />,
  );
  const input = screen.getByTestId('sundry-input');
  expect(input).toBeInTheDocument();
  expect(input).toHaveAttribute('aria-label', 'Sundry item');
});

test('applies theme classes', () => {
  render(
    <AddItemInput
      mode="combat"
      tool={COMBAT_TOOLS[0]}
      text=""
      setTool={() => {}}
      setText={() => {}}
      theme="western"
    />,
  );
  expect(screen.getByTestId('tool-select').className).toContain(
    bgClasses.western,
  );
});
