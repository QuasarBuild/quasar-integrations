import { z } from 'zod';

export const AssetSchema = z.object({
  code: z.string().max(12),
  issuer: z.string().length(56).optional(), // Native XLM has no issuer
});

export type Asset = z.infer<typeof AssetSchema>;
