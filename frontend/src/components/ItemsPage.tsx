import { type FC } from 'react';
import useItemsQuery, { type Item } from '@src/hooks/useItemsQuery';
import useApiError from '@src/hooks/useApiError';
import { Theme } from '@src/hooks/useTheme';
import { textClasses, bgClasses } from '@src/theme/styles';

interface Props {
  theme: Theme;
}

const ItemsPage: FC<Props> = ({ theme }) => {
  const { data, isLoading, error } = useItemsQuery();
  useApiError(error, 'Error loading items');

  if (isLoading) return <div>Loading...</div>;
  if (error) return null;

  return (
    <>
      <ul className={`space-y-2 ${textClasses[theme]}`}>
        {data?.map((item: Item) => (
          <li key={item.id} className={`p-2 rounded ${bgClasses[theme]}`}>
            {item.name}
          </li>
        ))}
      </ul>
    </>
  );
};

export default ItemsPage;
