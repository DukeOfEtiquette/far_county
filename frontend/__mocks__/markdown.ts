import { readFileSync } from 'fs';
import { resolve } from 'path';

export default readFileSync(
  resolve(__dirname, '../..', 'far_county_rules.md'),
  'utf8',
);
