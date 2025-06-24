import { render, screen, cleanup } from '@testing-library/react';
import RulesPage from './RulesPage';

afterEach(() => cleanup());

describe('RulesPage', () => {
  it('renders text sections and spells table', () => {
    render(<RulesPage theme="dark" />);
    expect(screen.getByText('Far County Rules')).toBeInTheDocument();
    expect(screen.getByText('Character Sheet')).toBeInTheDocument();
    expect(screen.getByText('Shopping List')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'FAR COUNTY' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Goods and Services')).toBeInTheDocument();
    expect(screen.getByText('Download PDF')).toBeInTheDocument();
    expect(screen.getByText('Acid Spray')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').length).toBeGreaterThan(0);
  });
});
