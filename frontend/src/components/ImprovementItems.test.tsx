import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import ImprovementItems from './ImprovementItems';
import type { Improvement } from '@src/types';
import { textClasses } from '@src/theme/styles';

afterEach(() => cleanup());

test('calls remove when x clicked', () => {
  const remove = jest.fn();
  const improvements: Improvement[] = [
    { name: 'Jump', description: 'Leap high', state: 'permanent' },
  ];
  render(
    <ImprovementItems
      improvements={improvements}
      remove={remove}
      toggleUsed={() => {}}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByText('x'));
  expect(remove).toHaveBeenCalledWith(0);
});

test('applies theme classes', () => {
  const improvements: Improvement[] = [
    { name: 'Jump', description: 'Leap high', state: 'permanent' },
  ];
  render(
    <ImprovementItems
      improvements={improvements}
      remove={() => {}}
      toggleUsed={() => {}}
      theme="western"
    />,
  );
  const list = screen.getByText('Jump').closest('ul') as HTMLElement;
  expect(list.className).toContain(textClasses.western);
});
