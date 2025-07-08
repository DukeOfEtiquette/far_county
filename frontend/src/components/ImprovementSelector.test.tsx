import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import ImprovementSelector from './ImprovementSelector';
import { textClasses } from '@src/theme/styles';
import { IMPROVEMENTS } from '@src/constants/improvements';

afterEach(() => cleanup());

describe('ImprovementSelector', () => {
  it('adds an improvement', () => {
    const onChange = jest.fn();
    render(
      <ImprovementSelector
        improvements={[]}
        options={IMPROVEMENTS}
        onChange={onChange}
        theme="dark"
      />,
    );
    fireEvent.click(screen.getByText('Add'));
    expect(onChange).toHaveBeenCalledWith([
      {
        name: IMPROVEMENTS[0].name,
        description: IMPROVEMENTS[0].description,
        category: IMPROVEMENTS[0].category,
      },
    ]);
  });

  it('removes an improvement', () => {
    const onChange = jest.fn();
    render(
      <ImprovementSelector
        improvements={[
          {
            name: IMPROVEMENTS[0].name,
            description: IMPROVEMENTS[0].description,
            category: IMPROVEMENTS[0].category,
          },
        ]}
        options={IMPROVEMENTS}
        onChange={onChange}
        theme="dark"
      />,
    );
    fireEvent.click(screen.getByText('x'));
    expect(onChange).toHaveBeenCalledWith([]);
  });

  it('applies theme classes', () => {
    render(
      <ImprovementSelector
        improvements={[]}
        options={IMPROVEMENTS}
        onChange={() => {}}
        theme="western"
      />,
    );
    expect(screen.getByText('Improvements').className).toContain(
      textClasses.western,
    );
  });

  it('renders input before list', () => {
    render(
      <ImprovementSelector
        improvements={[]}
        options={IMPROVEMENTS}
        onChange={() => {}}
        theme="dark"
      />,
    );
    const input = screen.getByTestId('improvement-select');
    const heading = screen.getByText('Improvements');
    expect(
      heading.compareDocumentPosition(input) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });
});
