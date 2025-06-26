import type { FC } from 'react';

interface Props {
  items: string[];
  ordered?: boolean;
}

const RulesList: FC<Props> = ({ items, ordered }) => {
  const Tag = (ordered ? 'ol' : 'ul') as keyof JSX.IntrinsicElements;
  const classes = ordered ? 'list-decimal ml-5 space-y-1' : 'list-disc ml-5';
  return (
    <Tag className={classes}>
      {items.map((it, idx) => (
        <li key={idx}>{it}</li>
      ))}
    </Tag>
  );
};

export default RulesList;
