import { render, screen, fireEvent } from '@testing-library/react';
import ImprovementsSection from './ImprovementsSection';
import { textClasses } from '@src/theme/styles';
import type { Improvement } from '@src/types';

const improvements: Improvement[] = [
  { name: 'Cheat Death', description: 'desc', state: 'active' },
];

it('renders heading and handles actions', () => {
  const remove = jest.fn();
  const toggle = jest.fn();
  render(
    <ImprovementsSection
      improvements={improvements}
      remove={remove}
      toggleUsed={toggle}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByText('x'));
  expect(remove).toHaveBeenCalledWith(0);
  fireEvent.click(screen.getByText('Active'));
  expect(toggle).toHaveBeenCalledWith(0);
  expect(screen.getByText('Improvements')).toBeInTheDocument();
});

it('applies theme classes', () => {
  render(
    <ImprovementsSection
      improvements={improvements}
      remove={() => {}}
      toggleUsed={() => {}}
      theme="western"
    />,
  );
  const heading = screen.getByText('Improvements');
  expect(heading.className).toContain(textClasses.western);
});
