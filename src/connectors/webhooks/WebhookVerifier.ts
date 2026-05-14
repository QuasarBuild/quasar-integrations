import { createHmac, timingSafeEqual } from 'node:crypto';
import { QuasarIntegrationError, ErrorCode } from '../../errors/QuasarIntegrationError.js';

export class WebhookVerifier {
  private secret: string;

  constructor(secret: string) {
    if (!secret) {
      throw new QuasarIntegrationError(ErrorCode.INVALID_CONFIGURATION, 'Webhook secret is required');
    }
    this.secret = secret;
  }

  public verify(payload: string, signature: string, timestamp: number, toleranceSeconds: number = 300): boolean {
    // Replay protection
    const now = Math.floor(Date.now() / 1000);
    if (Math.abs(now - timestamp) > toleranceSeconds) {
      throw new QuasarIntegrationError(ErrorCode.STALE_WEBHOOK, 'Webhook timestamp is outside tolerance');
    }

    const hmac = createHmac('sha256', this.secret);
    const expectedSignature = hmac.update(`${timestamp}.${payload}`).digest('hex');

    const signatureBuffer = Buffer.from(signature, 'hex');
    const expectedBuffer = Buffer.from(expectedSignature, 'hex');

    if (signatureBuffer.length !== expectedBuffer.length || !timingSafeEqual(signatureBuffer, expectedBuffer)) {
      throw new QuasarIntegrationError(ErrorCode.INVALID_WEBHOOK_SIGNATURE, 'Invalid webhook signature');
    }

    return true;
  }
}
