import logger from './utils/logger';

export function validateEnv() {
  const errors: string[] = [];
  const { PORT, WHITELISTED_DOMAINS, DATABASE_URL } = process.env;

  if (!PORT || Number.isNaN(parseInt(PORT, 10))) {
    errors.push('PORT must be a valid number');
  }

  if (!WHITELISTED_DOMAINS || !WHITELISTED_DOMAINS.trim()) {
    errors.push('WHITELISTED_DOMAINS is required');
  }

  if (!DATABASE_URL || !DATABASE_URL.trim()) {
    errors.push('DATABASE_URL is required');
  }

  if (errors.length) {
    logger.error('Environment validation failed:\n' + errors.join('\n'));
    process.exit(1);
  }
}
