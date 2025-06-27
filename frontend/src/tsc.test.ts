import { execSync } from 'child_process';
import path from 'path';

describe('TypeScript build', () => {
  it('compiles without errors', () => {
    const cwd = path.resolve(__dirname, '..');
    execSync('npx tsc --noEmit', { cwd, stdio: 'inherit' });
  });
});
