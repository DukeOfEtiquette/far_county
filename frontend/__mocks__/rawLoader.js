/* eslint-disable */
const fs = require('fs');
const path = require('path');

module.exports = fs.readFileSync(
  path.resolve(__dirname, '../..', 'far_county_rules.md'),
  'utf8',
);
