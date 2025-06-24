import { FC, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Menu } from 'lucide-react';
import Navbar from './Navbar';
import { Theme } from '../hooks/useTheme';

interface Props {
  theme: Theme;
}

const HamburgerMenu: FC<Props> = ({ theme }) => {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          aria-label="Open menu"
          onClick={(e) => e.stopPropagation()}
          className="md:hidden p-2"
        >
          <Menu className="h-6 w-6" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50" />
        <Dialog.Content className="fixed right-0 top-0 h-full w-64 bg-white dark:bg-gray-800 p-4 shadow-lg focus:outline-none animate-in slide-in-from-right duration-300">
          <Navbar theme={theme} onNavigate={() => setOpen(false)} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default HamburgerMenu;
