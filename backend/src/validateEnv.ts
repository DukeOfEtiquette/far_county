import { z } from 'zod';
import logger from './utils/logger';

const envSchema = z.object({
  PORT: z
    .preprocess((val) => parseInt(String(val), 10), z.number().int())
    .describe('Server port'),
  WHITELISTED_DOMAINS: z.string().min(1).describe('Allowed domain list'),
  DATABASE_URL: z.string().min(1).describe('Database connection string'),
});

export function validateEnv() {
  const result = envSchema.safeParse({
    PORT: process.env.PORT,
    WHITELISTED_DOMAINS: process.env.WHITELISTED_DOMAINS,
    DATABASE_URL: process.env.DATABASE_URL,
  });

  if (!result.success) {
    const errors = result.error.errors.map((e) => `${e.path[0]}: ${e.message}`);
    logger.error('Environment validation failed:\n' + errors.join('\n'));
    process.exit(1);
  }
}
