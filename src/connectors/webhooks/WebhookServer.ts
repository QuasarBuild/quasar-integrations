import Fastify, { FastifyInstance } from 'fastify';
import { WebhookVerifier } from './WebhookVerifier.js';
import { logger } from '../../utils/logger.js';

export interface WebhookServerConfig {
  port: number;
  secret: string;
}

export class WebhookServer {
  private fastify: FastifyInstance;
  private verifier: WebhookVerifier;

  constructor(config: WebhookServerConfig) {
    this.fastify = Fastify({ logger: true });
    this.verifier = new WebhookVerifier(config.secret);

    this.setupRoutes();
  }

  private setupRoutes() {
    this.fastify.post('/webhooks/quasar', async (request, reply) => {
      const signature = request.headers['x-quasar-signature'] as string;
      const timestamp = parseInt(request.headers['x-quasar-timestamp'] as string);
      const payload = JSON.stringify(request.body);

      try {
        this.verifier.verify(payload, signature, timestamp);
        logger.info('Webhook verified successfully');
        
        // Handle event...
        
        return { status: 'ok' };
      } catch (error) {
        logger.error({ error }, 'Webhook verification failed');
        reply.status(401).send({ error: 'Unauthorized' });
      }
    });
  }

  public async start(port: number) {
    try {
      await this.fastify.listen({ port });
      logger.info(`Webhook server listening on port ${port}`);
    } catch (err) {
      this.fastify.log.error(err);
      process.exit(1);
    }
  }
}
