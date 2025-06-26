import { render, screen, fireEvent } from '@testing-library/react';
import RandomButton from './RandomButton';
import { buttonClasses } from '../theme/styles';

test('calls handler on click', () => {
  const onClick = jest.fn();
  render(<RandomButton onClick={onClick} theme="dark" />);
  fireEvent.click(screen.getByText('Random'));
  expect(onClick).toHaveBeenCalled();
});

test('applies theme classes', () => {
  render(<RandomButton onClick={() => {}} theme="western" />);
  const btn = screen.getByText('Random');
  expect(btn.className).toContain(buttonClasses.western);
});
