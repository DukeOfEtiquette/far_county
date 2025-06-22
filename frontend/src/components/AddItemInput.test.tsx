import { render, screen } from '@testing-library/react';
import AddItemInput from './AddItemInput';
import { bgClasses } from '../theme/styles';
import { COMBAT_TOOLS } from '../constants/combatTools';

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
  expect(screen.getByTestId('tool-select')).toBeInTheDocument();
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
  expect(screen.getByTestId('sundry-input')).toBeInTheDocument();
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
  expect(screen.getByTestId('tool-select').className).toContain(bgClasses.western);
});
