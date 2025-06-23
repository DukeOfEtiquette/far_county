const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');

function setupTempDir() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bump-version-'));
  const scriptsDir = path.join(tmp, 'scripts');
  fs.mkdirSync(scriptsDir, { recursive: true });
  fs.copyFileSync(
    path.join(__dirname, '..', 'bump-version.js'),
    path.join(scriptsDir, 'bump-version.js'),
  );

  const frontendDir = path.join(tmp, 'frontend');
  const backendDir = path.join(tmp, 'backend');
  fs.mkdirSync(path.join(frontendDir, 'src/constants'), { recursive: true });
  fs.mkdirSync(path.join(backendDir, 'src'), { recursive: true });

  // copy files
  const rootPath = path.resolve(__dirname, '../..');
  fs.copyFileSync(
    path.join(rootPath, 'package.json'),
    path.join(tmp, 'package.json'),
  );
  fs.copyFileSync(
    path.join(rootPath, 'package-lock.json'),
    path.join(tmp, 'package-lock.json'),
  );
  fs.copyFileSync(
    path.join(rootPath, 'README.md'),
    path.join(tmp, 'README.md'),
  );

  fs.copyFileSync(
    path.join(rootPath, 'frontend/package.json'),
    path.join(frontendDir, 'package.json'),
  );
  fs.copyFileSync(
    path.join(rootPath, 'frontend/package-lock.json'),
    path.join(frontendDir, 'package-lock.json'),
  );
  fs.copyFileSync(
    path.join(rootPath, 'frontend/src/constants/version.ts'),
    path.join(frontendDir, 'src/constants/version.ts'),
  );
  fs.copyFileSync(
    path.join(rootPath, 'frontend/README.md'),
    path.join(frontendDir, 'README.md'),
  );

  fs.copyFileSync(
    path.join(rootPath, 'backend/package.json'),
    path.join(backendDir, 'package.json'),
  );
  fs.copyFileSync(
    path.join(rootPath, 'backend/package-lock.json'),
    path.join(backendDir, 'package-lock.json'),
  );
  fs.copyFileSync(
    path.join(rootPath, 'backend/src/openapi.yaml'),
    path.join(backendDir, 'src/openapi.yaml'),
  );
  fs.copyFileSync(
    path.join(rootPath, 'backend/README.md'),
    path.join(backendDir, 'README.md'),
  );

  return tmp;
}

describe('bump-version script', () => {
  test('updates all version sources', () => {
    const tmp = setupTempDir();
    const script = path.join(tmp, 'scripts/bump-version.js');
    const result = spawnSync('node', [script, '1.2.3'], { encoding: 'utf8' });
    expect(result.status).toBe(0);

    function expectPkg(file) {
      const pkg = JSON.parse(fs.readFileSync(file, 'utf8'));
      expect(pkg.version).toBe('1.2.3');
    }

    function expectLock(file) {
      const lock = JSON.parse(fs.readFileSync(file, 'utf8'));
      expect(lock.version).toBe('1.2.3');
      if (lock.packages && lock.packages['']) {
        expect(lock.packages[''].version).toBe('1.2.3');
      }
    }

    expectPkg(path.join(tmp, 'package.json'));
    expectLock(path.join(tmp, 'package-lock.json'));
    expectPkg(path.join(tmp, 'frontend/package.json'));
    expectLock(path.join(tmp, 'frontend/package-lock.json'));
    expectPkg(path.join(tmp, 'backend/package.json'));
    expectLock(path.join(tmp, 'backend/package-lock.json'));

    const versionTs = fs.readFileSync(
      path.join(tmp, 'frontend/src/constants/version.ts'),
      'utf8',
    );
    expect(versionTs).toContain("APP_VERSION = '1.2.3'");

    const openapi = fs.readFileSync(
      path.join(tmp, 'backend/src/openapi.yaml'),
      'utf8',
    );
    expect(openapi).toMatch(/version:\s*1\.2\.3/);

    const rootReadme = fs
      .readFileSync(path.join(tmp, 'README.md'), 'utf8')
      .split(/\r?\n/)[0];
    expect(rootReadme).toContain('v1.2.3');
    const feReadme = fs
      .readFileSync(path.join(tmp, 'frontend/README.md'), 'utf8')
      .split(/\r?\n/)[0];
    expect(feReadme).toContain('v1.2.3');
    const beReadme = fs
      .readFileSync(path.join(tmp, 'backend/README.md'), 'utf8')
      .split(/\r?\n/)[0];
    expect(beReadme).toContain('v1.2.3');
  });

  test('fails without version argument', () => {
    const tmp = setupTempDir();
    const result = spawnSync(
      'node',
      [path.join(tmp, 'scripts/bump-version.js')],
      { encoding: 'utf8' },
    );
    expect(result.status).not.toBe(0);
  });
});
