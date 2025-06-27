import { render, screen } from '@testing-library/react';
import InventoryList from './InventoryList';
import { textClasses } from '@src/theme/styles';

describe('InventoryList', () => {
  it('renders inventory items with theme classes', () => {
    render(<InventoryList items={['Bow']} theme="western" />);
    const list = screen.getByText('Bow').closest('ul') as HTMLElement;
    expect(list.className).toContain(textClasses.western);
  });
});
