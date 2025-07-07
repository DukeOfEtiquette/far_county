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
      onAddWound={addWound}
      onHealWound={healWound}
      onAddDamage={addDamage}
      onHealDamage={healDamage}
      theme="dark"
    />,
  );
  expect(screen.getByText('Wound')).toBeInTheDocument();
  expect(screen.getByText('Damage')).toBeInTheDocument();
  fireEvent.click(screen.getByLabelText('Add Wound'));
  expect(addWound).toHaveBeenCalled();
  fireEvent.click(screen.getByLabelText('Heal Wound'));
  expect(healWound).toHaveBeenCalled();
  fireEvent.click(screen.getByLabelText('Add Damage'));
  expect(addDamage).toHaveBeenCalled();
  fireEvent.click(screen.getByLabelText('Heal Damage'));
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
