import { CsvAccountingConnector, AccountingRecord } from '../src/index.js';
import { logger } from '../src/utils/logger.js';

const mockActivity: AccountingRecord[] = [
  {
    date: '2026-05-14T12:00:00Z',
    txHash: 'abc123...',
    operationId: 'op_123',
    direction: 'outbound',
    source: 'G...',
    destination: 'G...',
    assetCode: 'XLM',
    amount: '100.00',
    memo: 'Payment for services',
    contactName: 'John Doe',
    category: 'Consulting',
  },
];

async function main() {
  logger.info('Starting CSV export example');
  
  const csv = CsvAccountingConnector.toCsv(mockActivity);
  
  console.log('--- CSV OUTPUT ---');
  console.log(csv);
  console.log('--- END OUTPUT ---');
}

main().catch(console.error);
