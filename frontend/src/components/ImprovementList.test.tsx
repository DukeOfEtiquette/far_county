import { render, screen, cleanup } from '@testing-library/react';
import ImprovementList from './ImprovementList';
import type { Improvement } from '@src/types';
import { textClasses } from '@src/theme/styles';

afterEach(() => cleanup());

describe('ImprovementList', () => {
  it('renders a list of improvements', () => {
    const improvements: Improvement[] = [
      { name: 'Test', description: 'Desc', category: 'permanent' },
    ];
    render(<ImprovementList improvements={improvements} theme="dark" />);
    expect(screen.getByText('Improvements')).toBeInTheDocument();
    expect(screen.getByText('Test')).toBeInTheDocument();
    expect(screen.getByText(/Desc/)).toBeInTheDocument();
  });

  it('shows None when empty', () => {
    render(<ImprovementList improvements={[]} theme="dark" />);
    expect(screen.getByText('None')).toBeInTheDocument();
  });

  it('applies theme classes', () => {
    render(<ImprovementList improvements={[]} theme="western" />);
    const heading = screen.getByText('Improvements');
    expect(heading.className).toContain(textClasses.western);
  });
});
