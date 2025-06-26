import type { FC } from 'react';

interface Props {
  level: number;
  text: string;
}

const RulesHeading: FC<Props> = ({ level, text }) => {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;
  const id = text === 'Spellcasting' ? 'spellcasting' : undefined;
  const classes =
    level === 1
      ? 'text-3xl font-display uppercase text-center'
      : level === 2
        ? 'text-2xl font-bold border-b-2 inline-block pb-1'
        : 'text-xl font-semibold mt-4';
  return (
    <Tag id={id} className={classes}>
      {text}
    </Tag>
  );
};

export default RulesHeading;
