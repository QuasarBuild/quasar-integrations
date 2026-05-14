import { z } from 'zod';
import { AssetSchema } from './asset.js';

export const PayoutItemSchema = z.object({
  recipient: z.string().length(56),
  amount: z.string().regex(/^\d+(\.\d+)?$/),
  asset: AssetSchema,
  memo: z.string().max(28).optional(),
  referenceId: z.string().optional(),
  category: z.string().optional(),
});

export type PayoutItem = z.infer<typeof PayoutItemSchema>;

export const PayoutBatchSchema = z.object({
  id: z.string(),
  items: z.array(PayoutItemSchema),
  status: z.enum(['draft', 'pending', 'approved', 'completed', 'cancelled']),
  createdAt: z.date(),
});

export type PayoutBatch = z.infer<typeof PayoutBatchSchema>;
