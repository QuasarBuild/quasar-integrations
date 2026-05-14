# Security Policy

## Responsible Disclosure

If you discover a security vulnerability, please send an email to security@quasar.example (placeholder).

## Principles

- **Non-Custodial**: This package is designed to operate without access to private keys. Do not modify the source to include signing logic unless using a secure, external signer.
- **Secret Management**: Webhook secrets and notification URLs should be managed via environment variables or a secure secret manager.
- **Audit Status**: This package is **NOT audited**. Use with caution in high-value environments.

## Data Privacy

Exported CSV/JSON files may contain sensitive transaction history. Ensure these files are stored securely and encrypted where necessary.
