import { FC, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkSlug from 'remark-slug';
import { Theme } from '../hooks/useTheme';
import { textClasses } from '../theme/styles';

interface Props {
  theme: Theme;
}

const RulesPage: FC<Props> = ({ theme }) => {
  const [content, setContent] = useState('');
  const location = useLocation();

  useEffect(() => {
    fetch('/far_county_rules.md')
      .then((res) => res.text())
      .then((text) => setContent(text));
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      const el = document.getElementById(id);
      el?.scrollIntoView();
    }
  }, [location]);

  return (
    <div
      className={`max-w-3xl mx-auto p-8 font-serif space-y-6 ${textClasses[theme]}`}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm, remarkSlug]}>
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default RulesPage;
