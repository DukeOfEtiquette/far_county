import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import AbilitySelector from './AbilitySelector';
import { textClasses } from '@src/theme/styles';
import { ABILITIES } from '@src/constants/abilities';

afterEach(() => cleanup());

describe('AbilitySelector', () => {
  it('adds an ability', () => {
    const onChange = jest.fn();
    render(
      <AbilitySelector
        abilities={[]}
        options={ABILITIES}
        onChange={onChange}
        theme="dark"
      />,
    );
    fireEvent.click(screen.getByText('Add'));
    expect(onChange).toHaveBeenCalledWith([
      { name: ABILITIES[0].name, description: ABILITIES[0].description },
    ]);
  });

  it('removes an ability', () => {
    const onChange = jest.fn();
    render(
      <AbilitySelector
        abilities={[
          { name: ABILITIES[0].name, description: ABILITIES[0].description },
        ]}
        options={ABILITIES}
        onChange={onChange}
        theme="dark"
      />,
    );
    fireEvent.click(screen.getByText('x'));
    expect(onChange).toHaveBeenCalledWith([]);
  });

  it('applies theme classes', () => {
    render(
      <AbilitySelector
        abilities={[]}
        options={ABILITIES}
        onChange={() => {}}
        theme="western"
      />,
    );
    expect(screen.getByText('Abilities').className).toContain(
      textClasses.western,
    );
  });

  it('renders input before list', () => {
    render(
      <AbilitySelector
        abilities={[]}
        options={ABILITIES}
        onChange={() => {}}
        theme="dark"
      />,
    );
    const input = screen.getByTestId('ability-select');
    const heading = screen.getByText('Abilities');
    expect(
      heading.compareDocumentPosition(input) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });
});
