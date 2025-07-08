import { render, screen, fireEvent } from '@testing-library/react';
import WoundDamageControls from './WoundDamageControls';
import { textClasses, lightBgClasses } from '@src/theme/styles';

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
      onAddWound={() => {}}
      onHealWound={() => {}}
      onAddDamage={() => {}}
      onHealDamage={() => {}}
      theme="western"
    />,
  );
  const ps = container.querySelectorAll('p');
  ps.forEach((p) => {
    expect(p.className).toContain(textClasses.western);
  });
  const divs = container.querySelectorAll('div.flex.items-center');
  divs.forEach((div) => {
    expect(div.className).toContain(lightBgClasses.western);
  });
});
