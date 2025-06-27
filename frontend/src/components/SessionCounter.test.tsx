import { render, screen, fireEvent } from '@testing-library/react';
import SessionCounter from './SessionCounter';
import { textClasses } from '@src/theme/styles';

test('clicking button triggers increment', () => {
  const inc = jest.fn();
  render(<SessionCounter sessions={1} onIncrement={inc} theme="dark" />);
  fireEvent.click(screen.getByText('+1'));
  expect(inc).toHaveBeenCalled();
});

test('applies theme', () => {
  render(
    <SessionCounter sessions={2} onIncrement={() => {}} theme="western" />,
  );
  expect(screen.getByText(/Sessions/).className).toContain(textClasses.western);
});
