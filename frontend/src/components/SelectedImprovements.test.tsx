import { render, screen, fireEvent } from '@testing-library/react';
import SelectedImprovements from './SelectedImprovements';
import { textClasses } from '@src/theme/styles';
import type { Improvement } from '@src/types';

const improvements: Improvement[] = [
  { name: 'Cheat Death', description: 'desc', state: 'active' },
];

test('calls remove when x clicked', () => {
  const remove = jest.fn();
  render(
    <SelectedImprovements
      improvements={improvements}
      remove={remove}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByText('x'));
  expect(remove).toHaveBeenCalledWith(0);
});

test('applies theme classes', () => {
  render(
    <SelectedImprovements
      improvements={improvements}
      remove={() => {}}
      theme="western"
    />,
  );
  const list = screen.getByText('Cheat Death').closest('ul') as HTMLElement;
  expect(list.className).toContain(textClasses.western);
});
