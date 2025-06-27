import { render, screen } from '@testing-library/react';
import LoreHeading from './LoreHeading';
import { textClasses } from '@src/theme/styles';

test('applies theme classes', () => {
  render(<LoreHeading theme="western" />);
  expect(screen.getByText('Lore').className).toContain(textClasses.western);
});
