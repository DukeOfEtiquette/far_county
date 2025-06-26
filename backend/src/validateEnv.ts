
import { z } from 'zod';
import logger from './utils/logger';

export function validateEnv() {
  const errors: string[] = [];
  const { PORT, WHITELISTED_DOMAINS, DATABASE_URL } = process.env;

  if (!PORT || Number.isNaN(parseInt(PORT, 10))) {
    errors.push('PORT must be a valid number');
  }

const envSchema = z.object({
  PORT: z.coerce.number().int().positive(),
  WHITELISTED_DOMAINS: z.string().nonempty(),
  DATABASE_URL: z.string().nonempty(),
});

export function validateEnv() {
  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    const errors = result.error.errors
      .map((e) => `${e.path.join('.')}: ${e.message}`)
      .join('\n');
    console.error('Environment validation failed:\n' + errors);
  if (errors.length) {
    logger.error('Environment validation failed:\n' + errors.join('\n'));
    process.exit(1);
  }
}
