const fs = require('fs');
const path = require('path');

function getVersionFromPackage(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8')).version;
}

function getVersionFromReadme(file) {
  const firstLine = fs.readFileSync(file, 'utf8').split('\n')[0];
  const match = firstLine.match(/v(\d+\.\d+\.\d+)/);
  return match ? match[1] : null;
}

function getVersionFromOpenapi(file) {
  const content = fs.readFileSync(file, 'utf8');
  const match = content.match(/version:\s*([\d.]+)/);
  return match ? match[1] : null;
}

const root = path.resolve(__dirname, '..');
const backend = path.join(root, 'backend');

const sources = [
  { name: 'package.json', version: getVersionFromPackage(path.join(backend, 'package.json')) },
  { name: 'package-lock.json', version: getVersionFromPackage(path.join(backend, 'package-lock.json')) },
  { name: 'backend/README.md', version: getVersionFromReadme(path.join(backend, 'README.md')) },
  { name: 'src/openapi.yaml', version: getVersionFromOpenapi(path.join(backend, 'src/openapi.yaml')) },
];

const versions = new Set(sources.map(s => s.version));
if (versions.size !== 1) {
  console.error('Version mismatch detected:');
  sources.forEach(s => console.error(`${s.name}: ${s.version}`));
  process.exit(1);
}

console.log(`All versions match: ${[...versions][0]}`);
