import { useEffect, useState, type FC } from 'react';
import { ArrowUp } from 'lucide-react';
import { Theme } from '../hooks/useTheme';
import { buttonClasses } from '../theme/styles';

interface Props {
  theme: Theme;
}

const ScrollToTopButton: FC<Props> = ({ theme }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const nav = document.getElementById('main-nav');
    if (!nav) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting);
    });
    observer.observe(nav);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <button
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-12 right-2 p-2 rounded-full ${buttonClasses[theme]}`}
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
};

export default ScrollToTopButton;
