import { spawnSync } from 'child_process';
import path from 'path';

describe('TypeScript build', () => {
  it('compiles without errors', () => {
    const cwd = path.resolve(__dirname, '..');
    const result = spawnSync('npx', ['tsc', '--noEmit'], {
      cwd,
      encoding: 'utf-8',
    });

    if (result.status !== 0) {
      console.error(result.stdout);
      console.error(result.stderr);
    }

    expect(result.status).toBe(0);
  });
});
