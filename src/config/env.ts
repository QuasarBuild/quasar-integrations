import { z } from 'zod';

export const EnvSchema = z.object({
  STELLAR_NETWORK: z.enum(['testnet', 'public']).default('testnet'),
  HORIZON_URL: z.string().url().default('https://horizon-testnet.stellar.org'),
  TREASURY_ACCOUNT_ID: z.string().length(56).optional(),
  QUASAR_CONTRACT_ID: z.string().optional(),
  WEBHOOK_SECRET: z.string().optional(),
  WEBHOOK_PORT: z.coerce.number().default(3000),
  SLACK_WEBHOOK_URL: z.string().url().optional(),
  DISCORD_WEBHOOK_URL: z.string().url().optional(),
  STORAGE_PATH: z.string().default('./data'),
});

export type EnvConfig = z.infer<typeof EnvSchema>;

export const config: EnvConfig = EnvSchema.parse(process.env);
