const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');

function setupTempDir() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'check-version-'));
  const scriptsDir = path.join(tmp, 'scripts');
  fs.mkdirSync(scriptsDir, { recursive: true });
  fs.copyFileSync(path.join(__dirname, '..', 'check-version.js'), path.join(scriptsDir, 'check-version.js'));

  // copy needed files
  const frontendDir = path.join(tmp, 'frontend');
  const backendDir = path.join(tmp, 'backend');
  fs.mkdirSync(path.join(frontendDir, 'src/constants'), { recursive: true });
  fs.mkdirSync(backendDir, { recursive: true });

  // copy package files
  fs.copyFileSync(path.resolve(__dirname, '../../frontend/package.json'), path.join(frontendDir, 'package.json'));
  fs.copyFileSync(path.resolve(__dirname, '../../frontend/package-lock.json'), path.join(frontendDir, 'package-lock.json'));
  fs.copyFileSync(path.resolve(__dirname, '../../frontend/src/constants/version.ts'), path.join(frontendDir, 'src/constants/version.ts'));
  fs.copyFileSync(path.resolve(__dirname, '../../backend/package.json'), path.join(backendDir, 'package.json'));
  fs.copyFileSync(path.resolve(__dirname, '../../backend/package-lock.json'), path.join(backendDir, 'package-lock.json'));
  fs.copyFileSync(path.resolve(__dirname, '../../backend/README.md'), path.join(backendDir, 'README.md'));
  fs.copyFileSync(path.resolve(__dirname, '../../package.json'), path.join(tmp, 'package.json'));
  fs.copyFileSync(path.resolve(__dirname, '../../README.md'), path.join(tmp, 'README.md'));

  return tmp;
}

describe('check-version script', () => {
  test('succeeds when versions match', () => {
    const tmp = setupTempDir();
    const result = spawnSync('node', [path.join(tmp, 'scripts/check-version.js')], { encoding: 'utf8' });
    expect(result.status).toBe(0);
    expect(result.stdout).toMatch(/All versions match/);
  });

  test('fails when versions differ', () => {
    const tmp = setupTempDir();
    const backendPkg = path.join(tmp, 'backend/package.json');
    const pkg = JSON.parse(fs.readFileSync(backendPkg, 'utf8'));
    pkg.version = '9.9.9';
    fs.writeFileSync(backendPkg, JSON.stringify(pkg, null, 2));
    const result = spawnSync('node', [path.join(tmp, 'scripts/check-version.js')], { encoding: 'utf8' });
    expect(result.status).not.toBe(0);
    expect(result.stderr + result.stdout).toMatch(/Version mismatch detected/);
  });
});
