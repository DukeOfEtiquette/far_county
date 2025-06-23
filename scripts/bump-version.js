const fs = require('fs');
const path = require('path');

if (process.argv.length < 3) {
  console.error('Usage: node scripts/bump-version.js <version>');
  process.exit(1);
}

const newVersion = process.argv[2];

const root = path.resolve(__dirname, '..');
const frontend = path.join(root, 'frontend');
const backend = path.join(root, 'backend');

function updatePackage(file) {
  const pkg = JSON.parse(fs.readFileSync(file, 'utf8'));
  pkg.version = newVersion;
  fs.writeFileSync(file, JSON.stringify(pkg, null, 2) + '\n');
}

function updateLock(file) {
  const lock = JSON.parse(fs.readFileSync(file, 'utf8'));
  lock.version = newVersion;
  if (lock.packages && lock.packages['']) {
    lock.packages[''].version = newVersion;
  }
  fs.writeFileSync(file, JSON.stringify(lock, null, 2) + '\n');
}

function updateVersionTs(file) {
  const content = fs.readFileSync(file, 'utf8');
  const updated = content.replace(
    /APP_VERSION\s*=\s*['"]([^'"]+)['"]/,
    `APP_VERSION = '${newVersion}'`,
  );
  fs.writeFileSync(file, updated);
}

function updateOpenApi(file) {
  const content = fs.readFileSync(file, 'utf8');
  const updated = content.replace(
    /version:\s*\d+\.\d+\.\d+/,
    `version: ${newVersion}`,
  );
  fs.writeFileSync(file, updated);
}

function updateReadme(file) {
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  if (lines.length > 0) {
    lines[0] = lines[0].replace(/v\d+\.\d+\.\d+/, `v${newVersion}`);
  }
  fs.writeFileSync(file, lines.join('\n'));
}

updatePackage(path.join(root, 'package.json'));
updateLock(path.join(root, 'package-lock.json'));
updatePackage(path.join(frontend, 'package.json'));
updateLock(path.join(frontend, 'package-lock.json'));
updatePackage(path.join(backend, 'package.json'));
updateLock(path.join(backend, 'package-lock.json'));
updateVersionTs(path.join(frontend, 'src/constants/version.ts'));
updateOpenApi(path.join(backend, 'src/openapi.yaml'));
updateReadme(path.join(root, 'README.md'));
updateReadme(path.join(frontend, 'README.md'));
updateReadme(path.join(backend, 'README.md'));

console.log(`Updated version to ${newVersion}`);
