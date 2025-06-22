const fs = require('fs');
const path = require('path');

function getVersionFromPackage(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8')).version;
}

function getVersionFromVersionTs(file) {
  const content = fs.readFileSync(file, 'utf8');
  const match = content.match(/APP_VERSION\s*=\s*['"]([^'"]+)['"]/);
  return match ? match[1] : null;
}

function getVersionFromVersionJs(file) {
  const content = fs.readFileSync(file, 'utf8');
  const match = content.match(/APP_VERSION\s*=\s*['"]([^'"]+)['"]/);
  return match ? match[1] : null;
}

function getVersionFromReadme(file) {
  const firstLine = fs.readFileSync(file, 'utf8').split('\n')[0];
  const match = firstLine.match(/v(\d+\.\d+\.\d+)/);
  return match ? match[1] : null;
}

const root = path.resolve(__dirname, '..');
const frontend = path.join(root, 'frontend');
const backend = path.join(root, 'backend');

function getVersionFromOpenapi(file) {
  const content = fs.readFileSync(file, 'utf8');
  const match = content.match(/version:\s*([\d.]+)/);
  return match ? match[1] : null;
}

const sources = [
  { name: 'package.json', version: getVersionFromPackage(path.join(frontend, 'package.json')) },
  { name: 'package-lock.json', version: getVersionFromPackage(path.join(frontend, 'package-lock.json')) },
  { name: 'frontend/README.md', version: getVersionFromReadme(path.join(frontend, 'README.md')) },
  { name: 'README.md', version: getVersionFromReadme(path.join(root, 'README.md')) },
  { name: 'src/constants/version.ts', version: getVersionFromVersionTs(path.join(frontend, 'src/constants/version.ts')) },
  { name: 'public/version.js', version: getVersionFromVersionJs(path.join(frontend, 'public/version.js')) },
  { name: 'backend/package.json', version: getVersionFromPackage(path.join(backend, 'package.json')) },
  { name: 'backend/src/openapi.yaml', version: getVersionFromOpenapi(path.join(backend, 'src/openapi.yaml')) },
];

const versions = new Set(sources.map(s => s.version));
if (versions.size !== 1) {
  console.error('Version mismatch detected:');
  sources.forEach(s => console.error(`${s.name}: ${s.version}`));
  process.exit(1);
}

console.log(`All versions match: ${[...versions][0]}`);
