import type { FC } from 'react';
import useItemsQuery, { type Item } from '../hooks/useItemsQuery';
import { Theme } from '../hooks/useTheme';
import { textClasses, bgClasses } from '../theme/styles';

interface Props {
  theme: Theme;
}

const ItemsPage: FC<Props> = ({ theme }) => {
  const { data, isLoading, error } = useItemsQuery();

  if (isLoading) return <div>Loading...</div>;
  if (error) {
    console.error(error);
    return <div className="text-red-500">Error loading items</div>;
  }

  return (
    <ul className={`space-y-2 ${textClasses[theme]}`}>
      {data?.map((item: Item) => (
        <li key={item.id} className={`p-2 rounded ${bgClasses[theme]}`}>
          {item.name}
        </li>
      ))}
    </ul>
  );
};

export default ItemsPage;
