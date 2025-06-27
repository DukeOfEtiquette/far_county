import { render, screen, fireEvent } from '@testing-library/react';
import OptionsButtons from './OptionsButtons';
import { buttonClasses } from '@src/theme/styles';
import { deleteClasses } from '@src/theme/classes';

it('triggers callbacks on click', () => {
  const onRandom = jest.fn();
  const onClear = jest.fn();
  render(<OptionsButtons onRandom={onRandom} onClear={onClear} theme="dark" />);
  fireEvent.click(screen.getByText('Random'));
  fireEvent.click(screen.getByText('Clear'));
  expect(onRandom).toHaveBeenCalled();
  expect(onClear).toHaveBeenCalled();
});

it('applies theme classes', () => {
  render(
    <OptionsButtons onRandom={() => {}} onClear={() => {}} theme="western" />,
  );
  const buttons = screen.getAllByRole('button');
  expect(buttons[0].className).toContain(buttonClasses.western);
  expect(buttons[1].className).toContain(deleteClasses.western);
});
