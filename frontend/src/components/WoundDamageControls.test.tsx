import { render, screen, fireEvent } from '@testing-library/react';
import WoundDamageControls from './WoundDamageControls';
import { textClasses } from '@src/theme/styles';

test('calls handlers on button click', () => {
  const healWound = jest.fn();
  const addWound = jest.fn();
  const healDamage = jest.fn();
  const addDamage = jest.fn();
  render(
    <WoundDamageControls
      hp={8}
      wounds={0}
      damage={0}
      dodge={2}
      guard={1}
      gritBonus={0}
      agilityBonus={2}
      brawlingBonus={1}
      onAddWound={addWound}
      onHealWound={healWound}
      onAddDamage={addDamage}
      onHealDamage={healDamage}
      theme="dark"
    />,
  );
  const plusButtons = screen.getAllByText('+');
  const minusButtons = screen.getAllByText('-');
  fireEvent.click(plusButtons[0]);
  expect(addWound).toHaveBeenCalled();
  fireEvent.click(minusButtons[0]);
  expect(healWound).toHaveBeenCalled();
  fireEvent.click(plusButtons[1]);
  expect(addDamage).toHaveBeenCalled();
  fireEvent.click(minusButtons[1]);
  expect(healDamage).toHaveBeenCalled();
});

test('applies theme', () => {
  const { container } = render(
    <WoundDamageControls
      hp={8}
      wounds={0}
      damage={0}
      dodge={2}
      guard={1}
      gritBonus={0}
      agilityBonus={2}
      brawlingBonus={1}
      onAddWound={() => {}}
      onHealWound={() => {}}
      onAddDamage={() => {}}
      onHealDamage={() => {}}
      theme="western"
    />,
  );
  const p = container.querySelector('p') as HTMLElement;
  expect(p.className).toContain(textClasses.western);
});

test('shows tooltips with formulas', () => {
  render(
    <WoundDamageControls
      hp={9}
      wounds={0}
      damage={0}
      dodge={3}
      guard={1}
      gritBonus={1}
      agilityBonus={3}
      brawlingBonus={1}
      onAddWound={() => {}}
      onHealWound={() => {}}
      onAddDamage={() => {}}
      onHealDamage={() => {}}
      theme="dark"
    />,
  );
  const tooltips = screen.getAllByRole('tooltip').map((t) => t.textContent);
  expect(tooltips).toContain('8 + 1 = 9');
  expect(tooltips).toContain('0 + 3 = 3');
  expect(tooltips).toContain('0 + 1 = 1');
});
