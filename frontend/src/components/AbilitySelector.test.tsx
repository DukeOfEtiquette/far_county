import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import AbilitySelector from './AbilitySelector';
import { textClasses } from '../theme/styles';

afterEach(() => cleanup());

describe('AbilitySelector', () => {
  it('adds an ability', () => {
    const onChange = jest.fn();
    render(<AbilitySelector abilities={[]} onChange={onChange} theme="dark" />);
    fireEvent.change(screen.getByLabelText('Ability name'), {
      target: { value: 'Leap' },
    });
    fireEvent.change(screen.getByLabelText('Ability description'), {
      target: { value: 'Jump high' },
    });
    fireEvent.click(screen.getByText('Add'));
    expect(onChange).toHaveBeenCalledWith([
      { name: 'Leap', description: 'Jump high' },
    ]);
  });

  it('removes an ability', () => {
    const onChange = jest.fn();
    render(
      <AbilitySelector
        abilities={[{ name: 'Leap', description: 'Jump high' }]}
        onChange={onChange}
        theme="dark"
      />,
    );
    fireEvent.click(screen.getByText('x'));
    expect(onChange).toHaveBeenCalledWith([]);
  });

  it('applies theme classes', () => {
    render(
      <AbilitySelector abilities={[]} onChange={() => {}} theme="western" />,
    );
    expect(screen.getByText('Abilities').className).toContain(
      textClasses.western,
    );
  });

  it('renders input before list', () => {
    render(<AbilitySelector abilities={[]} onChange={() => {}} theme="dark" />);
    const input = screen.getByLabelText('Ability name');
    const heading = screen.getByText('Abilities');
    expect(
      heading.compareDocumentPosition(input) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });
});
