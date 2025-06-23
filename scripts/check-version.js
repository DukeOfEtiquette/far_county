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

function getVersionFromReadme(file) {
  const firstLine = fs.readFileSync(file, 'utf8').split('\n')[0];
  const match = firstLine.match(/v(\d+\.\d+\.\d+)/);
  return match ? match[1] : null;
}

function getVersionFromOpenApi(file) {
  const content = fs.readFileSync(file, 'utf8');
  const match = content.match(/info:[\s\S]*?version:\s*(\d+\.\d+\.\d+)/m);
  return match ? match[1] : null;
}

function getVersionFromVersionJs(file) {
  const content = fs.readFileSync(file, 'utf8');
  const match = content.match(/APP_VERSION\s*=\s*['"]([^'"]+)['"]/);
  return match ? match[1] : null;
}

const root = path.resolve(__dirname, '..');
const frontend = path.join(root, 'frontend');
const backend = path.join(root, 'backend');

const sources = [
  {
    name: 'package.json',
    version: getVersionFromPackage(path.join(frontend, 'package.json')),
  },
  {
    name: 'package-lock.json',
    version: getVersionFromPackage(path.join(frontend, 'package-lock.json')),
  },
  {
    name: 'src/constants/version.ts',
    version: getVersionFromVersionTs(
      path.join(frontend, 'src/constants/version.ts'),
    ),
  },
  {
    name: 'public/version.js',
    version: getVersionFromVersionJs(path.join(frontend, 'public/version.js')),
  },
  {
    name: 'backend/package.json',
    version: getVersionFromPackage(path.join(backend, 'package.json')),
  },
  {
    name: 'backend/package-lock.json',
    version: getVersionFromPackage(path.join(backend, 'package-lock.json')),
  },
  {
    name: 'root package.json',
    version: getVersionFromPackage(path.join(root, 'package.json')),
  },
  {
    name: 'README.md',
    version: getVersionFromReadme(path.join(root, 'README.md')),
  },
  {
    name: 'frontend/README.md',
    version: getVersionFromReadme(path.join(frontend, 'README.md')),
  },
  {
    name: 'backend/README.md',
    version: getVersionFromReadme(path.join(backend, 'README.md')),
  },
  {
    name: 'backend/src/openapi.yaml',
    version: getVersionFromOpenApi(path.join(backend, 'src/openapi.yaml')),
  },
];

const versions = new Set(sources.map((s) => s.version));
if (versions.size !== 1) {
  console.error('Version mismatch detected:');
  sources.forEach((s) => console.error(`${s.name}: ${s.version}`));
  process.exit(1);
}

console.log(`All versions match: ${[...versions][0]}`);
