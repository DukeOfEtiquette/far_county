import { useEffect, useState, type FC } from 'react';
import { ArrowUp } from 'lucide-react';
import { Theme } from '@src/hooks/useTheme';
import { bgClasses, textClasses } from '@src/theme/styles';

interface Props {
  theme: Theme;
}

const ScrollToTop: FC<Props> = ({ theme }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');
    const threshold = (header?.clientHeight ?? 0) + (nav?.clientHeight ?? 0);

    const handleScroll = () => {
      setVisible(window.scrollY > threshold);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      className={`fixed bottom-10 right-2 p-2 rounded-full shadow-md ${bgClasses[theme]} ${textClasses[theme]}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-6 h-6" />
    </button>
  );
};

export default ScrollToTop;
