import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import ImprovementItems from './ImprovementItems';
import type { Improvement } from '@src/types';
import { textClasses } from '@src/theme/styles';

afterEach(() => cleanup());

test('calls remove when x clicked', () => {
  const remove = jest.fn();
  const improvementsArr: Improvement[] = [
    { name: 'Jump', description: 'Leap high' },
  ];
  render(
    <ImprovementItems
      improvements={improvementsArr}
      remove={remove}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByText('x'));
  expect(remove).toHaveBeenCalledWith(0);
});

test('applies theme classes', () => {
  const improvementsArr: Improvement[] = [
    { name: 'Jump', description: 'Leap high' },
  ];
  render(
    <ImprovementItems
      improvements={improvementsArr}
      remove={() => {}}
      theme="western"
    />,
  );
  const list = screen.getByText('Jump').closest('ul') as HTMLElement;
  expect(list.className).toContain(textClasses.western);
});
