import { render, screen, fireEvent } from '@testing-library/react';
import LoreItems from './LoreItems';
import { textClasses } from '@src/theme/styles';

test('calls remove when x clicked', () => {
  const remove = jest.fn();
  render(<LoreItems items={['note']} remove={remove} theme="dark" />);
  fireEvent.click(screen.getByText('x'));
  expect(remove).toHaveBeenCalledWith(0);
});

test('applies theme classes', () => {
  render(<LoreItems items={['note']} remove={() => {}} theme="western" />);
  const list = screen.getByText('note').closest('ul') as HTMLElement;
  expect(list.className).toContain(textClasses.western);
});
