import { render, screen, fireEvent } from '@testing-library/react';
import CreateButton from './CreateButton';

test('calls handler on click', () => {
  const onClick = jest.fn();
  render(<CreateButton onClick={onClick} />);
  fireEvent.click(screen.getByText('Create'));
  expect(onClick).toHaveBeenCalled();
});
