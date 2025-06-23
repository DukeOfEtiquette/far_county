import path from 'path';
import YAML from 'yamljs';
import pkg from '../package.json';

describe('OpenAPI version', () => {
  it('matches package.json version', () => {
    const doc = YAML.load(path.resolve(__dirname, 'openapi.yaml')) as any;
    expect(doc.info.version).toBe(pkg.version);
  });
});
