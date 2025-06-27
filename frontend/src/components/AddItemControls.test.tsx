import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import AddItemControls from './AddItemControls';
import { bgClasses } from '@src/theme/styles';
import { COMBAT_TOOLS } from '@src/constants/combatTools';

afterEach(() => cleanup());

test('calls add when button clicked', () => {
  const add = jest.fn();
  render(
    <AddItemControls
      mode="combat"
      tool={COMBAT_TOOLS[0]}
      text=""
      canAdd={true}
      setMode={() => {}}
      setTool={() => {}}
      setText={() => {}}
      add={add}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByTestId('add-button'));
  expect(add).toHaveBeenCalled();
});

test('applies theme classes', () => {
  render(
    <AddItemControls
      mode="combat"
      tool={COMBAT_TOOLS[0]}
      text=""
      canAdd={true}
      setMode={() => {}}
      setTool={() => {}}
      setText={() => {}}
      add={() => {}}
      theme="western"
    />,
  );
  expect(screen.getByTestId('mode-select').className).toContain(
    bgClasses.western,
  );
});
