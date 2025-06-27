import express from 'express';
import dotenv from 'dotenv';
import { validateEnv } from './validateEnv';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import path from 'path';
import helmet from 'helmet';
import cors from 'cors';
import type { Server } from 'http';
import itemsRouter from './routes/items';
import { domainWhitelist } from './middleware/domainWhitelist';
import { notFound } from './middleware/notFound';
import { errorHandler } from './middleware/errorHandler';
import { initDb, disconnectDb } from './initDb';
import logger from './utils/logger';

dotenv.config();
validateEnv();
export const app = express();
export let server: Server | undefined;
const PORT = process.env.PORT || 4000;
const allowed = (process.env.WHITELISTED_DOMAINS || '')
  .split(',')
  .map((d) => d.trim().toLowerCase())
  .filter(Boolean);

app.use(express.json());
app.use(helmet());
app.use(cors());

const openapiDocument = YAML.load(path.resolve(__dirname, 'openapi.yaml'));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));

if (allowed.length) {
  app.use(domainWhitelist(allowed));
}

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/items', itemsRouter);
app.use(notFound);
app.use(errorHandler);

async function handleSignal() {
  try {
    if (server) {
      await new Promise<void>((resolve, reject) => {
        server!.close((err?: Error) => {
          if (err) {
            reject(err);
          } else {
            resolve();
          }
        });
      });
    }
    await disconnectDb();
  } catch (err) {
    logger.error(err, 'DB disconnect failed');
  }
}

process.on('SIGTERM', handleSignal);
process.on('SIGINT', handleSignal);
process.on('unhandledRejection', (err) => {
  logger.error(err);
  handleSignal();
});

if (process.env.NODE_ENV !== 'test') {
  initDb()
    .then(() => {
      server = app.listen(PORT, () => {
        logger.info(`Server running on port ${PORT}`);
      });
    })
    .catch((err) => {
      logger.error(err, 'DB init failed');
      process.exit(1);
    });
}
