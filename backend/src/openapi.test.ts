import SwaggerParser from '@apidevtools/swagger-parser';
import YAML from 'yamljs';
import path from 'path';

describe('openapi.yaml', () => {
  it('parses as valid OpenAPI', async () => {
    const file = path.join(__dirname, 'openapi.yaml');
    await expect(SwaggerParser.validate(file)).resolves.toBeDefined();
  });

  it('uses shared error response definitions', () => {
    const file = path.join(__dirname, 'openapi.yaml');
    const doc = YAML.load(file) as any;
    expect(doc.components.responses).toBeDefined();
    expect(doc.components.responses.NotFound).toBeDefined();
    expect(doc.paths['/health'].get.responses['404']).toEqual({
      $ref: '#/components/responses/NotFound',
    });
  });
});
