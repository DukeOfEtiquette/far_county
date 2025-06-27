import { type FC, useEffect } from 'react';
import useItemsQuery, { type Item } from '@src/hooks/useItemsQuery';
import { Theme } from '@src/hooks/useTheme';
import { textClasses, bgClasses } from '@src/theme/styles';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface Props {
  theme: Theme;
}

const ItemsPage: FC<Props> = ({ theme }) => {
  const { data, isLoading, error } = useItemsQuery();

  useEffect(() => {
    if (error) {
      toast.error('Error loading items');
      console.error(error);
    }
  }, [error]);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <ToastContainer />;

  return (
    <>
      <ul className={`space-y-2 ${textClasses[theme]}`}>
        {data?.map((item: Item) => (
          <li key={item.id} className={`p-2 rounded ${bgClasses[theme]}`}>
            {item.name}
          </li>
        ))}
      </ul>
      <ToastContainer />
    </>
  );
};

export default ItemsPage;
