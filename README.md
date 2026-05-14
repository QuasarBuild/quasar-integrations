# Quasar Integrations

Quasar Integrations is a TypeScript package for connecting Quasar treasury and payment workflows to external tools, notifications, and accounting services.

## Features

- **Stellar Activity Sync**: Track account history and payments using cursor-based sync.
- **Accounting Exports**: Generate CSV and JSON reports for treasury activity.
- **Payout Imports**: Bulk ingest payment requests from CSV/JSON with validation.
- **Webhook System**: Securely receive and verify HMAC-signed events.
- **Notifications**: Built-in adapters for Slack and Discord webhooks.

## Installation

```bash
npm install @quasar/integrations
```

## Quick Start

### Sync Stellar Activity

```typescript
import { StellarActivityClient, ActivitySyncService } from '@quasar/integrations';

const client = new StellarActivityClient('https://horizon-testnet.stellar.org');
const service = new ActivitySyncService(client);

const { records, nextCursor } = await service.sync({
  accountId: 'G...',
  network: 'testnet'
});
```

## Environment Variables

Refer to [.env.example](.env.example) for available configuration options.

## Security

- **No Private Keys**: This package does not store or handle private keys. It is designed for read-only activity and record management.
- **Webhook Verification**: Always verify webhook signatures using the `WebhookVerifier`.

## License

MIT - see [LICENSE](LICENSE)
