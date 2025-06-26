import type { FC } from 'react';

const RulesParagraph: FC<{ text: string }> = ({ text }) => (
  <p className={text.startsWith('Designed') ? 'text-center' : undefined}>
    {text}
  </p>
);

export default RulesParagraph;
