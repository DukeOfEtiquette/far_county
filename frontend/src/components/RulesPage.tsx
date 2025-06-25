import { useEffect, type FC } from 'react';
import { useLocation } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rulesMd from '../../../far_county_rules.md?raw';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  theme: Theme;
}

const RulesPage: FC<Props> = ({ theme }) => {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      document.getElementById(id)?.scrollIntoView();
    }
  }, [location]);

  return (
    <div className={`max-w-3xl mx-auto p-8 font-serif ${textClasses[theme]}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={{
          table: (props) => (
            <table className="w-full border-collapse text-sm my-4" {...props} />
          ),
        }}
      >
        {rulesMd}
      </ReactMarkdown>
    </div>
  );
};

export default RulesPage;
