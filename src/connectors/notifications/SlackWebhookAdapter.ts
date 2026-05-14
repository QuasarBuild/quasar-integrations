import { logger } from '../../utils/logger.js';
import { QuasarIntegrationError, ErrorCode } from '../../errors/QuasarIntegrationError.js';

export class SlackWebhookAdapter {
  private webhookUrl: string;

  constructor(webhookUrl: string) {
    if (!webhookUrl) {
      throw new QuasarIntegrationError(ErrorCode.INVALID_CONFIGURATION, 'Slack webhook URL is required');
    }
    this.webhookUrl = webhookUrl;
  }

  public async send(text: string, blocks?: any[]): Promise<void> {
    try {
      const response = await fetch(this.webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, blocks }),
      });

      if (!response.ok) {
        throw new Error(`Slack API responded with ${response.status}`);
      }
    } catch (error) {
      logger.error({ error, webhookUrl: this.webhookUrl }, 'Failed to send Slack notification');
      throw QuasarIntegrationError.fromError(ErrorCode.NOTIFICATION_FAILURE, error);
    }
  }
}
