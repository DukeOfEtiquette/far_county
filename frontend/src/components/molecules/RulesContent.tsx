import type { FC } from 'react';
import { RULES_TOKENS } from '@src/constants/rulesTokens';
import RulesHeading from '@src/components/atoms/RulesHeading';
import RulesParagraph from '@src/components/atoms/RulesParagraph';
import RulesList from '@src/components/atoms/RulesList';
import BonusTable from './BonusTable';
import MonsterTable from './MonsterTable';
import MonsterRareTable from './MonsterRareTable';

const tokens = RULES_TOKENS;

const RulesContent: FC = () => (
  <>
    {tokens.map((t, idx) => {
      switch (t.type) {
        case 'heading':
          return <RulesHeading key={idx} level={t.level!} text={t.text!} />;
        case 'p':
          return <RulesParagraph key={idx} text={t.text!} />;
        case 'ul':
          return <RulesList key={idx} items={t.items!} />;
        case 'ol':
          return <RulesList key={idx} items={t.items!} ordered />;
        case 'bonusTable':
          return <BonusTable key={idx} />;
        case 'monsterTable':
          return <MonsterTable key={idx} />;
        case 'monsterRareTable':
          return <MonsterRareTable key={idx} />;
        default:
          return null;
      }
    })}
  </>
);

export default RulesContent;
