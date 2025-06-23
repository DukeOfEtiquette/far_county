const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const frontend = path.join(root, 'frontend');
const versionTs = path.join(frontend, 'src/constants/version.ts');
const outFile = path.join(frontend, 'public/version.js');

const content = fs.readFileSync(versionTs, 'utf8');
const match = content.match(/APP_VERSION\s*=\s*['"]([^'"]+)['"]/);
if (!match) {
  throw new Error('APP_VERSION not found');
}
const version = match[1];

const output =
  `window.APP_VERSION = '${version}';\n` +
  "document.querySelectorAll('.app-version').forEach((el) => {\n" +
  '  el.textContent = `v${window.APP_VERSION}`;\n' +
  '});\n';

fs.writeFileSync(outFile, output);
console.log(`Generated ${outFile} with version ${version}`);
