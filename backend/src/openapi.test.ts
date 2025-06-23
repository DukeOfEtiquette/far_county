// Ensure OpenAPI version stays in sync with package.json
import fs from 'fs';
import path from 'path';
import YAML from 'yamljs';

describe('OpenAPI version', () => {
  it('matches package.json version', () => {
    const doc = YAML.load(path.resolve(__dirname, 'openapi.yaml')) as any;
    const pkgPath = path.resolve(__dirname, '../package.json');
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8')) as { version: string };
    expect(doc.info.version).toBe(pkg.version);
  });
});
