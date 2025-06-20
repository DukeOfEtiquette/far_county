import express from 'express';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import { PrismaClient } from '@prisma/client';
import domainWhitelist from './middleware/domainWhitelist';
import itemsRouter from './routes/items';
import fs from 'fs';
import path from 'path';

dotenv.config();
const app = express();
const prisma = new PrismaClient();

app.use(express.json());
app.use(domainWhitelist);

const openapiPath = path.join(__dirname, 'openapi.yaml');
if (fs.existsSync(openapiPath)) {
  const yaml = require('js-yaml');
  const spec = yaml.load(fs.readFileSync(openapiPath, 'utf8'));
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(spec));
}

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/items', itemsRouter(prisma));

const port = process.env.PORT || 4000;

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`API server listening on ${port}`);
  });
}

export default app;
