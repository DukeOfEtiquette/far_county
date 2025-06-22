import React from 'react';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  count: number;
  theme: Theme;
}

const InventoryHeading: React.FC<Props> = ({ count, theme }) => (
  <h3 className={`${textClasses[theme]} font-bold`}>Inventory ({count}/10)</h3>
);

export default InventoryHeading;
