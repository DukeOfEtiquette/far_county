import { useEffect, type FC } from 'react';
import { useLocation } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkSlug from 'remark-slug';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';
import rules from '../../../far_county_rules.md?raw';

interface Props {
  theme: Theme;
}

const RulesPage: FC<Props> = ({ theme }) => {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      const el = document.getElementById(id);
      el?.scrollIntoView();
    }
  }, [location]);

  return (
    <div
      className={`max-w-3xl mx-auto p-8 space-y-6 font-serif ${textClasses[theme]}`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkSlug]}
        components={{
          h1: ({ ...props }) => (
            <h1
              className="text-3xl font-display uppercase text-center"
              {...props}
            />
          ),
          h2: ({ ...props }) => (
            <h2
              className="text-2xl font-bold border-b-2 inline-block pb-1 mt-8"
              {...props}
            />
          ),
          h3: ({ ...props }) => (
            <h3 className="text-xl font-semibold mt-4" {...props} />
          ),
          h4: ({ ...props }) => (
            <h4 className="text-lg font-semibold mt-2" {...props} />
          ),
          ul: ({ ...props }) => <ul className="list-disc ml-5" {...props} />,
          ol: ({ ...props }) => (
            <ol className="list-decimal ml-5 space-y-1" {...props} />
          ),
          table: ({ ...props }) => (
            <table className="w-full border-collapse text-sm my-4" {...props} />
          ),
          th: ({ ...props }) => <th className="border p-2" {...props} />,
          td: ({ ...props }) => <td className="border p-2" {...props} />,
          code: ({ ...props }) => <code className="font-mono" {...props} />,
        }}
      >
        {rules}
      </ReactMarkdown>
    </div>
  );
};

export default RulesPage;
