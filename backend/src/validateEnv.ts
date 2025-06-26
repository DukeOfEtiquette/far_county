import { z } from 'zod';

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
    process.exit(1);
  }
}
