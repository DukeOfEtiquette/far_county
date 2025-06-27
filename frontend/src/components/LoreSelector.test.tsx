import { render, screen, fireEvent } from '@testing-library/react';
import LoreSelector from './LoreSelector';
import { textClasses } from '@src/theme/styles';

const lore = ['story'];

test('adds lore', () => {
  const onChange = jest.fn();
  render(<LoreSelector lore={[]} onChange={onChange} theme="dark" />);
  fireEvent.change(screen.getByPlaceholderText('Add lore'), {
    target: { value: 'legend' },
  });
  fireEvent.click(screen.getByText('Add'));
  expect(onChange).toHaveBeenCalledWith(['legend']);
});

test('removes lore', () => {
  const onChange = jest.fn();
  render(<LoreSelector lore={lore} onChange={onChange} theme="dark" />);
  fireEvent.click(screen.getByText('x'));
  expect(onChange).toHaveBeenCalledWith([]);
});

test('applies theme classes', () => {
  render(<LoreSelector lore={[]} onChange={() => {}} theme="western" />);
  expect(screen.getByText('Lore').className).toContain(textClasses.western);
});
