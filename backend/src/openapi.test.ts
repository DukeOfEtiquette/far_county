import SwaggerParser from '@apidevtools/swagger-parser';
import path from 'path';

describe('openapi.yaml', () => {
  it('parses as valid OpenAPI', async () => {
    const file = path.join(__dirname, 'openapi.yaml');
    await expect(SwaggerParser.validate(file)).resolves.toBeDefined();
  });
});
