import { readFileSync } from 'fs';
import { pathToFileURL } from 'url';

const versionJsPath = `${process.cwd()}/public/version.js`;

function getVersionFromScript() {
  const content = readFileSync(versionJsPath, 'utf8');
  const match = content.match(/APP_VERSION\s*=\s*['"]([^'"]+)['"]/);
  return match ? match[1] : '';
}

describe('public/version.js', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div class="app-version"></div>';
    jest.resetModules();
  });

  it('writes the app version to elements', async () => {
    await import(pathToFileURL(versionJsPath).href);
    const versionEl = document.querySelector('.app-version');
    expect(versionEl?.textContent).toBe(`v${getVersionFromScript()}`);
  });
});
