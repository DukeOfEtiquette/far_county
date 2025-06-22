import express from 'express';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import itemsRouter from './routes/items';
import { domainWhitelist } from './middleware/domainWhitelist';
import { errorHandler } from './middleware/errorHandler';
import { initDb } from './initDb';

dotenv.config();

const missingEnv: string[] = [];
if (!process.env.DATABASE_URL) missingEnv.push('DATABASE_URL');
if (!process.env.WHITELISTED_DOMAINS) missingEnv.push('WHITELISTED_DOMAINS');

if (missingEnv.length) {
  console.error(`Missing environment variables: ${missingEnv.join(', ')}`);
  process.exit(1);
}

export const app = express();
const PORT = process.env.PORT || 4000;
const allowed = (process.env.WHITELISTED_DOMAINS || '')
  .split(',')
  .filter(Boolean);

app.use(express.json());
if (allowed.length) {
  app.use(domainWhitelist(allowed));
}

const openapiDocument = YAML.load('src/openapi.yaml');
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/items', itemsRouter);
app.use(errorHandler);

if (process.env.NODE_ENV !== 'test') {
  initDb()
    .catch((err) => console.error('DB init failed', err))
    .finally(() => {
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
    });
}
