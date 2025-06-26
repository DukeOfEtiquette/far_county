import { render, screen } from '@testing-library/react';
import SpellHeading from './SpellHeading';
import { textClasses } from '../theme/styles';

test('applies theme classes', () => {
  render(<SpellHeading theme="western" />);
  expect(screen.getByText('Spells').className).toContain(textClasses.western);
});
