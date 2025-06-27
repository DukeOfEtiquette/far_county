import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import SkillSelector from './SkillSelector';
import { textClasses } from '@src/theme/styles';

afterEach(() => cleanup());

test('calls onToggle when value clicked', () => {
  const onToggle = jest.fn();
  render(
    <SkillSelector
      skills={['Stealth']}
      selected={{}}
      onToggle={onToggle}
      theme="dark"
    />,
  );
  fireEvent.click(screen.getByText('60'));
  expect(onToggle).toHaveBeenCalledWith('Stealth', 60);
});

test('disables value when already chosen twice', () => {
  render(
    <SkillSelector
      skills={['Sneak']}
      selected={{ a: 60, b: 60 }}
      onToggle={() => {}}
      theme="dark"
    />,
  );
  expect(screen.getByText('60')).toBeDisabled();
});

test('applies theme classes', () => {
  render(
    <SkillSelector
      skills={['Hide']}
      selected={{}}
      onToggle={() => {}}
      theme="western"
    />,
  );
  expect(screen.getByText('Hide').className).toContain(textClasses.western);
});
