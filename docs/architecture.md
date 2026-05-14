# Quasar Integrations Architecture

Quasar Integrations is a modular TypeScript package designed to bridge Quasar treasury workflows with external systems.

## Key Layers

### 1. Clients (`src/clients`)
Low-level wrappers for external APIs. The `StellarActivityClient` interacts with Horizon, while others manage records or external service calls.

### 2. Connectors (`src/connectors`)
Specialized adapters for specific platforms or formats.
- **Accounting**: Mappers for CSV/JSON export.
- **Webhooks**: Handling incoming event verification and dispatch.
- **Notifications**: Adapters for Slack, Discord, and Email.

### 3. Services (`src/services`)
High-level business logic that orchestrates clients and connectors.
- `ActivitySyncService`: Manages cursor-based Stellar history syncing.
- `PayoutImportService`: Handles multi-format data ingestion with validation.

### 4. Validation (`src/validation`)
Runtime type checking using **Zod**. Ensures that data entering the system from external sources (CSVs, webhooks) is well-formed.

## Design Principles

- **Read-Only by Default**: The package focuses on records, sync, and notifications. It does not sign transactions or manage private keys.
- **Extensible Storage**: Storage is abstracted via interfaces, supporting local file-based storage or future database implementations.
- **Fail-Fast Validation**: All external data is validated at the boundary using Zod schemas.
