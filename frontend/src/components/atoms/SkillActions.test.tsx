import { render, screen, fireEvent } from '@testing-library/react';
import SkillActions from './SkillActions';
import { buttonClasses } from '@src/theme/styles';

test('calls handlers on click', () => {
  const update = jest.fn();
  const improve = jest.fn();
  render(
    <SkillActions
      name="Stealth"
      success={false}
      failure={false}
      update={update}
      improve={improve}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByText('S'));
  expect(update).toHaveBeenCalledWith('Stealth', 'success');
  fireEvent.click(screen.getByText('F'));
  expect(update).toHaveBeenCalledWith('Stealth', 'failure');
  fireEvent.click(screen.getByText('Improve'));
  expect(improve).toHaveBeenCalledWith('Stealth');
});

test('applies theme classes', () => {
  const { container } = render(
    <SkillActions
      name="Stealth"
      success={false}
      failure={false}
      update={() => {}}
      improve={() => {}}
      theme="western"
    />,
  );
  const btn = container.querySelector('button') as HTMLButtonElement;
  expect(btn.className).toContain(buttonClasses.western);
});
