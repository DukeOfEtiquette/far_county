import { render, screen, cleanup } from '@testing-library/react';
import AbilitiesPage from './AbilitiesPage';
import { textClasses } from '../theme/styles';

afterEach(() => cleanup());

describe('AbilitiesPage', () => {
  it('renders table with heading and theme', () => {
    render(<AbilitiesPage theme="western" />);
    expect(screen.getByText('Abilities').className).toContain(
      textClasses.western,
    );
    expect(screen.getByRole('table')).toBeInTheDocument();
  });
});
