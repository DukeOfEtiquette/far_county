import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import SkillRating from './SkillRating';

afterEach(() => cleanup());

test('shows input when clicked', () => {
  render(<SkillRating rating={30} onSave={() => {}} />);
  fireEvent.click(screen.getByText('30%'));
  expect(screen.getByDisplayValue('30')).toBeInTheDocument();
});

test('saves new value on blur', () => {
  const onSave = jest.fn();
  render(<SkillRating rating={30} onSave={onSave} />);
  fireEvent.click(screen.getByText('30%'));
  const input = screen.getByDisplayValue('30');
  fireEvent.change(input, { target: { value: '40' } });
  fireEvent.blur(input);
  expect(onSave).toHaveBeenCalledWith(40);
});

test('blank input keeps original value', () => {
  const onSave = jest.fn();
  render(<SkillRating rating={30} onSave={onSave} />);
  fireEvent.click(screen.getByText('30%'));
  const input = screen.getByDisplayValue('30');
  fireEvent.change(input, { target: { value: '' } });
  fireEvent.blur(input);
  expect(onSave).toHaveBeenCalledWith(30);
});
