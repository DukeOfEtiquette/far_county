import { render } from '@testing-library/react';
import NameInput from './NameInput';
import { bgClasses } from '../theme/styles';

describe('NameInput', () => {
  it('applies theme classes', () => {
    const { container } = render(
      <NameInput value="" onChange={() => {}} theme="western" />,
    );
    expect(container.querySelector('input')?.className).toContain(
      bgClasses.western,
    );
  });
});
