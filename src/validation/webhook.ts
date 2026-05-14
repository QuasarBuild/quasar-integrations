import { z } from 'zod';

export const WebhookEventSchema = z.object({
  id: z.string(),
  type: z.enum([
    'payment_intent.created',
    'payment_intent.approved',
    'payment_intent.cancelled',
    'payment_link.created',
    'payment_link.paid',
    'payout_batch.created',
    'payout_batch.approved',
    'payout_batch.completed',
    'stellar_payment.received',
    'stellar_payment.sent',
  ]),
  payload: z.record(z.any()),
  timestamp: z.number(),
  signature: z.string().optional(),
});

export type WebhookEvent = z.infer<typeof WebhookEventSchema>;
