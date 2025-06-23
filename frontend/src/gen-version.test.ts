import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import { spawnSync } from 'child_process';

describe('gen-version script', () => {
  it('outputs version js with assignment and class update', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gen-version-'));
    const scriptsDir = path.join(tmp, 'scripts');
    const frontendDir = path.join(tmp, 'frontend');
    fs.mkdirSync(scriptsDir, { recursive: true });
    fs.mkdirSync(path.join(frontendDir, 'src/constants'), { recursive: true });
    fs.mkdirSync(path.join(frontendDir, 'public'), { recursive: true });

    fs.copyFileSync(
      path.join(__dirname, '../../scripts/gen-version.js'),
      path.join(scriptsDir, 'gen-version.js'),
    );

    const versionFile = path.join(frontendDir, 'src/constants/version.ts');
    fs.writeFileSync(versionFile, "export const APP_VERSION = '1.2.3';\n");

    const result = spawnSync('node', [path.join(scriptsDir, 'gen-version.js')], {
      cwd: tmp,
      encoding: 'utf8',
    });

    expect(result.status).toBe(0);
    const outputPath = path.join(frontendDir, 'public/version.js');
    const output = fs.readFileSync(outputPath, 'utf8');
    expect(output).toContain("window.APP_VERSION = '1.2.3'");
    expect(output).toContain("el.textContent = `v${window.APP_VERSION}`;");
  });
});
