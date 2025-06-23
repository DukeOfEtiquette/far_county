const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');

describe('gen-version script', () => {
  test('generates version file with correct output', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gen-version-'));
    const scriptsDir = path.join(tmp, 'scripts');
    const frontendDir = path.join(tmp, 'frontend');
    fs.mkdirSync(path.join(scriptsDir), { recursive: true });
    fs.mkdirSync(path.join(frontendDir, 'src/constants'), { recursive: true });
    fs.mkdirSync(path.join(frontendDir, 'public'), { recursive: true });
    fs.copyFileSync(
      path.join(__dirname, '..', 'gen-version.js'),
      path.join(scriptsDir, 'gen-version.js'),
    );

    const versionFile = path.join(frontendDir, 'src/constants/version.ts');
    fs.writeFileSync(versionFile, "export const APP_VERSION = '1.2.3';\n");

    const result = spawnSync(
      'node',
      [path.join(tmp, 'scripts/gen-version.js')],
      { encoding: 'utf8' },
    );
    expect(result.status).toBe(0);

    const outPath = path.join(frontendDir, 'public/version.js');
    const output = fs.readFileSync(outPath, 'utf8');
    expect(output).toContain("window.APP_VERSION = '1.2.3'");
    expect(output).toContain('el.textContent = `v${window.APP_VERSION}`;');
  });

  test('fails when APP_VERSION is missing', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gen-version-'));
    const scriptsDir = path.join(tmp, 'scripts');
    const frontendDir = path.join(tmp, 'frontend');
    fs.mkdirSync(path.join(scriptsDir), { recursive: true });
    fs.mkdirSync(path.join(frontendDir, 'src/constants'), { recursive: true });
    fs.mkdirSync(path.join(frontendDir, 'public'), { recursive: true });
    fs.copyFileSync(
      path.join(__dirname, '..', 'gen-version.js'),
      path.join(scriptsDir, 'gen-version.js'),
    );

    const versionFile = path.join(frontendDir, 'src/constants/version.ts');
    fs.writeFileSync(versionFile, "export const VERSION = '1.2.3';\n");

    const result = spawnSync(
      'node',
      [path.join(tmp, 'scripts/gen-version.js')],
      { encoding: 'utf8' },
    );
    expect(result.status).not.toBe(0);
    expect(result.stderr).toMatch(/APP_VERSION not found/);
  });
});
