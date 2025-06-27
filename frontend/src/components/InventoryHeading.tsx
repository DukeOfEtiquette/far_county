import type { FC } from 'react';
import { Theme } from '@src/hooks/useTheme';
import { textClasses } from '@src/theme/styles';
import { MAX_INVENTORY_ITEMS } from '@src/constants/limits';

interface Props {
  count: number;
  theme: Theme;
}

const InventoryHeading: FC<Props> = ({ count, theme }) => (
  <h3 className={`${textClasses[theme]} font-bold`}>
    Inventory ({count}/{MAX_INVENTORY_ITEMS})
  </h3>
);

export default InventoryHeading;
